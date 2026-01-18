function Navbar() {
  return (
    <header className="navbar">
      <h3>Dashboard</h3>

      <div className="navbar-right">
        <input type="text" placeholder="Search..." />
        <span className="notification">🔔</span>
        <div className="avatar">NK</div>
      </div>
    </header>
  );
}

export default Navbar;
