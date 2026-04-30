class CreateBookUseCase {
  constructor(bookRepository, logger) {
    this.bookRepository = bookRepository;
    this.logger = logger;
  }

  async execute(data) {
    const exists = await this.bookRepository.findByISBN(data.isbn);
    if (exists) throw new Error('ISBN already exists');

    const book = await this.bookRepository.create({
      title: data.title,
      author: data.author,
      isbn: data.isbn,
      totalCopies: Number(data.totalCopies),
      availableCopies: Number(data.availableCopies ?? data.totalCopies),
    });

    this.logger.info(`Book created: ${book.isbn}`);
    return book;
  }
}

module.exports = CreateBookUseCase;
