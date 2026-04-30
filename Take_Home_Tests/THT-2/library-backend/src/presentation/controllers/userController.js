const logger = require('../../infrastructure/logger/logger');
const createUserUseCase = require('../../application/use-cases/users/createUser');
const getUsersUseCase = require('../../application/use-cases/users/getUsers');
const getUserByIdUseCase = require('../../application/use-cases/users/getUserById');
const updateUserUseCase = require('../../application/use-cases/users/updateUser');
const deleteUserUseCase = require('../../application/use-cases/users/deleteUser');
const getProfileUseCase = require('../../application/use-cases/users/getProfile');

async function list(req, res, next) {
  try {
    const users = await getUsersUseCase();
    logger.info('Users fetched', { count: users.length, actor: req.user?.id });
    res.json({ success: true, count: users.length, data: users });
  } catch (error) {
    next(error);
  }
}

async function profile(req, res, next) {
  try {
    const result = await getProfileUseCase(req.user.id);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

async function getById(req, res, next) {
  try {
    const user = await getUserByIdUseCase(req.params.id);
    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const user = await createUserUseCase(req.body);
    logger.info(`User created: ${user.email}`, { actor: req.user?.id, userId: user.id });
    res.status(201).json({ success: true, message: 'User created', data: user });
  } catch (error) {
    logger.warn(`User create failed: ${error.message}`, { body: req.body });
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const user = await updateUserUseCase(req.params.id, req.body);
    logger.info(`User updated: ${user.email}`, { actor: req.user?.id, userId: user.id });
    res.json({ success: true, message: 'User updated', data: user });
  } catch (error) {
    logger.warn(`User update failed: ${error.message}`, { userId: req.params.id });
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    const removed = await deleteUserUseCase(req.params.id);
    logger.info(`User deleted: ${removed.email}`, { actor: req.user?.id, userId: req.params.id });
    res.json({ success: true, message: 'User deleted', data: removed });
  } catch (error) {
    logger.warn(`User delete failed: ${error.message}`, { userId: req.params.id });
    next(error);
  }
}

module.exports = { list, profile, getById, create, update, remove };
