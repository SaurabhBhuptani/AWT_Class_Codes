const express = require('express');
const { body, param } = require('express-validator');
const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const validateRequest = require('../middlewares/validateRequest');

const router = express.Router();

router.use(authMiddleware);

router.get('/me', userController.profile);

router.get('/', roleMiddleware('librarian'), userController.list);

router.post(
  '/',
  roleMiddleware('librarian'),
  [
    body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name is required'),
    body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('role').isIn(['student', 'librarian']).withMessage('Role must be student or librarian'),
    body('status').optional().isIn(['Active', 'Suspended']).withMessage('Status must be Active or Suspended')
  ],
  validateRequest,
  userController.create
);

router.get('/:id', roleMiddleware('librarian'), [param('id').isUUID().withMessage('Invalid user id')], validateRequest, userController.getById);

router.put(
  '/:id',
  roleMiddleware('librarian'),
  [param('id').isUUID().withMessage('Invalid user id')],
  validateRequest,
  userController.update
);

router.delete(
  '/:id',
  roleMiddleware('librarian'),
  [param('id').isUUID().withMessage('Invalid user id')],
  validateRequest,
  userController.remove
);

module.exports = router;
