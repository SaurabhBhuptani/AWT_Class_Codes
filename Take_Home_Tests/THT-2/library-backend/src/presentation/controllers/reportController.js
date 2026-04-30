const logger = require('../../infrastructure/logger/logger');
const overdueBooksUseCase = require('../../application/use-cases/reports/overdueBooks');
const popularBooksUseCase = require('../../application/use-cases/reports/popularBooks');
const userHistoryUseCase = require('../../application/use-cases/reports/userHistory');
const inventorySummaryUseCase = require('../../application/use-cases/reports/inventorySummary');

async function overdue(req, res, next) {
  try {
    const data = await overdueBooksUseCase();
    logger.info('Overdue report generated', { count: data.length, actor: req.user?.id });
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
}

async function popular(req, res, next) {
  try {
    const data = await popularBooksUseCase();
    logger.info('Popular books report generated', { count: data.length, actor: req.user?.id });
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
}

async function history(req, res, next) {
  try {
    const data = await userHistoryUseCase(req.params.userId);
    logger.info('User history report generated', { userId: req.params.userId, count: data.length, actor: req.user?.id });
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
}

async function inventory(req, res, next) {
  try {
    const data = await inventorySummaryUseCase();
    logger.info('Inventory summary generated', { actor: req.user?.id, data });
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

module.exports = { overdue, popular, history, inventory };
