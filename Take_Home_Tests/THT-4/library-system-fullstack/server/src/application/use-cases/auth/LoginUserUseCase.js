const bcrypt = require('bcryptjs');
const { signAccessToken, signRefreshToken } = require('../../../infrastructure/security/tokenService');

class LoginUserUseCase {
  constructor(userRepository, logger) {
    this.userRepository = userRepository;
    this.logger = logger;
  }

  async execute({ email, password }) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) throw new Error('Invalid credentials');

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw new Error('Invalid credentials');

    const safeUser = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      studentId: user.studentId || '',
    };

    const accessToken = signAccessToken(safeUser);
    const refreshToken = signRefreshToken(safeUser);
    await this.userRepository.setRefreshTokenHash(user._id, await bcrypt.hash(refreshToken, 12));

    this.logger.info(`Auth login success: ${safeUser.email} role=${safeUser.role}`);
    return { user: safeUser, accessToken, refreshToken };
  }
}

module.exports = LoginUserUseCase;
