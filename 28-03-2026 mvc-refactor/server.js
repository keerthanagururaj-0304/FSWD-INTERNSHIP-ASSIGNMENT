const express = require("express");
const app = express();

app.use(express.json());

// ✅ Test route
app.get("/", (req, res) => {
  res.send("MVC Task API working 🚀");
});

// Routes
const taskRoutes = require("./routes/taskRoutes");
app.use("/tasks", taskRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`📌 Tasks: http://localhost:${PORT}/tasks`);
});