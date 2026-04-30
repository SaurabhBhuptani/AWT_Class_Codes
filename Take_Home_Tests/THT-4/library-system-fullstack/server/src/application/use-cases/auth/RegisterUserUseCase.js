const bcrypt = require('bcryptjs');
const { signAccessToken, signRefreshToken } = require('../../../infrastructure/security/tokenService');

class RegisterUserUseCase {
  constructor(userRepository, logger) {
    this.userRepository = userRepository;
    this.logger = logger;
  }

  async execute({ name, email, password, role = 'student', studentId = '' }) {
    const existing = await this.userRepository.findByEmail(email);
    if (existing) {
      throw new Error('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const created = await this.userRepository.create({
      name,
      email,
      password: hashedPassword,
      role,
      studentId: studentId || undefined,
    });

    const safeUser = {
      id: created._id.toString(),
      name: created.name,
      email: created.email,
      role: created.role,
      studentId: created.studentId || '',
    };

    const accessToken = signAccessToken(safeUser);
    const refreshToken = signRefreshToken(safeUser);
    await this.userRepository.setRefreshTokenHash(created._id, await bcrypt.hash(refreshToken, 12));

    this.logger.info(`Auth register success: ${safeUser.email} role=${safeUser.role}`);
    return { user: safeUser, accessToken, refreshToken };
  }
}

module.exports = RegisterUserUseCase;
