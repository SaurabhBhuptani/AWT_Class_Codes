class DeleteUserUseCase {
  constructor(userRepository, logger) {
    this.userRepository = userRepository;
    this.logger = logger;
  }

  async execute(id) {
    const deleted = await this.userRepository.deleteById(id);
    if (!deleted) throw new Error('User not found');
    this.logger.info(`User deleted: ${id}`);
    return deleted;
  }
}

module.exports = DeleteUserUseCase;
