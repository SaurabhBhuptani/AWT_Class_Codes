const { body, param, query } = require('express-validator');

const createBookValidator = [
  body('title').isString().trim().isLength({ min: 2 }),
  body('author').isString().trim().isLength({ min: 2 }),
  body('isbn').isString().trim().isLength({ min: 3 }),
  body('totalCopies').isInt({ min: 1 }).toInt(),
  body('availableCopies').optional().isInt({ min: 0 }).toInt(),
];

const updateBookValidator = [
  param('id').isMongoId(),
  body('title').optional().isString().trim().isLength({ min: 2 }),
  body('author').optional().isString().trim().isLength({ min: 2 }),
  body('isbn').optional().isString().trim().isLength({ min: 3 }),
  body('totalCopies').optional().isInt({ min: 1 }).toInt(),
  body('availableCopies').optional().isInt({ min: 0 }).toInt(),
];

const idParamValidator = [param('id').isMongoId()];
const listBooksValidator = [
  query('search').optional().isString().trim(),
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  query('sortBy').optional().isIn(['createdAt', 'title', 'author', 'isbn', 'availableCopies', 'totalCopies']),
  query('order').optional().isIn(['asc', 'desc']),
];

module.exports = { createBookValidator, updateBookValidator, idParamValidator, listBooksValidator };
