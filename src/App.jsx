import { useState } from "react";
import "./App.css";

const products = [
  { name: "Phone", price: 500 },
  { name: "Laptop", price: 1000 },
  { name: "Headphones", price: 200 },
  { name: "Tablet", price: 800 },
];

export default function App() {
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const filtered = products.filter((p) => {
    const matchesName = p.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesPrice =
      maxPrice === "" || p.price <= Number(maxPrice);

    return matchesName && matchesPrice;
  });

  return (
    <div className="container">
      <h2>Product Catalog</h2>

      {/* 🔍 Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          type="number"
          placeholder="Max Price (e.g. 1000)"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      {/* 🛒 Cards */}
      <div className="card-container">
        {filtered.length > 0 ? (
          filtered.map((p, i) => (
            <div key={i} className="card">
              <h3>{p.name}</h3>
              <p>💲 {p.price}</p>
            </div>
          ))
        ) : (
          <p>No products found</p>
        )}
      </div>
    </div>
  );
}