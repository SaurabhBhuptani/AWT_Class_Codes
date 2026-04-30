class GetCurrentUserUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(userId) {
    return this.userRepository.findById(userId);
  }
}

module.exports = GetCurrentUserUseCase;
