const express = require('express');
const { param } = require('express-validator');
const reportController = require('../controllers/reportController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const validateRequest = require('../middlewares/validateRequest');

const router = express.Router();

router.use(authMiddleware);
router.use(roleMiddleware('librarian'));

router.get('/overdue-books', reportController.overdue);
router.get('/popular-books', reportController.popular);
router.get('/inventory-summary', reportController.inventory);
router.get(
  '/user-history/:userId',
  [param('userId').isUUID().withMessage('Invalid user id')],
  validateRequest,
  reportController.history
);

module.exports = router;
