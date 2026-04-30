const { getAllTransactions } = require('../../../infrastructure/repositories/transactionRepository');
const { isOverdue } = require('../../shared/dateHelpers');

async function overdueBooksUseCase() {
  const txs = await getAllTransactions();
  return txs
    .filter((tx) => tx.status !== 'Returned' && tx.dueDate && isOverdue(tx.dueDate))
    .map((tx) => {
      const lateDays = Math.max(Math.ceil((Date.now() - new Date(tx.dueDate).getTime()) / 86400000), 0);
      return {
        ...tx,
        lateDays,
        finePreview: lateDays * 10
      };
    });
}

module.exports = overdueBooksUseCase;
