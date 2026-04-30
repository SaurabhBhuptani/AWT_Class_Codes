class UpdateBookUseCase {
  constructor(bookRepository, logger) {
    this.bookRepository = bookRepository;
    this.logger = logger;
  }

  async execute(id, updates) {
    if (updates.isbn) {
      const conflict = await this.bookRepository.findByISBN(updates.isbn);
      if (conflict && conflict._id.toString() !== id) {
        throw new Error('ISBN already exists');
      }
    }

    const payload = { ...updates };
    if (payload.totalCopies !== undefined) {
      payload.totalCopies = Number(payload.totalCopies);
      if (payload.availableCopies === undefined) payload.availableCopies = payload.totalCopies;
    }
    if (payload.availableCopies !== undefined) payload.availableCopies = Number(payload.availableCopies);

    const book = await this.bookRepository.updateById(id, payload);
    if (!book) throw new Error('Book not found');
    this.logger.info(`Book updated: ${id}`);
    return book;
  }
}

module.exports = UpdateBookUseCase;
