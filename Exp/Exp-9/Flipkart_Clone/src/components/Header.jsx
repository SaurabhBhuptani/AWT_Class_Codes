import React from "react";

function Header({ search, setSearch, cartCount, onCartClick }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo-wrap">
          <div className="logo-text">Flipkart</div>
          <div className="logo-tag">Explore Plus</div>
        </div>

        <div className="search-wrap">
          <input
            className="search-input"
            type="text"
            placeholder="Search for products, brands and more"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="header-actions">
          <button className="header-btn">Login</button>
          <button className="header-btn">Become a Seller</button>
          <button className="cart-btn" onClick={onCartClick}>
            Cart <span className="cart-badge">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;