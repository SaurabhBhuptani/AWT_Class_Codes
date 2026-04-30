const { param, query } = require('express-validator');

const pagedValidator = [
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
];

const userHistoryValidator = [param('userId').isMongoId(), ...pagedValidator];

module.exports = { pagedValidator, userHistoryValidator };
