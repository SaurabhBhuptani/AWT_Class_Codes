const logger = require('../../infrastructure/logger/logger');
const registerUser = require('../../application/use-cases/auth/registerUser');
const loginUser = require('../../application/use-cases/auth/loginUser');
const { getUserById } = require('../../infrastructure/repositories/userRepository');
const { toPublicUser } = require('../../domain/entities/User');

async function register(req, res, next) {
  try {
    const result = await registerUser(req.body);
    logger.info(`Auth register success for ${req.body.email}`, { email: req.body.email, role: req.body.role });
    res.status(201).json({
      success: true,
      message: 'Registered successfully',
      data: result
    });
  } catch (error) {
    logger.warn(`Auth register failed for ${req.body.email}: ${error.message}`);
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const result = await loginUser(req.body);
    logger.info(`Auth login success for ${req.body.email}`, { email: req.body.email, role: result.user.role });
    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result
    });
  } catch (error) {
    logger.warn(`Auth login failed for ${req.body.email}: ${error.message}`);
    next(error);
  }
}

async function me(req, res, next) {
  try {
    const user = await getUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({
      success: true,
      data: { user: toPublicUser(user) }
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { register, login, me };
