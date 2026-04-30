const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const { roleMiddleware } = require('../middleware/role');
const { validateRequest } = require('../middleware/validate');
const { issueValidator, renewValidator, returnValidator, listTransactionsValidator } = require('../validators/transactionValidators');
const controller = require('../controllers/transactionController');

const transactionRoutes = express.Router();

transactionRoutes.get('/', authMiddleware, roleMiddleware('librarian'), listTransactionsValidator, validateRequest, controller.list);
transactionRoutes.get('/me', authMiddleware, controller.me);
transactionRoutes.post('/issue', authMiddleware, roleMiddleware('librarian'), issueValidator, validateRequest, controller.issue);
transactionRoutes.patch('/:id/renew', authMiddleware, roleMiddleware('librarian'), renewValidator, validateRequest, controller.renew);
transactionRoutes.patch('/:id/return', authMiddleware, roleMiddleware('librarian'), returnValidator, validateRequest, controller.returnBook);

module.exports = { transactionRoutes };
