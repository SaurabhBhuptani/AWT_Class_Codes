const { getAllBooks } = require('../../../infrastructure/repositories/bookRepository');
const { getAllTransactions } = require('../../../infrastructure/repositories/transactionRepository');

async function inventorySummaryUseCase() {
  const books = await getAllBooks();
  const txs = await getAllTransactions();

  const totalCopies = books.reduce((sum, book) => sum + Number(book.totalCopies || 0), 0);
  const availableCopies = books.reduce((sum, book) => sum + Number(book.availableCopies || 0), 0);

  return {
    totalBooks: books.length,
    totalCopies,
    availableCopies,
    issuedActive: txs.filter((tx) => tx.status !== 'Returned').length,
    issuedHistory: txs.filter((tx) => tx.type === 'Issue').length,
    returned: txs.filter((tx) => tx.status === 'Returned').length
  };
}

module.exports = inventorySummaryUseCase;
