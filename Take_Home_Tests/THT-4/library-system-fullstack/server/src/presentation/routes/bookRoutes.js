const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const { roleMiddleware } = require('../middleware/role');
const { validateRequest } = require('../middleware/validate');
const { createBookValidator, updateBookValidator, idParamValidator, listBooksValidator } = require('../validators/bookValidators');
const controller = require('../controllers/bookController');

const bookRoutes = express.Router();

bookRoutes.get('/', authMiddleware, listBooksValidator, validateRequest, controller.list);
bookRoutes.get('/:id', authMiddleware, idParamValidator, validateRequest, controller.getById);
bookRoutes.post('/', authMiddleware, roleMiddleware('librarian'), createBookValidator, validateRequest, controller.create);
bookRoutes.put('/:id', authMiddleware, roleMiddleware('librarian'), updateBookValidator, validateRequest, controller.update);
bookRoutes.delete('/:id', authMiddleware, roleMiddleware('librarian'), idParamValidator, validateRequest, controller.remove);

module.exports = { bookRoutes };
