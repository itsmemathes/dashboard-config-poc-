import React from "react";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">Config Dashboard</div>
      <nav className="sidebar-nav">
        <button className="sidebar-nav-item active">Dashboard</button>
        <button className="sidebar-nav-item" disabled>
          Reports (POC)
        </button>
        <button className="sidebar-nav-item" disabled>
          Settings (POC)
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;


