const express = require("express");

const app = express();

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to my server!");
});

// About route
app.get("/about", (req, res) => {
  res.send("This is the About page");
});

// Contact route
app.get("/contact", (req, res) => {
  res.send("This is the Contact page");
});

// Server start
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});