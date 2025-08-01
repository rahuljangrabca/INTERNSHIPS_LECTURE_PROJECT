import React from "react";

const Summary = ({ summary }) => {
  return (
    <div className="mt-6 p-4 border rounded">
      <h2 className="font-bold text-lg mb-2">📊 Summary</h2>
      <p>To Read: {summary.toRead}</p>
      <p>Reading: {summary.reading}</p>
      <p>Completed: {summary.completed}</p>
      <p>Total Reading Time (days): {summary.totalTime.toFixed(1)}</p>
    </div>
  );
};

export default Summary;
