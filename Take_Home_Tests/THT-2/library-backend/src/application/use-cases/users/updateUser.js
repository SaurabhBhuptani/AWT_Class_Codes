const AppError = require('../../errors/AppError');
const { getUserById, updateUser, getAllUsers } = require('../../../infrastructure/repositories/userRepository');
const { toPublicUser } = require('../../../domain/entities/User');

async function updateUserUseCase(id, input) {
  const existing = await getUserById(id);
  if (!existing) {
    throw new AppError('User not found', 404);
  }

  if (input.email && input.email.toLowerCase() !== existing.email.toLowerCase()) {
    const allUsers = await getAllUsers();
    const duplicate = allUsers.find((u) => u.email.toLowerCase() === input.email.toLowerCase());
    if (duplicate) {
      throw new AppError('Email already exists', 409);
    }
  }

  const updated = await updateUser(id, input);
  return toPublicUser(updated);
}

module.exports = updateUserUseCase;
