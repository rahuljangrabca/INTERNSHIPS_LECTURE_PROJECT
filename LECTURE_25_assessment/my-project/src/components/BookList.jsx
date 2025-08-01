import React from "react";

const BookList = ({ books, updateBook, deleteBook, moveBook }) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      {["To Read", "Reading", "Completed"].map((status) => (
        <div key={status}>
          <h2 className="font-semibold text-lg mb-2">{status}</h2>
          {books
            .filter((b) => b.status === status)
            .map((book) => (
              <div key={book.id} className="border p-2 mb-2 rounded shadow">
                <div className="font-bold">{book.title}</div>
                <div className="text-sm text-gray-600">Status: {book.status}</div>
                <button
                  className="text-red-500 mr-2"
                  onClick={() => deleteBook(book.id)}
                >
                  Delete
                </button>
                {status !== "Completed" && (
                  <button
                    className="text-green-500"
                    onClick={() =>
                      moveBook(
                        book.id,
                        status === "To Read" ? "Reading" : "Completed"
                      )
                    }
                  >
                    Move to {status === "To Read" ? "Reading" : "Completed"}
                  </button>
                )}
              </div>
            ))}
        </div>
      ))}
    </div>
  );
};

export default BookList;
