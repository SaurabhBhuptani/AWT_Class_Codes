class ListUsersUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(params) {
    return this.userRepository.findMany(params);
  }
}

module.exports = ListUsersUseCase;
