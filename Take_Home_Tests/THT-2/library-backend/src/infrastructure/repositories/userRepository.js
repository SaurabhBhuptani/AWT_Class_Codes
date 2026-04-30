const { randomUUID } = require('crypto');
const { readDb, writeDb } = require('../data/dataStore');
const { createUserEntity } = require('../../domain/entities/User');

async function getAllUsers() {
  const db = await readDb();
  return db.users;
}

async function getUserById(id) {
  const db = await readDb();
  return db.users.find((user) => user.id === id) || null;
}

async function getUserByEmail(email) {
  const db = await readDb();
  return db.users.find((user) => user.email.toLowerCase() === String(email).toLowerCase()) || null;
}

async function createUser(data) {
  const db = await readDb();
  const now = new Date().toISOString();

  const user = createUserEntity({
    id: randomUUID(),
    name: data.name,
    email: data.email,
    passwordHash: data.passwordHash,
    role: data.role || 'student',
    status: data.status || 'Active',
    borrowedBooks: data.borrowedBooks || [],
    createdAt: now,
    updatedAt: now
  });

  db.users.unshift(user);
  await writeDb(db);
  return user;
}

async function updateUser(id, updates) {
  const db = await readDb();
  const index = db.users.findIndex((user) => user.id === id);
  if (index === -1) return null;

  const existing = db.users[index];
  const next = {
    ...existing,
    ...updates,
    name: updates.name !== undefined ? String(updates.name).trim() : existing.name,
    email: updates.email !== undefined ? String(updates.email).trim().toLowerCase() : existing.email,
    updatedAt: new Date().toISOString()
  };

  db.users[index] = next;
  await writeDb(db);
  return next;
}

async function deleteUser(id) {
  const db = await readDb();
  const index = db.users.findIndex((user) => user.id === id);
  if (index === -1) return null;
  const [removed] = db.users.splice(index, 1);
  await writeDb(db);
  return removed;
}

module.exports = {
  getAllUsers,
  getUserById,
  getUserByEmail,
  createUser,
  updateUser,
  deleteUser
};
