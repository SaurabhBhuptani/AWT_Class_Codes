const bcrypt = require('bcryptjs');
const AppError = require('../../errors/AppError');
const { getUserByEmail } = require('../../../infrastructure/repositories/userRepository');
const { toPublicUser } = require('../../../domain/entities/User');
const { signToken } = require('../../../infrastructure/security/jwt');

async function loginUser(input) {
  const user = await getUserByEmail(input.email);
  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  const isMatch = await bcrypt.compare(input.password, user.passwordHash);
  if (!isMatch) {
    throw new AppError('Invalid email or password', 401);
  }

  const token = signToken({
    id: user.id,
    email: user.email,
    role: user.role,
    name: user.name
  });

  return {
    token,
    user: toPublicUser(user)
  };
}

module.exports = loginUser;
