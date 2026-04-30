class GetOverdueReportUseCase {
  constructor({ transactionRepository }) {
    this.transactionRepository = transactionRepository;
  }

  async execute() {
    return this.transactionRepository.findOverdueTransactions();
  }
}

module.exports = GetOverdueReportUseCase;
