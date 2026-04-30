import React from "react";

function CategoryStrip({ categories, activeCategory, setActiveCategory }) {
  return (
    <section className="category-strip">
      {categories.map((category) => (
        <button
          key={category}
          className={`category-chip ${
            activeCategory === category ? "active" : ""
          }`}
          onClick={() => setActiveCategory(category)}
        >
          {category}
        </button>
      ))}
    </section>
  );
}

export default CategoryStrip;