const { validationResult } = require('express-validator');

function validateRequest(req, res, next) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: 'Validation failed',
      errors: result.array().map((err) => ({ field: err.path, message: err.msg }))
    });
  }
  next();
}

module.exports = validateRequest;
