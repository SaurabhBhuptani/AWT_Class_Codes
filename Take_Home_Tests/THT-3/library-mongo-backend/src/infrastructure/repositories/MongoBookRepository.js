const Book = require("../models/BookModel");
const logger = require("../../config/logger");
const BookRepository = require("../../domain/repositories/BookRepository");

class MongoBookRepository extends BookRepository {
  async create(data) {
    logger.info("MongoBookRepository.create called");
    return Book.create(data);
  }

  async findById(id) {
    return Book.findById(id);
  }

  async findByIsbn(isbn) {
    return Book.findOne({ isbn });
  }

  async findAll({ page = 1, limit = 10, sortBy = "createdAt", order = "desc", filter = {} } = {}) {
    const skip = (Number(page) - 1) * Number(limit);
    const sort = { [sortBy]: order === "asc" ? 1 : -1 };
    return Book.find(filter).sort(sort).skip(skip).limit(Number(limit));
  }

  async search(query, options = {}) {
    const { page = 1, limit = 10 } = options;
    const skip = (Number(page) - 1) * Number(limit);
    const filter = query
      ? {
          $or: [
            { title: { $regex: query, $options: "i" } },
            { author: { $regex: query, $options: "i" } },
            { isbn: { $regex: query, $options: "i" } },
            { category: { $regex: query, $options: "i" } },
            { tags: { $in: [new RegExp(query, "i")] } },
          ],
        }
      : {};
    return Book.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit));
  }

  async update(id, data) {
    logger.info("MongoBookRepository.update called", { bookId: id });
    return Book.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async delete(id) {
    logger.info("MongoBookRepository.delete called", { bookId: id });
    return Book.findByIdAndDelete(id);
  }

  async checkBookAvailability(bookId, quantity = 1) {
    const book = await Book.findById(bookId);
    return !!book && book.availableCopies >= quantity;
  }

  async updateBookStockOnIssue(bookId, quantity = 1) {
    const updated = await Book.findByIdAndUpdate(
      bookId,
      { $inc: { availableCopies: -quantity } },
      { new: true }
    );
    return updated;
  }

  async updateBookStockOnReturn(bookId, quantity = 1) {
    const updated = await Book.findByIdAndUpdate(
      bookId,
      { $inc: { availableCopies: quantity } },
      { new: true }
    );
    return updated;
  }

  async aggregateInventory() {
    return Book.aggregate([
      {
        $group: {
          _id: null,
          totalBooks: { $sum: "$totalCopies" },
          availableBooks: { $sum: "$availableCopies" },
          totalTitles: { $sum: 1 },
        },
      },
    ]);
  }
}

module.exports = MongoBookRepository;
