const { useCases } = require('../../infrastructure/container');

async function list(req, res, next) {
  try {
    const result = await useCases.users.list.execute({
      search: req.query.search || '',
      role: req.query.role || 'All',
      page: req.query.page || 1,
      limit: req.query.limit || 10,
      sortBy: req.query.sortBy || 'createdAt',
      order: req.query.order || 'desc',
    });
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

async function getById(req, res, next) {
  try {
    const user = await useCases.users.get.execute(req.params.id);
    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const created = await useCases.auth.register.execute(req.body);
    res.status(201).json({ success: true, data: created.user, message: 'User created' });
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const user = await useCases.users.update.execute(req.params.id, req.body);
    res.json({ success: true, data: user, message: 'User updated' });
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    await useCases.users.remove.execute(req.params.id);
    res.json({ success: true, message: 'User deleted' });
  } catch (error) {
    next(error);
  }
}

module.exports = { list, getById, create, update, remove };
