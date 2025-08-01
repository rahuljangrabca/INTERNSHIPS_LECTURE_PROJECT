import React, { useState } from "react";

const BookForm = ({ addBook }) => {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("To Read");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addBook({
      title,
      status,
      startDate: null,
      endDate: null,
    });
    setTitle("");
    setStatus("To Read");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter book title"
        className="border px-2 py-1 mr-2"
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="border px-2 py-1 mr-2"
      >
        <option>To Read</option>
        <option>Reading</option>
        <option>Completed</option>
      </select>
      <button type="submit" className="bg-blue-500 text-white px-3 py-1 rounded">
        Add Book
      </button>
    </form>
  );
};

export default BookForm;
