const logger = require('../../infrastructure/logger/logger');
const issueBookUseCase = require('../../application/use-cases/transactions/issueBook');
const renewBookUseCase = require('../../application/use-cases/transactions/renewBook');
const returnBookUseCase = require('../../application/use-cases/transactions/returnBook');
const { getAllTransactions } = require('../../infrastructure/repositories/transactionRepository');

async function list(req, res, next) {
  try {
    const data = await getAllTransactions();
    logger.info('Transactions fetched', { count: data.length, actor: req.user?.id });
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
}

async function issue(req, res, next) {
  try {
    const tx = await issueBookUseCase(req.body);
    logger.info('Book issued', {
      transactionId: tx.id,
      userId: tx.userId,
      bookId: tx.bookId,
      dueDate: tx.dueDate,
      actor: req.user?.id
    });
    res.status(201).json({ success: true, message: 'Book issued', data: tx });
  } catch (error) {
    logger.warn(`Issue failed: ${error.message}`, { body: req.body });
    next(error);
  }
}

async function renew(req, res, next) {
  try {
    const tx = await renewBookUseCase(req.body);
    logger.info('Book renewed', {
      transactionId: tx.id,
      userId: tx.userId,
      bookId: tx.bookId,
      newDueDate: tx.dueDate,
      actor: req.user?.id
    });
    res.json({ success: true, message: 'Book renewed', data: tx });
  } catch (error) {
    logger.warn(`Renew failed: ${error.message}`, { body: req.body });
    next(error);
  }
}

async function returnBook(req, res, next) {
  try {
    const tx = await returnBookUseCase(req.body);
    logger.info('Book returned', {
      transactionId: tx.id,
      userId: tx.userId,
      bookId: tx.bookId,
      fine: tx.fine,
      actor: req.user?.id
    });
    res.json({ success: true, message: 'Book returned', data: tx });
  } catch (error) {
    logger.warn(`Return failed: ${error.message}`, { body: req.body });
    next(error);
  }
}

module.exports = { list, issue, renew, returnBook };
