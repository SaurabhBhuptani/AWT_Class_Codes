const logger = require("../../../config/logger");

class UpdateBookUseCase {
  constructor({ bookRepository }) {
    this.bookRepository = bookRepository;
  }

  async execute(id, input) {
    const updated = await this.bookRepository.update(id, input);
    if (!updated) {
      const error = new Error("Book not found");
      error.statusCode = 404;
      throw error;
    }
    logger.info("Book updated", { bookId: id });
    return updated;
  }
}

module.exports = UpdateBookUseCase;
