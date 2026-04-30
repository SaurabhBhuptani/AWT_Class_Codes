const bcrypt = require('bcryptjs');
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require('../../../infrastructure/security/tokenService');

class RefreshTokenUseCase {
  constructor(userRepository, logger) {
    this.userRepository = userRepository;
    this.logger = logger;
  }

  async execute(refreshToken) {
    if (!refreshToken) throw new Error('Refresh token missing');

    const payload = verifyRefreshToken(refreshToken);
    const user = await this.userRepository.findByEmail(payload.email);
    if (!user || !user.refreshTokenHash) throw new Error('Session expired');

    const matches = await bcrypt.compare(refreshToken, user.refreshTokenHash);
    if (!matches) throw new Error('Session expired');

    const safeUser = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      studentId: user.studentId || '',
    };

    const accessToken = signAccessToken(safeUser);
    const newRefreshToken = signRefreshToken(safeUser);
    await this.userRepository.setRefreshTokenHash(user._id, await bcrypt.hash(newRefreshToken, 12));

    this.logger.info(`Auth refresh success: ${safeUser.email}`);
    return { user: safeUser, accessToken, refreshToken: newRefreshToken };
  }
}

module.exports = RefreshTokenUseCase;
