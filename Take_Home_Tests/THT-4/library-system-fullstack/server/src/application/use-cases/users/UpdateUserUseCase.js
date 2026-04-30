class UpdateUserUseCase {
  constructor(userRepository, logger) {
    this.userRepository = userRepository;
    this.logger = logger;
  }

  async execute(id, updates) {
    const allowed = {};
    ['name', 'email', 'role', 'studentId'].forEach((key) => {
      if (updates[key] !== undefined) allowed[key] = updates[key];
    });

    const updated = await this.userRepository.updateById(id, allowed);
    if (!updated) throw new Error('User not found');
    this.logger.info(`User updated: ${id}`);
    return updated;
  }
}

module.exports = UpdateUserUseCase;
