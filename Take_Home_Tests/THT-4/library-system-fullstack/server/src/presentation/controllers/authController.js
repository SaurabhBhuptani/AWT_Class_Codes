const bcrypt = require('bcryptjs');
const { useCases, logger } = require('../../infrastructure/container');

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

function setRefreshCookie(res, token) {
  res.cookie('refreshToken', token, cookieOptions);
}

function clearRefreshCookie(res) {
  res.clearCookie('refreshToken', cookieOptions);
}

function respondAuth(res, payload, message = 'Success') {
  return res.status(200).json({
    success: true,
    message,
    data: {
      user: payload.user,
      accessToken: payload.accessToken,
    },
  });
}

async function register(req, res, next) {
  try {
    const payload = await useCases.auth.register.execute(req.body);
    setRefreshCookie(res, payload.refreshToken);
    logger.info(`HTTP auth register completed: ${payload.user.email}`);
    return respondAuth(res, payload, 'Registered successfully');
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const payload = await useCases.auth.login.execute(req.body);
    setRefreshCookie(res, payload.refreshToken);
    logger.info(`HTTP auth login completed: ${req.body.email}`);
    return respondAuth(res, payload, 'Logged in successfully');
  } catch (error) {
    next(error);
  }
}

async function refresh(req, res, next) {
  try {
    const payload = await useCases.auth.refresh.execute(req.cookies.refreshToken);
    setRefreshCookie(res, payload.refreshToken);
    return respondAuth(res, payload, 'Token refreshed');
  } catch (error) {
    next(error);
  }
}

async function logout(req, res, next) {
  try {
    await useCases.auth.logout.execute(req.cookies.refreshToken);
    clearRefreshCookie(res);
    return res.json({ success: true, message: 'Logged out successfully' });
  } catch (error) {
    next(error);
  }
}

async function me(req, res, next) {
  try {
    const user = await useCases.auth.me.execute(req.user.sub);
    return res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
}

module.exports = { register, login, refresh, logout, me };
