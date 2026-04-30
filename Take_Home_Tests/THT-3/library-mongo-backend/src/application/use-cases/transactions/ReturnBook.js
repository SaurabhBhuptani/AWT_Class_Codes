const logger = require("../../../config/logger");

class ReturnBookUseCase {
  constructor({ bookRepository, transactionRepository }) {
    this.bookRepository = bookRepository;
    this.transactionRepository = transactionRepository;
  }

  async execute({ transactionId, returnDate = new Date() }) {
    const tx = await this.transactionRepository.findById(transactionId);
    if (!tx) {
      const error = new Error("Transaction not found");
      error.statusCode = 404;
      throw error;
    }

    if (tx.status === "Returned") {
      const error = new Error("Book already returned");
      error.statusCode = 400;
      throw error;
    }

    const due = new Date(tx.dueDate);
    const ret = new Date(returnDate);
    const lateDays = Math.max(Math.ceil((ret - due) / 86400000), 0);
    const fine = lateDays * 10;

    const updated = await this.transactionRepository.returnTransaction(transactionId, ret, fine);
    await this.bookRepository.updateBookStockOnReturn(String(tx.bookId._id || tx.bookId), 1);

    logger.info("Book returned", {
      transactionId,
      returnDate: ret,
      fine,
      lateDays,
    });

    return updated;
  }
}

module.exports = ReturnBookUseCase;
