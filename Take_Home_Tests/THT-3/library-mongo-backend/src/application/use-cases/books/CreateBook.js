const logger = require("../../../config/logger");

class CreateBookUseCase {
  constructor({ bookRepository }) {
    this.bookRepository = bookRepository;
  }

  async execute(input) {
    const existing = await this.bookRepository.findByIsbn(input.isbn);
    if (existing) {
      const error = new Error("ISBN already exists");
      error.statusCode = 409;
      throw error;
    }

    const book = await this.bookRepository.create({
      title: input.title,
      author: input.author,
      isbn: input.isbn,
      totalCopies: Number(input.totalCopies),
      availableCopies: Number(input.availableCopies ?? input.totalCopies),
      category: input.category || "",
      tags: input.tags || [],
    });

    logger.info("Book created", { bookId: book._id.toString(), isbn: book.isbn });
    return book;
  }
}

module.exports = CreateBookUseCase;
