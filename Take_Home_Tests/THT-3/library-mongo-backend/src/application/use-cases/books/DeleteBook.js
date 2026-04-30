const logger = require("../../../config/logger");

class DeleteBookUseCase {
  constructor({ bookRepository, transactionRepository }) {
    this.bookRepository = bookRepository;
    this.transactionRepository = transactionRepository;
  }

  async execute(id) {
    const deleted = await this.bookRepository.delete(id);
    if (!deleted) {
      const error = new Error("Book not found");
      error.statusCode = 404;
      throw error;
    }
    logger.info("Book deleted", { bookId: id });
    return deleted;
  }
}

module.exports = DeleteBookUseCase;
