const AppError = require('../../errors/AppError');
const { getUserById } = require('../../../infrastructure/repositories/userRepository');
const { toPublicUser } = require('../../../domain/entities/User');

async function getUserByIdUseCase(id) {
  const user = await getUserById(id);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  return toPublicUser(user);
}

module.exports = getUserByIdUseCase;
