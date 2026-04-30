import React from "react";

function Sidebar({ categories, activeCategory, setActiveCategory }) {
  return (
    <aside className="sidebar">
      <button
        className={`sidebar-item ${activeCategory === "All" ? "active" : ""}`}
        onClick={() => setActiveCategory("All")}
      >
        Home
      </button>

      <button className="sidebar-item">Shorts</button>
      <button className="sidebar-item">Subscriptions</button>
      <button className="sidebar-item">Library</button>

      <div className="sidebar-divider" />

      <div className="sidebar-section-title">Categories</div>

      {categories.map((cat) => (
        <button
          key={cat}
          className={`sidebar-item ${activeCategory === cat ? "active" : ""}`}
          onClick={() => setActiveCategory(cat)}
        >
          {cat}
        </button>
      ))}
    </aside>
  );
}

export default Sidebar;