import React from "react";

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <h1 className="header-title">Dashboard</h1>
        <p className="header-subtitle">
          Configuration-driven, no hardcoded widgets.
        </p>
      </div>
      <div className="header-right">
        <input
          type="text"
          placeholder="Search (mock)"
          className="header-search"
        />
        <div className="header-avatar">SR</div>
      </div>
    </header>
  );
};

export default Header;


