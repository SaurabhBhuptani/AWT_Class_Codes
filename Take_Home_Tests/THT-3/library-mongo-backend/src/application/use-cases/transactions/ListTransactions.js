class ListTransactionsUseCase {
  constructor({ transactionRepository }) {
    this.transactionRepository = transactionRepository;
  }

  async execute(query = {}) {
    return this.transactionRepository.findAll(query);
  }
}

module.exports = ListTransactionsUseCase;
