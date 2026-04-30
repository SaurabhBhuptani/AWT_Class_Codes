const { getAllBooks } = require('../../../infrastructure/repositories/bookRepository');

async function getBooksUseCase() {
  return getAllBooks();
}

module.exports = getBooksUseCase;
