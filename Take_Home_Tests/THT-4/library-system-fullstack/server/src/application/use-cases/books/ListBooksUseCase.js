class ListBooksUseCase {
  constructor(bookRepository) {
    this.bookRepository = bookRepository;
  }

  async execute(params) {
    return this.bookRepository.findMany(params);
  }
}

module.exports = ListBooksUseCase;
