const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const { roleMiddleware } = require('../middleware/role');
const { validateRequest } = require('../middleware/validate');
const { createUserValidator, updateUserValidator, idParamValidator, listUsersValidator } = require('../validators/userValidators');
const controller = require('../controllers/userController');

const userRoutes = express.Router();

userRoutes.get('/', authMiddleware, roleMiddleware('librarian'), listUsersValidator, validateRequest, controller.list);
userRoutes.get('/:id', authMiddleware, roleMiddleware('librarian'), idParamValidator, validateRequest, controller.getById);
userRoutes.post('/', authMiddleware, roleMiddleware('librarian'), createUserValidator, validateRequest, controller.create);
userRoutes.put('/:id', authMiddleware, roleMiddleware('librarian'), updateUserValidator, validateRequest, controller.update);
userRoutes.delete('/:id', authMiddleware, roleMiddleware('librarian'), idParamValidator, validateRequest, controller.remove);

module.exports = { userRoutes };
