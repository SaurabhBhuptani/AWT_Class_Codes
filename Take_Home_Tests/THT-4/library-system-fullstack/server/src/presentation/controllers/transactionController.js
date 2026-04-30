const { useCases, logger } = require('../../infrastructure/container');

async function list(req, res, next) {
  try {
    const result = await useCases.transactions.list.execute({
      page: req.query.page || 1,
      limit: req.query.limit || 10,
      status: req.query.status || 'All',
      userId: req.query.userId || '',
      bookId: req.query.bookId || '',
      sortBy: req.query.sortBy || 'createdAt',
      order: req.query.order || 'desc',
    });
    logger.info(`Transactions listed count=${result.total}`);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

async function me(req, res, next) {
  try {
    const result = await useCases.transactions.list.execute({
      page: req.query.page || 1,
      limit: req.query.limit || 10,
      status: req.query.status || 'All',
      userId: req.user.sub,
      sortBy: req.query.sortBy || 'createdAt',
      order: req.query.order || 'desc',
    });
    const user = await useCases.auth.me.execute(req.user.sub);
    res.json({ success: true, data: { ...result, user } });
  } catch (error) {
    next(error);
  }
}

async function issue(req, res, next) {
  try {
    const tx = await useCases.transactions.issue.execute(req.body);
    res.status(201).json({ success: true, data: tx, message: 'Book issued' });
  } catch (error) {
    next(error);
  }
}

async function renew(req, res, next) {
  try {
    const tx = await useCases.transactions.renew.execute(req.params.id);
    res.json({ success: true, data: tx, message: 'Book renewed' });
  } catch (error) {
    next(error);
  }
}

async function returnBook(req, res, next) {
  try {
    const tx = await useCases.transactions.return.execute(req.params.id);
    res.json({ success: true, data: tx, message: 'Book returned' });
  } catch (error) {
    next(error);
  }
}

module.exports = { list, me, issue, renew, returnBook };
