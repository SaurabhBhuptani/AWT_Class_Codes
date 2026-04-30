const bcrypt = require('bcryptjs');
const AppError = require('../../errors/AppError');
const { createUser, getUserByEmail } = require('../../../infrastructure/repositories/userRepository');
const { toPublicUser } = require('../../../domain/entities/User');

async function registerUser(input) {
  const existing = await getUserByEmail(input.email);
  if (existing) {
    throw new AppError('Email already registered', 409);
  }

  const passwordHash = await bcrypt.hash(input.password, 10);

  const user = await createUser({
    name: input.name,
    email: input.email.toLowerCase().trim(),
    passwordHash,
    role: input.role
  });

  return {
    user: toPublicUser(user)
  };
}

module.exports = registerUser;
