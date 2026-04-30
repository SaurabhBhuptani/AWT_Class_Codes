const { useCases, logger } = require('../../infrastructure/container');

async function overdue(req, res, next) {
  try {
    const result = await useCases.reports.overdue.execute({
      page: req.query.page || 1,
      limit: req.query.limit || 10,
    });
    logger.info(`Report overdue generated count=${result.total}`);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

async function popular(req, res, next) {
  try {
    const result = await useCases.reports.popular.execute({
      page: req.query.page || 1,
      limit: req.query.limit || 10,
    });
    logger.info(`Report popular generated count=${result.total}`);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

async function history(req, res, next) {
  try {
    const result = await useCases.reports.history.execute(req.params.userId, {
      page: req.query.page || 1,
      limit: req.query.limit || 10,
    });
    logger.info(`Report history generated for user=${req.params.userId}`);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

async function inventory(req, res, next) {
  try {
    const result = await useCases.reports.inventory.execute();
    logger.info('Report inventory generated');
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

module.exports = { overdue, popular, history, inventory };
