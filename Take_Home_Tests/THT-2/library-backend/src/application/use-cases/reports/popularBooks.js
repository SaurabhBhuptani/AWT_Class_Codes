const { getAllTransactions } = require('../../../infrastructure/repositories/transactionRepository');

async function popularBooksUseCase() {
  const txs = await getAllTransactions();
  const counts = new Map();
  const byBook = {};

  txs.forEach((tx) => {
    if (!byBook[tx.bookId]) byBook[tx.bookId] = tx.bookTitle;
    if (tx.type !== 'Issue') return;
    counts.set(tx.bookId, (counts.get(tx.bookId) || 0) + 1);
  });

  return Array.from(counts.entries())
    .map(([bookId, count]) => ({
      bookId,
      bookTitle: byBook[bookId] || bookId,
      count
    }))
    .sort((a, b) => b.count - a.count);
}

module.exports = popularBooksUseCase;
