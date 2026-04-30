const { body, param, query } = require('express-validator');

const issueValidator = [
  body('bookId').isMongoId(),
  body('userId').isMongoId(),
];

const renewValidator = [param('id').isMongoId()];
const returnValidator = [param('id').isMongoId()];
const listTransactionsValidator = [
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  query('status').optional().isIn(['All', 'Issued', 'Renewed', 'Returned']),
  query('userId').optional().isMongoId(),
  query('bookId').optional().isMongoId(),
  query('sortBy').optional().isIn(['createdAt', 'issueDate', 'dueDate', 'status']),
  query('order').optional().isIn(['asc', 'desc']),
];

module.exports = { issueValidator, renewValidator, returnValidator, listTransactionsValidator };
