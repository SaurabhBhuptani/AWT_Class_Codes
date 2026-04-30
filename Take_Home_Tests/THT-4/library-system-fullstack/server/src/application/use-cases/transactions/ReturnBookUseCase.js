class ReturnBookUseCase {
  constructor(bookRepository, transactionRepository, logger) {
    this.bookRepository = bookRepository;
    this.transactionRepository = transactionRepository;
    this.logger = logger;
  }

  async execute(transactionId) {
    const current = await this.transactionRepository.findById(transactionId);
    if (!current) throw new Error('Transaction not found');
    if (current.status === 'Returned') throw new Error('Book already returned');

    const returnDate = new Date();
    const due = new Date(current.dueDate);
    const lateDays = Math.max(Math.ceil((returnDate - due) / 86400000), 0);
    const fine = lateDays * 10;

    const bookRef = current.bookId._id || current.bookId;
    await this.bookRepository.updateBookStockOnReturn(bookRef, 1);

    const updated = await this.transactionRepository.returnTransaction(transactionId, returnDate, fine);
    this.logger.info(`Transaction returned: ${transactionId}, fine=${fine}`);
    return updated;
  }
}

module.exports = ReturnBookUseCase;
