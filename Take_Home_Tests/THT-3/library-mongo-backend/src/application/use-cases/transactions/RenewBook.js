const logger = require("../../../config/logger");

class RenewBookUseCase {
  constructor({ transactionRepository }) {
    this.transactionRepository = transactionRepository;
  }

  async execute({ transactionId, extraDays = 14 }) {
    const tx = await this.transactionRepository.findById(transactionId);
    if (!tx) {
      const error = new Error("Transaction not found");
      error.statusCode = 404;
      throw error;
    }

    if (tx.status === "Returned") {
      const error = new Error("Cannot renew returned transaction");
      error.statusCode = 400;
      throw error;
    }

    const newDueDate = new Date(tx.dueDate);
    newDueDate.setDate(newDueDate.getDate() + Number(extraDays || 14));

    const updated = await this.transactionRepository.renewTransaction(transactionId, newDueDate);

    logger.info("Book renewed", {
      transactionId,
      oldDueDate: tx.dueDate,
      newDueDate,
    });

    return updated;
  }
}

module.exports = RenewBookUseCase;
