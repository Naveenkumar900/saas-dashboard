function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>SaaS Admin</h2>
        <span className="version">v1.0</span>
      </div>

      <nav className="sidebar-nav">
        <a className="active">Dashboard</a>
        <a>Analytics</a>
        <a>Users</a>
        <a>Settings</a>
      </nav>

      <div className="sidebar-footer">
        <p>Naveen Kumar</p>
        <span>Admin</span>
      </div>
    </aside>
  );
}

export default Sidebar;
