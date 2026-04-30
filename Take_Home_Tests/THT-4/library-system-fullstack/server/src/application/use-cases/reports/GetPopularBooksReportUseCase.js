class GetPopularBooksReportUseCase {
  constructor(transactionRepository) {
    this.transactionRepository = transactionRepository;
  }

  async execute(params) {
    return this.transactionRepository.findPopularBooks(params);
  }
}

module.exports = GetPopularBooksReportUseCase;
