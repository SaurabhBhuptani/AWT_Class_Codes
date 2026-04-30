const AppError = require('../../errors/AppError');
const { addDays } = require('../../shared/dateHelpers');
const { getTransactionById, updateTransaction } = require('../../../infrastructure/repositories/transactionRepository');
const { getUserById, updateUser } = require('../../../infrastructure/repositories/userRepository');

async function renewBookUseCase(input) {
  const tx = await getTransactionById(input.transactionId);
  if (!tx) {
    throw new AppError('Transaction not found', 404);
  }

  if (tx.status === 'Returned') {
    throw new AppError('Returned books cannot be renewed', 400);
  }

  const newDueDate = addDays(tx.dueDate, 14);

  const updatedTx = await updateTransaction(tx.id, {
    dueDate: newDueDate,
    status: 'Renewed',
    renewedAt: new Date().toISOString().slice(0, 10)
  });

  const user = await getUserById(tx.userId);
  if (user) {
    const borrowedBooks = (user.borrowedBooks || []).map((item) =>
      item.transactionId === tx.id ? { ...item, dueDate: newDueDate } : item
    );
    await updateUser(user.id, { borrowedBooks });
  }

  return updatedTx;
}

module.exports = renewBookUseCase;
