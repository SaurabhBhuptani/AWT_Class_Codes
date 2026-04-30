class GetPopularBooksReportUseCase {
  constructor({ transactionRepository, bookRepository }) {
    this.transactionRepository = transactionRepository;
    this.bookRepository = bookRepository;
  }

  async execute() {
    const raw = await this.transactionRepository.aggregatePopularBooks();

    const mapped = await Promise.all(
      raw.map(async (row) => {
        const book = await this.bookRepository.findById(row._id);
        return {
          bookId: row._id,
          title: book ? book.title : "Unknown",
          author: book ? book.author : "Unknown",
          issues: row.issues,
          returned: row.returned,
        };
      })
    );

    return mapped;
  }
}

module.exports = GetPopularBooksReportUseCase;
