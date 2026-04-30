const logger = require('../../infrastructure/logger/logger');
const createBookUseCase = require('../../application/use-cases/books/createBook');
const getBooksUseCase = require('../../application/use-cases/books/getBooks');
const searchBooksUseCase = require('../../application/use-cases/books/searchBooks');
const updateBookUseCase = require('../../application/use-cases/books/updateBook');
const deleteBookUseCase = require('../../application/use-cases/books/deleteBook');
const { getBookById } = require('../../infrastructure/repositories/bookRepository');

async function list(req, res, next) {
  try {
    const books = await getBooksUseCase();
    logger.info('Books fetched', { count: books.length });
    res.json({ success: true, count: books.length, data: books });
  } catch (error) {
    next(error);
  }
}

async function search(req, res, next) {
  try {
    const books = await searchBooksUseCase(req.query.q);
    logger.info('Books searched', { query: req.query.q, count: books.length });
    res.json({ success: true, count: books.length, data: books });
  } catch (error) {
    next(error);
  }
}

async function getById(req, res, next) {
  try {
    const book = await getBookById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    res.json({ success: true, data: book });
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const book = await createBookUseCase(req.body);
    logger.info(`Book created: ${book.title}`, { bookId: book.id, title: book.title, userId: req.user?.id });
    res.status(201).json({ success: true, message: 'Book created', data: book });
  } catch (error) {
    logger.warn(`Book create failed: ${error.message}`, { body: req.body });
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const book = await updateBookUseCase(req.params.id, req.body);
    logger.info(`Book updated: ${book.title}`, { bookId: book.id, userId: req.user?.id });
    res.json({ success: true, message: 'Book updated', data: book });
  } catch (error) {
    logger.warn(`Book update failed: ${error.message}`, { bookId: req.params.id });
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    const removed = await deleteBookUseCase(req.params.id);
    logger.info(`Book deleted: ${removed.title}`, { bookId: req.params.id, userId: req.user?.id });
    res.json({ success: true, message: 'Book deleted', data: removed });
  } catch (error) {
    logger.warn(`Book delete failed: ${error.message}`, { bookId: req.params.id });
    next(error);
  }
}

module.exports = { list, search, getById, create, update, remove };
