import React from "react";

function Header({ search, setSearch }) {
  return (
    <header className="header">
      <div className="logo-area">
        <div className="logo-badge">▶</div>
        <span className="logo-text">MyTube</span>
      </div>

      <div className="search-area">
        <input
          type="text"
          className="search-input"
          placeholder="Search videos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="header-actions">
        <div className="action-dot" />
        <div className="user-avatar">U</div>
      </div>
    </header>
  );
}

export default Header;