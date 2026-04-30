const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const { roleMiddleware } = require('../middleware/role');
const { validateRequest } = require('../middleware/validate');
const { pagedValidator, userHistoryValidator } = require('../validators/reportValidators');
const controller = require('../controllers/reportController');

const reportRoutes = express.Router();

reportRoutes.get('/overdue', authMiddleware, roleMiddleware('librarian'), pagedValidator, validateRequest, controller.overdue);
reportRoutes.get('/popular', authMiddleware, roleMiddleware('librarian'), pagedValidator, validateRequest, controller.popular);
reportRoutes.get('/history/:userId', authMiddleware, roleMiddleware('librarian'), userHistoryValidator, validateRequest, controller.history);
reportRoutes.get('/inventory', authMiddleware, roleMiddleware('librarian'), controller.inventory);

module.exports = { reportRoutes };
