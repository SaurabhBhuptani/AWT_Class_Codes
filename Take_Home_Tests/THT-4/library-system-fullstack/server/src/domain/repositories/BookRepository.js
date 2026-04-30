class BookRepository {
  async create() { throw new Error('Not implemented'); }
  async findById() { throw new Error('Not implemented'); }
  async findMany() { throw new Error('Not implemented'); }
  async updateById() { throw new Error('Not implemented'); }
  async deleteById() { throw new Error('Not implemented'); }
  async findByISBN() { throw new Error('Not implemented'); }
  async checkBookAvailability() { throw new Error('Not implemented'); }
  async updateBookStockOnIssue() { throw new Error('Not implemented'); }
  async updateBookStockOnReturn() { throw new Error('Not implemented'); }
  async inventorySummary() { throw new Error('Not implemented'); }
}
module.exports = BookRepository;
