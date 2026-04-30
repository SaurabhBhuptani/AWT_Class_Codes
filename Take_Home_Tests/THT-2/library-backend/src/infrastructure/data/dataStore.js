const fs = require('fs/promises');
const path = require('path');
const seedData = require('./seedData');

const DB_PATH = path.join(__dirname, 'db.json');

async function ensureDb() {
  try {
    await fs.access(DB_PATH);
  } catch {
    const data = seedData();
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
  }
}

async function readDb() {
  await ensureDb();
  const raw = await fs.readFile(DB_PATH, 'utf8');
  return JSON.parse(raw);
}

async function writeDb(data) {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
  return data;
}

module.exports = { readDb, writeDb, ensureDb };
