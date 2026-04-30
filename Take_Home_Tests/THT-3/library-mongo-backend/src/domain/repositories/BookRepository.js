class BookRepository {
  async create() { throw new Error("Not implemented"); }
  async findById() { throw new Error("Not implemented"); }
  async findByIsbn() { throw new Error("Not implemented"); }
  async findAll() { throw new Error("Not implemented"); }
  async search() { throw new Error("Not implemented"); }
  async update() { throw new Error("Not implemented"); }
  async delete() { throw new Error("Not implemented"); }
  async checkBookAvailability() { throw new Error("Not implemented"); }
  async updateBookStockOnIssue() { throw new Error("Not implemented"); }
  async updateBookStockOnReturn() { throw new Error("Not implemented"); }
  async aggregateInventory() { throw new Error("Not implemented"); }
}

module.exports = BookRepository;
