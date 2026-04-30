const { useCases, logger } = require('../../infrastructure/container');

async function list(req, res, next) {
  try {
    const result = await useCases.books.list.execute({
      search: req.query.search || '',
      page: req.query.page || 1,
      limit: req.query.limit || 10,
      sortBy: req.query.sortBy || 'createdAt',
      order: req.query.order || 'desc',
    });
    logger.info(`Books listed count=${result.total}`);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

async function getById(req, res, next) {
  try {
    const book = await useCases.books.get.execute(req.params.id);
    res.json({ success: true, data: book });
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const book = await useCases.books.create.execute(req.body);
    res.status(201).json({ success: true, data: book, message: 'Book created' });
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const book = await useCases.books.update.execute(req.params.id, req.body);
    res.json({ success: true, data: book, message: 'Book updated' });
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    await useCases.books.remove.execute(req.params.id);
    res.json({ success: true, message: 'Book deleted' });
  } catch (error) {
    next(error);
  }
}

module.exports = { list, getById, create, update, remove };
