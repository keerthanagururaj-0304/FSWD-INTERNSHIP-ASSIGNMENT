const express = require("express");
const router = express.Router();
const Task = require("../models/taskModel");

// CREATE
router.post("/", async (req, res) => {
  try {
    const task = new Task({
      title: req.body.title
    });

    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// READ all
router.get("/", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// READ one
router.get("/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  res.json(task);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    {
      title: req.body.title,
      completed: req.body.completed
    },
    { new: true }
  );

  res.json(task);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.send("Task deleted");
});

module.exports = router;