const MongoBookRepository = require("./infrastructure/repositories/MongoBookRepository");
const MongoUserRepository = require("./infrastructure/repositories/MongoUserRepository");
const MongoTransactionRepository = require("./infrastructure/repositories/MongoTransactionRepository");

const RegisterUserUseCase = require("./application/use-cases/auth/RegisterUser");
const LoginUserUseCase = require("./application/use-cases/auth/LoginUser");

const CreateBookUseCase = require("./application/use-cases/books/CreateBook");
const ListBooksUseCase = require("./application/use-cases/books/ListBooks");
const GetBookUseCase = require("./application/use-cases/books/GetBookById");
const UpdateBookUseCase = require("./application/use-cases/books/UpdateBook");
const DeleteBookUseCase = require("./application/use-cases/books/DeleteBook");
const SearchBooksUseCase = require("./application/use-cases/books/SearchBooks");

const ListUsersUseCase = require("./application/use-cases/users/ListUsers");
const GetUserProfileUseCase = require("./application/use-cases/users/GetUserProfile");
const UpdateUserUseCase = require("./application/use-cases/users/UpdateUser");
const DeleteUserUseCase = require("./application/use-cases/users/DeleteUser");

const IssueBookUseCase = require("./application/use-cases/transactions/IssueBook");
const RenewBookUseCase = require("./application/use-cases/transactions/RenewBook");
const ReturnBookUseCase = require("./application/use-cases/transactions/ReturnBook");
const ListTransactionsUseCase = require("./application/use-cases/transactions/ListTransactions");

const GetOverdueReportUseCase = require("./application/use-cases/reports/GetOverdueReport");
const GetPopularBooksReportUseCase = require("./application/use-cases/reports/GetPopularBooksReport");
const GetUserHistoryReportUseCase = require("./application/use-cases/reports/GetUserHistoryReport");
const GetInventoryReportUseCase = require("./application/use-cases/reports/GetInventoryReport");

function createContainer() {
  const bookRepository = new MongoBookRepository();
  const userRepository = new MongoUserRepository();
  const transactionRepository = new MongoTransactionRepository();

  return {
    repos: { bookRepository, userRepository, transactionRepository },
    useCases: {
      registerUser: new RegisterUserUseCase({ userRepository }),
      loginUser: new LoginUserUseCase({ userRepository }),
      createBook: new CreateBookUseCase({ bookRepository }),
      listBooks: new ListBooksUseCase({ bookRepository }),
      getBookById: new GetBookUseCase({ bookRepository }),
      updateBook: new UpdateBookUseCase({ bookRepository }),
      deleteBook: new DeleteBookUseCase({ bookRepository }),
      searchBooks: new SearchBooksUseCase({ bookRepository }),
      listUsers: new ListUsersUseCase({ userRepository }),
      getUserProfile: new GetUserProfileUseCase({ userRepository }),
      updateUser: new UpdateUserUseCase({ userRepository }),
      deleteUser: new DeleteUserUseCase({ userRepository }),
      issueBook: new IssueBookUseCase({ bookRepository, userRepository, transactionRepository }),
      renewBook: new RenewBookUseCase({ transactionRepository }),
      returnBook: new ReturnBookUseCase({ bookRepository, transactionRepository }),
      listTransactions: new ListTransactionsUseCase({ transactionRepository }),
      getOverdueReport: new GetOverdueReportUseCase({ transactionRepository }),
      getPopularBooksReport: new GetPopularBooksReportUseCase({ transactionRepository, bookRepository }),
      getUserHistoryReport: new GetUserHistoryReportUseCase({ transactionRepository, userRepository }),
      getInventoryReport: new GetInventoryReportUseCase({ bookRepository, transactionRepository }),
    },
  };
}

module.exports = createContainer;
