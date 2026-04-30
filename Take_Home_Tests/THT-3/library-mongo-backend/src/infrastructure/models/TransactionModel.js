const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true, index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    issueDate: { type: Date, required: true, default: Date.now },
    dueDate: { type: Date, required: true, index: true },
    returnDate: { type: Date, default: null },
    status: { type: String, enum: ["Issued", "Renewed", "Returned"], default: "Issued", index: true },
    fine: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

transactionSchema.index({ userId: 1, status: 1 });
transactionSchema.index({ bookId: 1, status: 1 });
transactionSchema.index({ dueDate: 1, status: 1 });

module.exports = mongoose.model("Transaction", transactionSchema);
