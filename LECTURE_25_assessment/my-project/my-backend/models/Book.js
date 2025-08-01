const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  status: {
    type: String,
    enum: ["To Read", "Reading", "Completed"],
    default: "To Read"
  },
  startDate: Date,
  endDate: Date,
}, { timestamps: true });

module.exports = mongoose.model("Book", BookSchema);
