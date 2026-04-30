class TransactionRepository {
  async create() { throw new Error("Not implemented"); }
  async findById() { throw new Error("Not implemented"); }
  async findAll() { throw new Error("Not implemented"); }
  async findByUserId() { throw new Error("Not implemented"); }
  async findByBookId() { throw new Error("Not implemented"); }
  async findOverdueTransactions() { throw new Error("Not implemented"); }
  async renewTransaction() { throw new Error("Not implemented"); }
  async returnTransaction() { throw new Error("Not implemented"); }
  async aggregatePopularBooks() { throw new Error("Not implemented"); }
  async aggregateUserHistory() { throw new Error("Not implemented"); }
}

module.exports = TransactionRepository;
