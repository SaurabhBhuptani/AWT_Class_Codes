import React, { useMemo, useState } from "react";
import products from "./data/products";
import Header from "./components/Header";
import CategoryStrip from "./components/CategoryStrip";
import ProductCard from "./components/ProductCard";
import CartSidebar from "./components/CartSidebar";

function App() {
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchSearch =
        product.title.toLowerCase().includes(search.toLowerCase()) ||
        product.brand.toLowerCase().includes(search.toLowerCase());

      const matchCategory =
        activeCategory === "All" || product.category === activeCategory;

      return matchSearch && matchCategory;
    });
  }, [search, activeCategory]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const increaseQty = (product) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (product) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === product.id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const clearCart = () => setCartItems([]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="app">
      <Header
        search={search}
        setSearch={setSearch}
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      <div className="hero-banner">
        <div className="hero-content">
          <h1>Big Savings on Top Brands</h1>
          <p>Shop fashion, electronics, home essentials and more.</p>
          <button>Shop Now</button>
        </div>
      </div>

      <div className="container">
        <CategoryStrip
          categories={categories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        <div className="section-head">
          <h2>Best Deals for You</h2>
          <span>{filteredProducts.length} items</span>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
          ))}
        </div>
      </div>

      <CartSidebar
        isOpen={isCartOpen}
        cartItems={cartItems}
        onClose={() => setIsCartOpen(false)}
        onAdd={increaseQty}
        onRemove={decreaseQty}
        onClear={clearCart}
      />

      {isCartOpen && <div className="overlay" onClick={() => setIsCartOpen(false)} />}
    </div>
  );
}

export default App;