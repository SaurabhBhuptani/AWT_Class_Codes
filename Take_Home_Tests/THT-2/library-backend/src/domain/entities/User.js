const createUserEntity = (data) => ({
  id: data.id,
  name: data.name,
  email: data.email,
  passwordHash: data.passwordHash,
  role: data.role || 'student',
  status: data.status || 'Active',
  borrowedBooks: Array.isArray(data.borrowedBooks) ? data.borrowedBooks : [],
  createdAt: data.createdAt || new Date().toISOString(),
  updatedAt: data.updatedAt || new Date().toISOString(),
});

const toPublicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  status: user.status,
  borrowedBooks: user.borrowedBooks || [],
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

module.exports = { createUserEntity, toPublicUser };
