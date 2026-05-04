const express = require("express");
const app = express();

app.use(express.json()); // middleware to read JSON

// ✅ TEST ROUTE
app.get("/", (req, res) => {
  res.send("Server is working 🚀");
});

// Import routes
const bookRoutes = require("./routes/books");
const authorRoutes = require("./routes/authors");

// Use routes
app.use("/books", bookRoutes);
app.use("/authors", authorRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`📚 Books: http://localhost:${PORT}/books`);
  console.log(`✍️ Authors: http://localhost:${PORT}/authors`);
});