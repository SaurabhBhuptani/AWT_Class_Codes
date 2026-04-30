const AppError = require('../../errors/AppError');
const { getUserById } = require('../../../infrastructure/repositories/userRepository');
const { toPublicUser } = require('../../../domain/entities/User');
const { getAllTransactions } = require('../../../infrastructure/repositories/transactionRepository');

async function getProfileUseCase(id) {
  const user = await getUserById(id);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  const transactions = await getAllTransactions();
  const history = transactions.filter((tx) => tx.userId === id);

  return {
    user: toPublicUser(user),
    history
  };
}

module.exports = getProfileUseCase;
