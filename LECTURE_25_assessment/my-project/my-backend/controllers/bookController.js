const Book = require("../models/Book");

// Add Book
exports.addBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get All Books or Filtered
exports.getBooks = async (req, res) => {
  try {
    const { status, author } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (author) filter.author = new RegExp(author, "i");
    
    const books = await Book.find(filter).sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Book
exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete Book
exports.deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Summary Stats
exports.getSummary = async (req, res) => {
  try {
    const books = await Book.find();

    const summary = {
      toRead: books.filter(b => b.status === "To Read").length,
      reading: books.filter(b => b.status === "Reading").length,
      completed: books.filter(b => b.status === "Completed").length,
      totalReadingTime: books
        .filter(b => b.status === "Completed" && b.startDate && b.endDate)
        .reduce((total, book) => {
          const diff = new Date(book.endDate) - new Date(book.startDate);
          return total + diff;
        }, 0)
    };

    res.json(summary);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
