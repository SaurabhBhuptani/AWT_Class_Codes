const { getAllUsers } = require('../../../infrastructure/repositories/userRepository');
const { toPublicUser } = require('../../../domain/entities/User');

async function getUsersUseCase() {
  const users = await getAllUsers();
  return users.map(toPublicUser);
}

module.exports = getUsersUseCase;
