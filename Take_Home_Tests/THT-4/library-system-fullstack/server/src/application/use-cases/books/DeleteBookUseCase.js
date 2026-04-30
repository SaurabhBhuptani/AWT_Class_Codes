class DeleteBookUseCase {
  constructor(bookRepository, logger) {
    this.bookRepository = bookRepository;
    this.logger = logger;
  }

  async execute(id) {
    const deleted = await this.bookRepository.deleteById(id);
    if (!deleted) throw new Error('Book not found');
    this.logger.info(`Book deleted: ${id}`);
    return deleted;
  }
}

module.exports = DeleteBookUseCase;
