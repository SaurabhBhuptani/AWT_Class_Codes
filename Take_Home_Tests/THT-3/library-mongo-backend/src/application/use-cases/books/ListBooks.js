class ListBooksUseCase {
  constructor({ bookRepository }) {
    this.bookRepository = bookRepository;
  }

  async execute(query = {}) {
    const { search, page = 1, limit = 10, sortBy = "createdAt", order = "desc", category, availability } = query;

    const filter = {};
    if (category) filter.category = category;

    if (availability === "available") filter.availableCopies = { $gt: 0 };
    if (availability === "out") filter.availableCopies = 0;

    if (search && String(search).trim()) {
      return this.bookRepository.search(String(search).trim(), { page, limit });
    }

    return this.bookRepository.findAll({ page, limit, sortBy, order, filter });
  }
}

module.exports = ListBooksUseCase;
