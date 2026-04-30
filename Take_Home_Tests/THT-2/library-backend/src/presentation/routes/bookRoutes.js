const express = require('express');
const { body, param, query } = require('express-validator');
const bookController = require('../controllers/bookController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const validateRequest = require('../middlewares/validateRequest');

const router = express.Router();

router.use(authMiddleware);

router.get('/', bookController.list);
router.get(
  '/search',
  [query('q').optional().trim().isLength({ min: 1 }).withMessage('Query must not be empty')],
  validateRequest,
  bookController.search
);

router.get('/:id', [param('id').isUUID().withMessage('Invalid book id')], validateRequest, bookController.getById);

router.post(
  '/',
  roleMiddleware('librarian'),
  [
    body('title').trim().isLength({ min: 2, max: 200 }).withMessage('Title is required'),
    body('author').trim().isLength({ min: 2, max: 120 }).withMessage('Author is required'),
    body('isbn').trim().isLength({ min: 3, max: 30 }).withMessage('ISBN is required'),
    body('category').trim().notEmpty().withMessage('Category is required'),
    body('totalCopies').isInt({ min: 1 }).withMessage('Total copies must be 1 or more'),
    body('shelf').trim().notEmpty().withMessage('Shelf is required')
  ],
  validateRequest,
  bookController.create
);

router.put(
  '/:id',
  roleMiddleware('librarian'),
  [param('id').isUUID().withMessage('Invalid book id')],
  validateRequest,
  bookController.update
);

router.delete(
  '/:id',
  roleMiddleware('librarian'),
  [param('id').isUUID().withMessage('Invalid book id')],
  validateRequest,
  bookController.remove
);

module.exports = router;
