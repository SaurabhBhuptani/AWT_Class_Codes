const createBookEntity = (data) => ({
  id: data.id,
  title: data.title,
  author: data.author,
  isbn: data.isbn,
  category: data.category || 'General',
  totalCopies: Number(data.totalCopies || 1),
  availableCopies: Number(data.availableCopies ?? data.totalCopies ?? 1),
  shelf: data.shelf || '',
  description: data.description || '',
  publishedYear: data.publishedYear || '',
  createdAt: data.createdAt || new Date().toISOString(),
  updatedAt: data.updatedAt || new Date().toISOString(),
});

module.exports = { createBookEntity };
