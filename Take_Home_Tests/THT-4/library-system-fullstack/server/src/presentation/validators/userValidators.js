const { body, param, query } = require('express-validator');

const createUserValidator = [
  body('name').isString().trim().isLength({ min: 2 }),
  body('email').isEmail().normalizeEmail(),
  body('password').isString().isLength({ min: 6 }),
  body('role').isIn(['student', 'librarian']),
  body('studentId').optional({ nullable: true, checkFalsy: true }).isString().trim(),
];

const updateUserValidator = [
  param('id').isMongoId(),
  body('name').optional().isString().trim().isLength({ min: 2 }),
  body('email').optional().isEmail().normalizeEmail(),
  body('role').optional().isIn(['student', 'librarian']),
  body('studentId').optional({ nullable: true, checkFalsy: true }).isString().trim(),
];

const idParamValidator = [param('id').isMongoId()];
const listUsersValidator = [
  query('search').optional().isString().trim(),
  query('role').optional().isIn(['All', 'student', 'librarian']),
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  query('sortBy').optional().isIn(['createdAt', 'name', 'email', 'role']),
  query('order').optional().isIn(['asc', 'desc']),
];

module.exports = { createUserValidator, updateUserValidator, idParamValidator, listUsersValidator };
