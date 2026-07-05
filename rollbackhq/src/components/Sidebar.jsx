import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <nav className="sidebar">
      <h1 className="sidebar-logo">RollbackHQ</h1>
      <NavLink to="/">Dashboard</NavLink>
      <NavLink to="/snapshots">Snapshots</NavLink>
      <NavLink to="/ai-changes">AI Changes</NavLink>
      <NavLink to="/history">History</NavLink>
      <NavLink to="/settings">Settings</NavLink>
    </nav>
  );
}

export default Sidebar;