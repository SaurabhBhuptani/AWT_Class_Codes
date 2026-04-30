const logger = require("../../../config/logger");

class UpdateUserUseCase {
  constructor({ userRepository }) {
    this.userRepository = userRepository;
  }

  async execute(id, input) {
    const updated = await this.userRepository.update(id, input);
    if (!updated) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }
    logger.info("User updated", { userId: id });
    return updated;
  }
}

module.exports = UpdateUserUseCase;
