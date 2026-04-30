import { useState } from "react";
import { products } from "../data/products";

export default function ShoppingList() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? products
      : products.filter(p => p.category === filter);

  return (
    <section>
      <h2>Shopping List</h2>

      <select onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option>Clothing</option>
        <option>Footwear</option>
        <option>Accessories</option>
      </select>

      {filtered.map(item => (
        <div key={item.id} className="card">
          <strong>{item.name}</strong>
          <p>₹{item.price}</p>
        </div>
      ))}
    </section>
  );
}