const { logger } = require('./logging/logger');
const MongoBookRepository = require('./repositories/MongoBookRepository');
const MongoUserRepository = require('./repositories/MongoUserRepository');
const MongoTransactionRepository = require('./repositories/MongoTransactionRepository');

const RegisterUserUseCase = require('../application/use-cases/auth/RegisterUserUseCase');
const LoginUserUseCase = require('../application/use-cases/auth/LoginUserUseCase');
const RefreshTokenUseCase = require('../application/use-cases/auth/RefreshTokenUseCase');
const LogoutUserUseCase = require('../application/use-cases/auth/LogoutUserUseCase');
const GetCurrentUserUseCase = require('../application/use-cases/auth/GetCurrentUserUseCase');

const CreateBookUseCase = require('../application/use-cases/books/CreateBookUseCase');
const ListBooksUseCase = require('../application/use-cases/books/ListBooksUseCase');
const GetBookUseCase = require('../application/use-cases/books/GetBookUseCase');
const UpdateBookUseCase = require('../application/use-cases/books/UpdateBookUseCase');
const DeleteBookUseCase = require('../application/use-cases/books/DeleteBookUseCase');

const ListUsersUseCase = require('../application/use-cases/users/ListUsersUseCase');
const GetUserUseCase = require('../application/use-cases/users/GetUserUseCase');
const UpdateUserUseCase = require('../application/use-cases/users/UpdateUserUseCase');
const DeleteUserUseCase = require('../application/use-cases/users/DeleteUserUseCase');

const IssueBookUseCase = require('../application/use-cases/transactions/IssueBookUseCase');
const RenewBookUseCase = require('../application/use-cases/transactions/RenewBookUseCase');
const ReturnBookUseCase = require('../application/use-cases/transactions/ReturnBookUseCase');
const ListTransactionsUseCase = require('../application/use-cases/transactions/ListTransactionsUseCase');

const GetOverdueReportUseCase = require('../application/use-cases/reports/GetOverdueReportUseCase');
const GetPopularBooksReportUseCase = require('../application/use-cases/reports/GetPopularBooksReportUseCase');
const GetUserHistoryReportUseCase = require('../application/use-cases/reports/GetUserHistoryReportUseCase');
const GetInventorySummaryUseCase = require('../application/use-cases/reports/GetInventorySummaryUseCase');

const bookRepository = new MongoBookRepository();
const userRepository = new MongoUserRepository();
const transactionRepository = new MongoTransactionRepository();

const useCases = {
  auth: {
    register: new RegisterUserUseCase(userRepository, logger),
    login: new LoginUserUseCase(userRepository, logger),
    refresh: new RefreshTokenUseCase(userRepository, logger),
    logout: new LogoutUserUseCase(userRepository, logger),
    me: new GetCurrentUserUseCase(userRepository),
  },
  books: {
    create: new CreateBookUseCase(bookRepository, logger),
    list: new ListBooksUseCase(bookRepository),
    get: new GetBookUseCase(bookRepository),
    update: new UpdateBookUseCase(bookRepository, logger),
    remove: new DeleteBookUseCase(bookRepository, logger),
  },
  users: {
    list: new ListUsersUseCase(userRepository),
    get: new GetUserUseCase(userRepository),
    update: new UpdateUserUseCase(userRepository, logger),
    remove: new DeleteUserUseCase(userRepository, logger),
  },
  transactions: {
    issue: new IssueBookUseCase(bookRepository, userRepository, transactionRepository, logger),
    renew: new RenewBookUseCase(transactionRepository, logger),
    return: new ReturnBookUseCase(bookRepository, transactionRepository, logger),
    list: new ListTransactionsUseCase(transactionRepository),
  },
  reports: {
    overdue: new GetOverdueReportUseCase(transactionRepository),
    popular: new GetPopularBooksReportUseCase(transactionRepository),
    history: new GetUserHistoryReportUseCase(transactionRepository, userRepository),
    inventory: new GetInventorySummaryUseCase(bookRepository),
  },
};

module.exports = { logger, useCases };
