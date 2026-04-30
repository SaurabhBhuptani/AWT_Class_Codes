import React from "react";

function CartSidebar({ isOpen, cartItems, onClose, onAdd, onRemove, onClear }) {
  const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <aside className={`cart-sidebar ${isOpen ? "open" : ""}`}>
      <div className="cart-header">
        <h2>My Cart</h2>
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>
      </div>

      <div className="cart-summary">
        <div>{totalItems} item(s)</div>
        <button className="clear-btn" onClick={onClear}>
          Clear Cart
        </button>
      </div>

      <div className="cart-items">
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            Your cart is empty
          </div>
        ) : (
          cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} />
              <div className="cart-item-info">
                <h4>{item.title}</h4>
                <p>₹{item.price.toLocaleString()}</p>
                <div className="qty-row">
                  <button onClick={() => onRemove(item)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => onAdd(item)}>+</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="cart-footer">
        <div className="total-row">
          <span>Total</span>
          <strong>₹{totalPrice.toLocaleString()}</strong>
        </div>
        <button className="checkout-btn">Place Order</button>
      </div>
    </aside>
  );
}

export default CartSidebar;