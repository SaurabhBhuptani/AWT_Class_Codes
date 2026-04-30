class RenewBookUseCase {
  constructor(transactionRepository, logger) {
    this.transactionRepository = transactionRepository;
    this.logger = logger;
  }

  async execute(transactionId) {
    const current = await this.transactionRepository.findById(transactionId);
    if (!current) throw new Error('Transaction not found');
    if (current.status === 'Returned') throw new Error('Returned book cannot be renewed');

    const nextDue = new Date(current.dueDate);
    nextDue.setDate(nextDue.getDate() + 14);

    const updated = await this.transactionRepository.renewTransaction(transactionId, nextDue);
    this.logger.info(`Transaction renewed: ${transactionId}`);
    return updated;
  }
}

module.exports = RenewBookUseCase;
