import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/employees', label: 'Employee List' },
  { to: '/employees/new', label: 'Add Employee' },
  { to: '/counter', label: 'Counter' },
];

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink className="brand" to="/" aria-label="PeopleDesk home">
          <span className="brand-mark">P</span>
          <span>people<span className="brand-light">desk</span></span>
        </NavLink>
        <p className="nav-caption">WORKSPACE</p>
        <nav className="main-nav" aria-label="Main navigation">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              <span className={`nav-icon icon-${label.toLowerCase().replaceAll(' ', '-')}`} aria-hidden="true" />
              {label}
              {label === 'Add Employee' && <span className="nav-plus">+</span>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-note">
          <span className="note-orb" />
          <div><strong>Your people, in sync.</strong><span>Everything in one place.</span></div>
        </div>
        <div className="sidebar-footer">
          <span className="avatar avatar-small">PD</span>
          <span><strong>People admin</strong><small>Workspace owner</small></span>
          <span className="footer-dots" aria-hidden="true">···</span>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <span className="breadcrumb">Workspace <span>/</span> People</span>
          <div className="topbar-right">
            <span className="system-status"><i /> System online</span>
            <span className="avatar">PD</span>
          </div>
        </header>
        <main className="page-content">{children}</main>
        <footer className="page-footer">PeopleDesk <span>·</span> Employee management made simple</footer>
      </div>
    </div>
  );
}
