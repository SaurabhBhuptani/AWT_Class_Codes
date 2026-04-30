const express = require('express');
const { body } = require('express-validator');
const transactionController = require('../controllers/transactionController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const validateRequest = require('../middlewares/validateRequest');

const router = express.Router();

router.use(authMiddleware);
router.use(roleMiddleware('librarian'));

router.get('/', transactionController.list);

router.post(
  '/issue',
  [
    body('userId').isUUID().withMessage('Valid userId is required'),
    body('bookId').isUUID().withMessage('Valid bookId is required'),
    body('notes').optional().trim()
  ],
  validateRequest,
  transactionController.issue
);

router.post(
  '/renew',
  [
    body('transactionId').isUUID().withMessage('Valid transactionId is required')
  ],
  validateRequest,
  transactionController.renew
);

router.post(
  '/return',
  [
    body('transactionId').isUUID().withMessage('Valid transactionId is required'),
    body('returnDate').optional().isISO8601().withMessage('Return date must be a valid date')
  ],
  validateRequest,
  transactionController.returnBook
);

module.exports = router;
