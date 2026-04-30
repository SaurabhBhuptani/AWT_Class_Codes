class GetBookUseCase {
  constructor(bookRepository) {
    this.bookRepository = bookRepository;
  }

  async execute(id) {
    const book = await this.bookRepository.findById(id);
    if (!book) throw new Error('Book not found');
    return book;
  }
}

module.exports = GetBookUseCase;
