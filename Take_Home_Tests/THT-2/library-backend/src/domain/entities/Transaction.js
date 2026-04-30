const createTransactionEntity = (data) => ({
  id: data.id,
  userId: data.userId,
  userName: data.userName,
  userEmail: data.userEmail,
  bookId: data.bookId,
  bookTitle: data.bookTitle,
  type: data.type,
  status: data.status,
  issuedAt: data.issuedAt,
  dueDate: data.dueDate,
  returnDate: data.returnDate || '',
  fine: Number(data.fine || 0),
  notes: data.notes || '',
  renewedAt: data.renewedAt || '',
  returnedAt: data.returnedAt || '',
  createdAt: data.createdAt || new Date().toISOString(),
  updatedAt: data.updatedAt || new Date().toISOString(),
});

module.exports = { createTransactionEntity };
