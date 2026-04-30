const logger = require("../../../config/logger");

class DeleteUserUseCase {
  constructor({ userRepository }) {
    this.userRepository = userRepository;
  }

  async execute(id) {
    const deleted = await this.userRepository.delete(id);
    if (!deleted) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }
    logger.info("User deleted", { userId: id });
    return deleted;
  }
}

module.exports = DeleteUserUseCase;
