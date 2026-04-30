class GetUserHistoryReportUseCase {
  constructor({ transactionRepository, userRepository }) {
    this.transactionRepository = transactionRepository;
    this.userRepository = userRepository;
  }

  async execute(userId) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    const history = await this.transactionRepository.aggregateUserHistory(userId);
    return { user, history };
  }
}

module.exports = GetUserHistoryReportUseCase;
