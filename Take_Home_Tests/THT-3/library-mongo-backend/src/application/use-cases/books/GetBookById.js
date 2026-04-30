class GetBookByIdUseCase {
  constructor({ bookRepository }) {
    this.bookRepository = bookRepository;
  }

  async execute(id) {
    const book = await this.bookRepository.findById(id);
    if (!book) {
      const error = new Error("Book not found");
      error.statusCode = 404;
      throw error;
    }
    return book;
  }
}

module.exports = GetBookByIdUseCase;
