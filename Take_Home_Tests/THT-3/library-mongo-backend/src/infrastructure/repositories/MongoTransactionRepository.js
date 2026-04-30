const Transaction = require("../models/TransactionModel");
const logger = require("../../config/logger");
const TransactionRepository = require("../../domain/repositories/TransactionRepository");

class MongoTransactionRepository extends TransactionRepository {
  async create(data) {
    logger.info("MongoTransactionRepository.create called");
    return Transaction.create(data);
  }

  async findById(id) {
    return Transaction.findById(id).populate("bookId").populate("userId", "name email role studentId");
  }

  async findAll({ page = 1, limit = 20, filter = {} } = {}) {
    const skip = (Number(page) - 1) * Number(limit);
    return Transaction.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate("bookId")
      .populate("userId", "name email role studentId");
  }

  async findByUserId(userId) {
    return Transaction.find({ userId })
      .sort({ createdAt: -1 })
      .populate("bookId")
      .populate("userId", "name email role studentId");
  }

  async findByBookId(bookId) {
    return Transaction.find({ bookId })
      .sort({ createdAt: -1 })
      .populate("bookId")
      .populate("userId", "name email role studentId");
  }

  async findOverdueTransactions() {
    const now = new Date();
    return Transaction.aggregate([
      { $match: { status: { $in: ["Issued", "Renewed"] }, dueDate: { $lt: now } } },
      {
        $lookup: {
          from: "books",
          localField: "bookId",
          foreignField: "_id",
          as: "book",
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user",
        },
      },
      {
        $addFields: {
          book: { $arrayElemAt: ["$book", 0] },
          user: { $arrayElemAt: ["$user", 0] },
          lateDays: {
            $ceil: {
              $divide: [{ $subtract: [now, "$dueDate"] }, 86400000],
            },
          },
        },
      },
      {
        $addFields: {
          finePreview: { $multiply: ["$lateDays", 10] },
        },
      },
      { $sort: { dueDate: 1 } },
    ]);
  }

  async renewTransaction(id, newDueDate) {
    logger.info("MongoTransactionRepository.renewTransaction called", { transactionId: id });
    return Transaction.findByIdAndUpdate(
      id,
      { dueDate: newDueDate, status: "Renewed" },
      { new: true, runValidators: true }
    ).populate("bookId").populate("userId", "name email role studentId");
  }

  async returnTransaction(id, returnDate, fine = 0) {
    logger.info("MongoTransactionRepository.returnTransaction called", { transactionId: id });
    return Transaction.findByIdAndUpdate(
      id,
      { returnDate, fine, status: "Returned" },
      { new: true, runValidators: true }
    ).populate("bookId").populate("userId", "name email role studentId");
  }

  async aggregatePopularBooks() {
    return Transaction.aggregate([
      {
        $group: {
          _id: "$bookId",
          issues: { $sum: 1 },
          returned: {
            $sum: {
              $cond: [{ $eq: ["$status", "Returned"] }, 1, 0],
            },
          },
        },
      },
      { $sort: { issues: -1 } },
      { $limit: 10 },
    ]);
  }

  async aggregateUserHistory(userId) {
    return Transaction.find({ userId })
      .sort({ createdAt: -1 })
      .populate("bookId")
      .populate("userId", "name email role studentId");
  }
}

module.exports = MongoTransactionRepository;
