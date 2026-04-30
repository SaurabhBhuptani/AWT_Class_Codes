const { body } = require('express-validator');

const registerValidator = [
  body('name').isString().trim().isLength({ min: 2 }),
  body('email').isEmail().normalizeEmail(),
  body('password').isString().isLength({ min: 6 }),
  body('role').isIn(['student', 'librarian']),
  body('studentId').optional({ nullable: true, checkFalsy: true }).isString().trim(),
];

const loginValidator = [
  body('email').isEmail().normalizeEmail(),
  body('password').isString().isLength({ min: 1 }),
];

module.exports = { registerValidator, loginValidator };
