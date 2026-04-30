const jwt = require('jsonwebtoken');

const accessSecret = () => process.env.JWT_ACCESS_SECRET || 'access-secret';
const refreshSecret = () => process.env.JWT_REFRESH_SECRET || 'refresh-secret';

function signAccessToken(user) {
  return jwt.sign(
    { sub: user.id, role: user.role, email: user.email, name: user.name },
    accessSecret(),
    { expiresIn: '15m' }
  );
}

function signRefreshToken(user) {
  return jwt.sign(
    { sub: user.id, role: user.role, email: user.email },
    refreshSecret(),
    { expiresIn: '7d' }
  );
}

function verifyAccessToken(token) {
  return jwt.verify(token, accessSecret());
}

function verifyRefreshToken(token) {
  return jwt.verify(token, refreshSecret());
}

module.exports = { signAccessToken, signRefreshToken, verifyAccessToken, verifyRefreshToken };
