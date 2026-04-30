const AppError = require('../../errors/AppError');
const { calculateFine } = require('../../shared/dateHelpers');
const { getTransactionById, updateTransaction } = require('../../../infrastructure/repositories/transactionRepository');
const { getBookById, updateBook } = require('../../../infrastructure/repositories/bookRepository');
const { getUserById, updateUser } = require('../../../infrastructure/repositories/userRepository');

async function returnBookUseCase(input) {
  const tx = await getTransactionById(input.transactionId);
  if (!tx) {
    throw new AppError('Transaction not found', 404);
  }

  if (tx.status === 'Returned') {
    throw new AppError('Book already returned', 400);
  }

  const returnDate = input.returnDate || new Date().toISOString().slice(0, 10);
  const fine = calculateFine(tx.dueDate, returnDate, 10);

  const updatedTx = await updateTransaction(tx.id, {
    status: 'Returned',
    type: 'Return',
    returnDate,
    fine,
    returnedAt: new Date().toISOString().slice(0, 10)
  });

  const book = await getBookById(tx.bookId);
  if (book) {
    await updateBook(book.id, {
      availableCopies: Math.min(book.availableCopies + 1, book.totalCopies)
    });
  }

  const user = await getUserById(tx.userId);
  if (user) {
    const borrowedBooks = (user.borrowedBooks || []).filter((item) => item.transactionId !== tx.id);
    await updateUser(user.id, { borrowedBooks });
  }

  return updatedTx;
}

module.exports = returnBookUseCase;
