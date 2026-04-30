class SearchBooksUseCase {
  constructor({ bookRepository }) {
    this.bookRepository = bookRepository;
  }

  async execute(query, options = {}) {
    return this.bookRepository.search(query, options);
  }
}

module.exports = SearchBooksUseCase;
