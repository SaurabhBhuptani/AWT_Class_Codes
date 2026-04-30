const Book = require('../models/BookModel');
const { logger } = require('../logging/logger');

class MongoBookRepository {
  async create(data) {
    logger.info(`DB create book: ${data.isbn}`);
    return Book.create(data);
  }

  async findById(id) {
    logger.info(`DB find book by id: ${id}`);
    return Book.findById(id);
  }

  async findByISBN(isbn) {
    return Book.findOne({ isbn });
  }

  async findMany({ search = '', page = 1, limit = 10, sortBy = 'createdAt', order = 'desc' }) {
    const query = {};
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
        { isbn: { $regex: search, $options: 'i' } },
      ];
    }

    const sort = { [sortBy]: order === 'asc' ? 1 : -1 };
    const skip = (Number(page) - 1) * Number(limit);

    const [items, total] = await Promise.all([
      Book.find(query).sort(sort).skip(skip).limit(Number(limit)),
      Book.countDocuments(query),
    ]);

    return {
      items,
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.max(Math.ceil(total / Number(limit)), 1),
    };
  }

  async updateById(id, updates) {
    logger.info(`DB update book: ${id}`);
    return Book.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
  }

  async deleteById(id) {
    logger.info(`DB delete book: ${id}`);
    return Book.findByIdAndDelete(id);
  }

  async checkBookAvailability(bookId, quantity = 1) {
    const book = await Book.findById(bookId);
    if (!book) return false;
    return book.availableCopies >= quantity;
  }

  async updateBookStockOnIssue(bookId, quantity = 1) {
    logger.info(`DB decrease stock: ${bookId}`);
    return Book.findByIdAndUpdate(bookId, { $inc: { availableCopies: -quantity } }, { new: true });
  }

  async updateBookStockOnReturn(bookId, quantity = 1) {
    logger.info(`DB increase stock: ${bookId}`);
    return Book.findByIdAndUpdate(bookId, { $inc: { availableCopies: quantity } }, { new: true });
  }

  async inventorySummary() {
    const [summary] = await Book.aggregate([
      {
        $group: {
          _id: null,
          totalBooks: { $sum: 1 },
          totalCopies: { $sum: '$totalCopies' },
          availableCopies: { $sum: '$availableCopies' },
        },
      },
    ]);

    const result = summary || { totalBooks: 0, totalCopies: 0, availableCopies: 0 };
    return {
      totalBooks: result.totalBooks,
      totalCopies: result.totalCopies,
      availableCopies: result.availableCopies,
      borrowedCopies: result.totalCopies - result.availableCopies,
      outOfStockBooks: await Book.countDocuments({ availableCopies: 0 }),
      lowStockBooks: await Book.countDocuments({ availableCopies: { $gt: 0, $lte: 2 } }),
    };
  }
}

module.exports = MongoBookRepository;
