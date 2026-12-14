### StudyFlow Dashboard

StudyFlow is a full-stack application for organizing courses and tracking learning progress. Each course includes a title, difficulty level, progress percentage, and optional notes.

[View the live demo](https://studyflow-dashboard-client.vercel.app/login)

#### Demo

Sign in with either account to explore the application:

| Account | Email | Password |
| --- | --- | --- |
| Demo 1 | `maria.demo@studyflow.test` | `TestUser1!` |
| Demo 2 | `user.demo@studyflow.test` | `TestUser1!` |

The demo accounts were seeded with four sample courses each. Their course lists are separate, so you can use the two accounts to explore how access is restricted to each user's courses.

Try adding a course, updating its progress, or searching the list. These accounts are shared with other visitors, so their contents may change.

#### How it works

The React frontend communicates with an ASP.NET Core Web API over HTTP using JSON. ASP.NET Core Identity manages user accounts and issues access tokens. Each user can view and manage only their own courses; the API checks ownership when reading, updating, or deleting a course.

The frontend separates page components, state and handlers in custom hooks, and HTTP requests in API helper files. In the backend, the controller handles requests and HTTP responses, while a course repository handles database queries and saves changes through Entity Framework Core.

#### Features

- Account registration, login, and logout
- A dashboard accessible to signed-in users
- Course creation, editing, and deletion
- Course titles, notes, difficulty levels, and progress tracking
- Search by course title
- Total course count, average progress, and completed course count
- Data stored in PostgreSQL, hosted on Neon for the live demo

#### Data flow

On login, the frontend stores an access token and uses it to authenticate API requests. When the application loads, it checks the current user before displaying the dashboard.

Course requests follow this path:

```text
React → API helper → CoursesController → CourseRepository → AppDbContext → PostgreSQL
```

After adding, updating, or deleting a course, the frontend fetches the latest list and updates the dashboard. Search runs in the browser; statistics are calculated from the full course list.

Logout removes the stored token and clears the frontend's user state. If a protected request returns 401, the application clears the session and returns to the login page. Automatic token renewal is not implemented.

#### Tech stack

- React 19, React Router, and Vite
- CSS for styling and responsive layouts
- ASP.NET Core Web API on .NET 10
- ASP.NET Core Identity
- Entity Framework Core with the Npgsql PostgreSQL provider
- PostgreSQL

#### Local setup

You will need Node.js 22.12 or later, npm, the .NET 10 SDK, and a running PostgreSQL instance. The database creation command below also requires the PostgreSQL `createdb` utility.

Run the following steps from the repository root unless another directory is specified.

##### 1. Clone and install

```bash
git clone https://github.com/enjoythedivision/studyflow-dashboard.git
cd studyflow-dashboard
npm --prefix frontend ci
```

##### 2. Configure the database

Create a local database, replacing `YOUR_POSTGRES_USER` with your PostgreSQL username:

```bash
createdb -U YOUR_POSTGRES_USER studyflow
```

Store the backend connection string in .NET User Secrets. Replace the username and password with your local credentials:

```bash
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Host=localhost;Port=5432;Database=studyflow;Username=YOUR_POSTGRES_USER;Password=YOUR_POSTGRES_PASSWORD" --project backend/Studyflow.Api
```

The backend also accepts `DATABASE_URL`, including PostgreSQL URLs beginning with `postgres://` or `postgresql://`. If `DATABASE_URL` is configured, it takes precedence over `ConnectionStrings:DefaultConnection`.

##### 3. Start the backend

```bash
cd backend/Studyflow.Api
dotnet restore
dotnet run --launch-profile http
```

The API runs at `http://localhost:5067`. Existing Entity Framework Core migrations are applied automatically on startup to create or update the database tables.

The health endpoint is available at `http://localhost:5067/health`. During development, Swagger UI is available at `http://localhost:5067/swagger`.

##### 4. Start the frontend

Create a file named `.env.local` in the `frontend` directory containing:

```env
VITE_API_URL=http://localhost:5067
```

Open a second terminal at the repository root and run:

```bash
cd frontend
npm run dev -- --port 5173 --strictPort
```

Open `http://localhost:5173`, create an account, and log in. A new local database contains no accounts or courses; the hosted demo accounts are not created automatically.

Restart the frontend development server after changing `.env.local`.

##### Frontend checks

From the `frontend` directory, run:

```bash
npm run lint
npm run build
```

These commands check lint rules and produce a production build. They do not run automated application tests.
