import React, { useState } from "react";
import "./App.css";

const PRODUCTS = [
  { id: 1, name: "Ballpoint Pens (Pack of 10)", price: 120, category: "Stationery" },
  { id: 2, name: "A4 Notebook", price: 60, category: "Stationery" },
  { id: 3, name: "Canvas Backpack", price: 1299, category: "Bags" },
  { id: 4, name: "Leather Sling Bag", price: 899, category: "Bags" },
  { id: 5, name: "Bluetooth Headphones", price: 2199, category: "Electronics" },
  { id: 6, name: "Portable Charger 10000mAh", price: 899, category: "Electronics" }
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

  const filtered = selectedCategory === "All"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="app">
      <header>
        <h1>Product List</h1>
      </header>

      <div className="controls">
        <label htmlFor="category">Filter by category:</label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <div className="buttons">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cat === selectedCategory ? "active" : ""}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <main>
        {filtered.length === 0 ? (
          <p>No products in this category.</p>
        ) : (
          <ul className="product-list">
            {filtered.map(product => (
              <li key={product.id} className="product-card">
                <div className="product-name">{product.name}</div>
                <div className="product-category">{product.category}</div>
                <div className="product-price">₹{product.price}</div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

export default App;

