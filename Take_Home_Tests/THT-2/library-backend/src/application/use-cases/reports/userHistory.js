const AppError = require('../../errors/AppError');
const { getUserById } = require('../../../infrastructure/repositories/userRepository');
const { getAllTransactions } = require('../../../infrastructure/repositories/transactionRepository');

async function userHistoryUseCase(userId) {
  const user = await getUserById(userId);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  const txs = await getAllTransactions();
  return txs.filter((tx) => tx.userId === userId);
}

module.exports = userHistoryUseCase;
