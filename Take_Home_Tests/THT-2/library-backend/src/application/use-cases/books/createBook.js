const AppError = require('../../errors/AppError');
const { createBook } = require('../../../infrastructure/repositories/bookRepository');

async function createBookUseCase(input) {
  if (input.totalCopies <= 0) {
    throw new AppError('Total copies must be greater than zero', 400);
  }

  const created = await createBook(input);
  return created;
}

module.exports = createBookUseCase;
