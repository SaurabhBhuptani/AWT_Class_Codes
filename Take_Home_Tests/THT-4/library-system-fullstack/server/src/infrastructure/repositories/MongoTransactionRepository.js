const Transaction = require('../models/TransactionModel');
const { logger } = require('../logging/logger');

class MongoTransactionRepository {
  async create(data) {
    logger.info(`DB create transaction: user=${data.userId} book=${data.bookId}`);
    return Transaction.create(data);
  }

  async findById(id) {
    return Transaction.findById(id).populate('bookId userId');
  }

  async findMany({ page = 1, limit = 10, status = 'All', userId = '', bookId = '', sortBy = 'createdAt', order = 'desc' }) {
    const query = {};
    if (status !== 'All') query.status = status;
    if (userId) query.userId = userId;
    if (bookId) query.bookId = bookId;

    const sort = { [sortBy]: order === 'asc' ? 1 : -1 };
    const skip = (Number(page) - 1) * Number(limit);

    const [items, total] = await Promise.all([
      Transaction.find(query).populate('bookId userId').sort(sort).skip(skip).limit(Number(limit)),
      Transaction.countDocuments(query),
    ]);

    return {
      items,
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.max(Math.ceil(total / Number(limit)), 1),
    };
  }

  async findByUserId(userId, params = {}) {
    return this.findMany({ ...params, userId, sortBy: params.sortBy || 'createdAt', order: params.order || 'desc' });
  }

  async findOverdueTransactions({ page = 1, limit = 10 }) {
    const query = {
      status: { $in: ['Issued', 'Renewed'] },
      dueDate: { $lt: new Date() },
    };

    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Transaction.find(query).populate('bookId userId').sort({ dueDate: 1 }).skip(skip).limit(Number(limit)),
      Transaction.countDocuments(query),
    ]);

    return {
      items,
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.max(Math.ceil(total / Number(limit)), 1),
    };
  }

  async findPopularBooks({ page = 1, limit = 10 }) {
    const aggregated = await Transaction.aggregate([
      {
        $group: {
          _id: '$bookId',
          issueCount: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: 'books',
          localField: '_id',
          foreignField: '_id',
          as: 'book',
        },
      },
      { $unwind: '$book' },
      {
        $project: {
          _id: 0,
          bookId: '$_id',
          issueCount: 1,
          title: '$book.title',
          author: '$book.author',
          isbn: '$book.isbn',
          totalCopies: '$book.totalCopies',
          availableCopies: '$book.availableCopies',
        },
      },
      { $sort: { issueCount: -1, title: 1 } },
    ]);

    const total = aggregated.length;
    const skip = (Number(page) - 1) * Number(limit);
    return {
      items: aggregated.slice(skip, skip + Number(limit)),
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.max(Math.ceil(total / Number(limit)), 1),
    };
  }

  async renewTransaction(id, nextDueDate) {
    logger.info(`DB renew transaction: ${id}`);
    return Transaction.findByIdAndUpdate(
      id,
      { dueDate: nextDueDate, status: 'Renewed' },
      { new: true, runValidators: true }
    ).populate('bookId userId');
  }

  async returnTransaction(id, returnDate, fine) {
    logger.info(`DB return transaction: ${id}, fine=${fine}`);
    return Transaction.findByIdAndUpdate(
      id,
      { returnDate, status: 'Returned', fine },
      { new: true, runValidators: true }
    ).populate('bookId userId');
  }
}

module.exports = MongoTransactionRepository;
