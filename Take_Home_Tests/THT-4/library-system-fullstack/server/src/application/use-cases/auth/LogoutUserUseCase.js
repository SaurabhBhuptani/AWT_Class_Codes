const { verifyRefreshToken } = require('../../../infrastructure/security/tokenService');

class LogoutUserUseCase {
  constructor(userRepository, logger) {
    this.userRepository = userRepository;
    this.logger = logger;
  }

  async execute(refreshToken) {
    if (!refreshToken) return true;
    try {
      const payload = verifyRefreshToken(refreshToken);
      await this.userRepository.clearRefreshTokenHash(payload.sub);
      this.logger.info(`Auth logout success: ${payload.email}`);
    } catch (error) {
      this.logger.warn(`Auth logout token invalid: ${error.message}`);
    }
    return true;
  }
}

module.exports = LogoutUserUseCase;
