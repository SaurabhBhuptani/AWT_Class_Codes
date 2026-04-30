const AppError = require('../../errors/AppError');
const { getBookById, updateBook } = require('../../../infrastructure/repositories/bookRepository');

async function updateBookUseCase(id, input) {
  const book = await getBookById(id);
  if (!book) {
    throw new AppError('Book not found', 404);
  }

  if (input.totalCopies !== undefined && Number(input.totalCopies) <= 0) {
    throw new AppError('Total copies must be greater than zero', 400);
  }

  const next = await updateBook(id, input);
  return next;
}

module.exports = updateBookUseCase;
