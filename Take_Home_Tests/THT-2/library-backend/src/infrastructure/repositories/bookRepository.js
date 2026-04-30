const { randomUUID } = require('crypto');
const { readDb, writeDb } = require('../data/dataStore');
const { createBookEntity } = require('../../domain/entities/Book');

async function getAllBooks() {
  const db = await readDb();
  return db.books;
}

async function getBookById(id) {
  const db = await readDb();
  return db.books.find((book) => book.id === id) || null;
}

async function createBook(data) {
  const db = await readDb();
  const now = new Date().toISOString();

  const book = createBookEntity({
    id: randomUUID(),
    title: data.title,
    author: data.author,
    isbn: data.isbn,
    category: data.category,
    totalCopies: Number(data.totalCopies),
    availableCopies: Number(data.totalCopies),
    shelf: data.shelf,
    description: data.description || '',
    publishedYear: data.publishedYear || '',
    createdAt: now,
    updatedAt: now
  });

  db.books.unshift(book);
  await writeDb(db);
  return book;
}

async function updateBook(id, updates) {
  const db = await readDb();
  const index = db.books.findIndex((book) => book.id === id);
  if (index === -1) return null;

  const existing = db.books[index];
  const nextTotalCopies = updates.totalCopies !== undefined ? Number(updates.totalCopies) : existing.totalCopies;
  const nextAvailableCopies = updates.availableCopies !== undefined
    ? Number(updates.availableCopies)
    : Math.min(existing.availableCopies, nextTotalCopies);

  const next = {
    ...existing,
    ...updates,
    title: updates.title !== undefined ? String(updates.title).trim() : existing.title,
    author: updates.author !== undefined ? String(updates.author).trim() : existing.author,
    isbn: updates.isbn !== undefined ? String(updates.isbn).trim() : existing.isbn,
    category: updates.category !== undefined ? String(updates.category).trim() : existing.category,
    shelf: updates.shelf !== undefined ? String(updates.shelf).trim() : existing.shelf,
    description: updates.description !== undefined ? String(updates.description).trim() : existing.description,
    publishedYear: updates.publishedYear !== undefined ? String(updates.publishedYear).trim() : existing.publishedYear,
    totalCopies: nextTotalCopies,
    availableCopies: Math.min(nextAvailableCopies, nextTotalCopies),
    updatedAt: new Date().toISOString()
  };

  db.books[index] = next;
  await writeDb(db);
  return next;
}

async function deleteBook(id) {
  const db = await readDb();
  const index = db.books.findIndex((book) => book.id === id);
  if (index === -1) return null;
  const [removed] = db.books.splice(index, 1);
  await writeDb(db);
  return removed;
}

async function searchBooks(query) {
  const db = await readDb();
  const q = String(query || '').toLowerCase().trim();
  if (!q) return db.books;
  return db.books.filter((book) =>
    [book.title, book.author, book.isbn, book.category, book.shelf, book.description]
      .some((field) => String(field || '').toLowerCase().includes(q))
  );
}

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  searchBooks
};
