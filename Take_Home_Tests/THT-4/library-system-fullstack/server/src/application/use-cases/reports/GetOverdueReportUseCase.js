class GetOverdueReportUseCase {
  constructor(transactionRepository) {
    this.transactionRepository = transactionRepository;
  }

  async execute(params) {
    return this.transactionRepository.findOverdueTransactions(params);
  }
}

module.exports = GetOverdueReportUseCase;
