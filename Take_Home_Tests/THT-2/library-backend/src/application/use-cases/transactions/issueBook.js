const AppError = require('../../errors/AppError');
const { addDays } = require('../../shared/dateHelpers');
const { getUserById, updateUser } = require('../../../infrastructure/repositories/userRepository');
const { getBookById, updateBook } = require('../../../infrastructure/repositories/bookRepository');
const { createTransaction } = require('../../../infrastructure/repositories/transactionRepository');

async function issueBookUseCase(input) {
  const user = await getUserById(input.userId);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  const book = await getBookById(input.bookId);
  if (!book) {
    throw new AppError('Book not found', 404);
  }

  if (book.availableCopies <= 0) {
    throw new AppError('Book is not available', 400);
  }

  const issuedAt = new Date().toISOString().slice(0, 10);
  const dueDate = addDays(issuedAt, 14);

  const transaction = await createTransaction({
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
    bookId: book.id,
    bookTitle: book.title,
    type: 'Issue',
    status: 'Issued',
    issuedAt,
    dueDate,
    returnDate: '',
    fine: 0,
    notes: input.notes || ''
  });

  await updateBook(book.id, {
    availableCopies: book.availableCopies - 1
  });

  const borrowedBooks = Array.isArray(user.borrowedBooks) ? user.borrowedBooks : [];
  borrowedBooks.push({
    transactionId: transaction.id,
    bookId: book.id,
    bookTitle: book.title,
    dueDate
  });

  await updateUser(user.id, { borrowedBooks });

  return transaction;
}

module.exports = issueBookUseCase;
