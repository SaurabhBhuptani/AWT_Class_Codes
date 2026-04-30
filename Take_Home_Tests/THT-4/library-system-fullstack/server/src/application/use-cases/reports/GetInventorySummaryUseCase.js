class GetInventorySummaryUseCase {
  constructor(bookRepository) {
    this.bookRepository = bookRepository;
  }

  async execute() {
    return this.bookRepository.inventorySummary();
  }
}

module.exports = GetInventorySummaryUseCase;
