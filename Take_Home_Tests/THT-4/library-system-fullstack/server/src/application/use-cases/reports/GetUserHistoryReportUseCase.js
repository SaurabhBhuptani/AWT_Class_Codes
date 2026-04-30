class GetUserHistoryReportUseCase {
  constructor(transactionRepository, userRepository) {
    this.transactionRepository = transactionRepository;
    this.userRepository = userRepository;
  }

  async execute(userId, params) {
    const user = await this.userRepository.findById(userId);
    if (!user) throw new Error('User not found');
    const result = await this.transactionRepository.findByUserId(userId, params);
    return { user, ...result };
  }
}

module.exports = GetUserHistoryReportUseCase;
