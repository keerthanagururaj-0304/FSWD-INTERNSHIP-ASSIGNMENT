import React, { useState } from "react";

function App() {

  const productsData = [
    { id: 1, name: "Laptop", category: "Electronics" },
    { id: 2, name: "Phone", category: "Electronics" },
    { id: 3, name: "Shirt", category: "Clothing" },
    { id: 4, name: "Shoes", category: "Clothing" },
    { id: 5, name: "Watch", category: "Accessories" }
  ];

  const [category, setCategory] = useState("All");

  const filteredProducts =
    category === "All"
      ? productsData
      : productsData.filter(p => p.category === category);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>

      <h1>Product Listing</h1>

      {/* Filter Buttons */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setCategory("All")}>All</button>
        <button onClick={() => setCategory("Electronics")} style={{ marginLeft: "10px" }}>
          Electronics
        </button>
        <button onClick={() => setCategory("Clothing")} style={{ marginLeft: "10px" }}>
          Clothing
        </button>
        <button onClick={() => setCategory("Accessories")} style={{ marginLeft: "10px" }}>
          Accessories
        </button>
      </div>

      {/* Product Cards */}
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>

        {filteredProducts.map(product => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              padding: "20px",
              borderRadius: "10px",
              width: "150px",
              boxShadow: "0 0 10px rgba(0,0,0,0.1)"
            }}
          >
            <h3>{product.name}</h3>
            <p>{product.category}</p>
          </div>
        ))}

      </div>

    </div>
  );
}

export default App