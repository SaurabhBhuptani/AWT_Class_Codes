const mongoose = require('mongoose');

class IssueBookUseCase {
  constructor(bookRepository, userRepository, transactionRepository, logger) {
    this.bookRepository = bookRepository;
    this.userRepository = userRepository;
    this.transactionRepository = transactionRepository;
    this.logger = logger;
  }

  async execute({ bookId, userId }) {
    const book = await this.bookRepository.findById(bookId);
    if (!book) throw new Error('Book not found');

    const user = await this.userRepository.findById(userId);
    if (!user) throw new Error('User not found');

    const available = await this.bookRepository.checkBookAvailability(bookId, 1);
    if (!available) throw new Error('Book is not available');

    const issueDate = new Date();
    const dueDate = new Date(issueDate);
    dueDate.setDate(dueDate.getDate() + 14);

    await this.bookRepository.updateBookStockOnIssue(bookId, 1);

    const transaction = await this.transactionRepository.create({
      bookId: new mongoose.Types.ObjectId(bookId),
      userId: new mongoose.Types.ObjectId(userId),
      issueDate,
      dueDate,
      returnDate: null,
      status: 'Issued',
      fine: 0,
    });

    this.logger.info(`Transaction issued: book=${bookId}, user=${userId}`);
    return transaction;
  }
}

module.exports = IssueBookUseCase;
