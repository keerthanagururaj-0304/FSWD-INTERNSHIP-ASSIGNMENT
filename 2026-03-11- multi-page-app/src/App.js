import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./Home";
import About from "./About";
import Contact from "./Contact";

function App() {
  return (
    <BrowserRouter>
      <div style={{ textAlign: "center", marginTop: "50px" }}>

        <h1>My Multi Page App</h1>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/about" style={{ marginLeft: "10px" }}>About</Link>
          <Link to="/contact" style={{ marginLeft: "10px" }}>Contact</Link>
        </nav>

        <hr />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;