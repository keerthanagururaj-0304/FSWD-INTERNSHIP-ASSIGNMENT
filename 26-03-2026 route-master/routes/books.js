const express = require("express");
const router = express.Router();

// Dummy data
let books = [
  { id: 1, title: "Harry Potter", authorId: 1 },
  { id: 2, title: "The Hobbit", authorId: 2 }
];

// GET all books
router.get("/", (req, res) => {
  res.json(books);
});

// GET single book
router.get("/:id", (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  if (!book) return res.status(404).send("Book not found");
  res.json(book);
});

// POST new book
router.post("/", (req, res) => {
  const newBook = {
    id: books.length + 1,
    title: req.body.title,
    authorId: req.body.authorId
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT update book
router.put("/:id", (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  if (!book) return res.status(404).send("Book not found");

  book.title = req.body.title;
  book.authorId = req.body.authorId;

  res.json(book);
});

// DELETE book
router.delete("/:id", (req, res) => {
  books = books.filter(b => b.id != req.params.id);
  res.send("Book deleted");
});

module.exports = router;