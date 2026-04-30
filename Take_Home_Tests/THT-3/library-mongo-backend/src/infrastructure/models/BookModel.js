const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, index: true },
    author: { type: String, required: true, trim: true, index: true },
    isbn: { type: String, required: true, trim: true, unique: true, index: true },
    totalCopies: { type: Number, required: true, min: 0 },
    availableCopies: { type: Number, required: true, min: 0 },
    category: { type: String, trim: true, default: "" },
    tags: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

bookSchema.index({ isbn: 1 }, { unique: true });
bookSchema.index({ title: "text", author: "text", isbn: "text", category: "text", tags: "text" });

module.exports = mongoose.model("Book", bookSchema);
