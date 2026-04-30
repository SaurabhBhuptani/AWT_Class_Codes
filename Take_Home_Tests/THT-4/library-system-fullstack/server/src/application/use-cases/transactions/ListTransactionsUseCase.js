class ListTransactionsUseCase {
  constructor(transactionRepository) {
    this.transactionRepository = transactionRepository;
  }

  async execute(params) {
    return this.transactionRepository.findMany(params);
  }
}

module.exports = ListTransactionsUseCase;
