const { searchBooks } = require('../../../infrastructure/repositories/bookRepository');

async function searchBooksUseCase(query) {
  return searchBooks(query);
}

module.exports = searchBooksUseCase;
