export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <main className="auth">
      <aside className="auth__intro">
        <p className="auth__brand">
          <span>Study</span>
          <span>Flow</span>
        </p>
        <p className="auth__headline">Organize and keep track of your courses.</p>
      </aside>

      <section className="auth__card">
        <h1 className="auth__title">{title}</h1>
        {subtitle ? <p className="auth__subtitle">{subtitle}</p> : null}
        {children}
        {footer}
      </section>
    </main>
  );
}
