import React from "react";

function ProductCard({ product, onAddToCart }) {
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <div className="product-card">
      <div className="product-image-wrap">
        <img className="product-image" src={product.image} alt={product.title} />
      </div>

      <div className="product-info">
        <div className="product-brand">{product.brand}</div>
        <h3 className="product-title">{product.title}</h3>
        <div className="rating-row">
          <span className="rating-badge">{product.rating} ★</span>
          <span className="rating-text">Highly rated</span>
        </div>

        <div className="price-row">
          <span className="price">₹{product.price.toLocaleString()}</span>
          <span className="mrp">₹{product.mrp.toLocaleString()}</span>
          <span className="discount">{discount}% off</span>
        </div>

        <button className="add-btn" onClick={() => onAddToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;