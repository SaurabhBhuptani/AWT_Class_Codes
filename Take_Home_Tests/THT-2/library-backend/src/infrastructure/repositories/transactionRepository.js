const { randomUUID } = require('crypto');
const { readDb, writeDb } = require('../data/dataStore');
const { createTransactionEntity } = require('../../domain/entities/Transaction');

async function getAllTransactions() {
  const db = await readDb();
  return db.transactions;
}

async function getTransactionById(id) {
  const db = await readDb();
  return db.transactions.find((tx) => tx.id === id) || null;
}

async function createTransaction(data) {
  const db = await readDb();
  const now = new Date().toISOString();

  const tx = createTransactionEntity({
    id: randomUUID(),
    ...data,
    createdAt: now,
    updatedAt: now
  });

  db.transactions.unshift(tx);
  await writeDb(db);
  return tx;
}

async function updateTransaction(id, updates) {
  const db = await readDb();
  const index = db.transactions.findIndex((tx) => tx.id === id);
  if (index === -1) return null;

  const existing = db.transactions[index];
  const next = {
    ...existing,
    ...updates,
    updatedAt: new Date().toISOString()
  };

  db.transactions[index] = next;
  await writeDb(db);
  return next;
}

module.exports = {
  getAllTransactions,
  getTransactionById,
  createTransaction,
  updateTransaction
};
