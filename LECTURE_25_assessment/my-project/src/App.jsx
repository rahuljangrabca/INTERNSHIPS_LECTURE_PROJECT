import React, { useState } from "react";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import Summary from "./components/Summary";
const App = () => {
  const [books, setBooks] = useState([]);

  const addBook = (book) => {
    setBooks((prevBooks) => [...prevBooks, { ...book, id: Date.now() }]);
  };

  const updateBook = (updatedBook) => {
    setBooks((prevBooks) =>
      prevBooks.map((b) => (b.id === updatedBook.id ? updatedBook : b))
    );
  };

  const deleteBook = (id) => {
    setBooks((prevBooks) => prevBooks.filter((b) => b.id !== id));
  };

  const moveBook = (id, newStatus) => {
    setBooks((prevBooks) =>
      prevBooks.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
    );
  };

  const getSummary = () => {
    const summary = {
      toRead: 0,
      reading: 0,
      completed: 0,
      totalTime: 0,
    };

    books.forEach((b) => {
      const key = b.status.toLowerCase().replace(/\s/g, "");
      if (summary.hasOwnProperty(key)) summary[key]++;

      if (b.status === "Completed" && b.startDate && b.endDate) {
        const start = new Date(b.startDate);
        const end = new Date(b.endDate);
        if (!isNaN(start) && !isNaN(end)) {
          const diff = (end - start) / (1000 * 3600 * 24);
          summary.totalTime += diff;
        }
      }
    });

    return summary;
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">📚 Book Reading Tracker</h1>
      <BookForm addBook={addBook} />
      <BookList
        books={books}
        updateBook={updateBook}
        deleteBook={deleteBook}
        moveBook={moveBook}
      />
      <Summary summary={getSummary()} />
    </div>
  );
};

export default App;
