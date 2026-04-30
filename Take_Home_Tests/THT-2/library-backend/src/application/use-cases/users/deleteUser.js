const AppError = require('../../errors/AppError');
const { getUserById, deleteUser } = require('../../../infrastructure/repositories/userRepository');
const { getAllTransactions } = require('../../../infrastructure/repositories/transactionRepository');

async function deleteUserUseCase(id) {
  const user = await getUserById(id);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  const transactions = await getAllTransactions();
  const activeTx = transactions.some((tx) => tx.userId === id && tx.status !== 'Returned');
  if (activeTx) {
    throw new AppError('Cannot delete user with active issued books', 400);
  }

  return deleteUser(id);
}

module.exports = deleteUserUseCase;
