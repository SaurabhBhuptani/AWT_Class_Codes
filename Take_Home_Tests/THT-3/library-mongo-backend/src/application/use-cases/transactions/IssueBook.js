const logger = require("../../../config/logger");

class IssueBookUseCase {
  constructor({ bookRepository, userRepository, transactionRepository }) {
    this.bookRepository = bookRepository;
    this.userRepository = userRepository;
    this.transactionRepository = transactionRepository;
  }

  async execute({ bookId, userId, issueDate = new Date() }) {
    const book = await this.bookRepository.findById(bookId);
    if (!book) {
      const error = new Error("Book not found");
      error.statusCode = 404;
      throw error;
    }

    const user = await this.userRepository.findById(userId);
    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    const available = await this.bookRepository.checkBookAvailability(bookId, 1);
    if (!available) {
      const error = new Error("Book is not available");
      error.statusCode = 400;
      throw error;
    }

    const dueDate = new Date(issueDate);
    dueDate.setDate(dueDate.getDate() + 14);

    const transaction = await this.transactionRepository.create({
      bookId,
      userId,
      issueDate,
      dueDate,
      returnDate: null,
      status: "Issued",
      fine: 0,
    });

    await this.bookRepository.updateBookStockOnIssue(bookId, 1);

    logger.info("Book issued", {
      transactionId: transaction._id.toString(),
      bookId,
      userId,
      dueDate: transaction.dueDate,
    });

    return transaction;
  }
}

module.exports = IssueBookUseCase;
