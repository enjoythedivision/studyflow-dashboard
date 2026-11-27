export default function Sidebar({ user, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span>Study</span>
        <span>Flow</span>
      </div>

      {user && (
        <div className="sidebar__account">
          <p>Hi, {user.username || user.email}!</p>
          <button className="sidebar__logout" type="button" onClick={onLogout}>
            Logout
          </button>
        </div>
      )}
    </aside>
  );
}
