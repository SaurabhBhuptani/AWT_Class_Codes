class GetInventoryReportUseCase {
  constructor({ bookRepository, transactionRepository }) {
    this.bookRepository = bookRepository;
    this.transactionRepository = transactionRepository;
  }

  async execute() {
    const inventory = await this.bookRepository.aggregateInventory();
    const overdue = await this.transactionRepository.findOverdueTransactions();

    const summary = inventory[0] || { totalBooks: 0, availableBooks: 0, totalTitles: 0 };

    return {
      summary,
      overdueCount: overdue.length,
    };
  }
}

module.exports = GetInventoryReportUseCase;
