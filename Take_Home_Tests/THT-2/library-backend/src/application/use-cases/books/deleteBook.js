const AppError = require('../../errors/AppError');
const { getBookById, deleteBook } = require('../../../infrastructure/repositories/bookRepository');
const { getAllTransactions } = require('../../../infrastructure/repositories/transactionRepository');

async function deleteBookUseCase(id) {
  const book = await getBookById(id);
  if (!book) {
    throw new AppError('Book not found', 404);
  }

  const transactions = await getAllTransactions();
  const activeTx = transactions.some((tx) => tx.bookId === id && tx.status !== 'Returned');
  if (activeTx) {
    throw new AppError('Cannot delete a book with active issued copies', 400);
  }

  return deleteBook(id);
}

module.exports = deleteBookUseCase;
