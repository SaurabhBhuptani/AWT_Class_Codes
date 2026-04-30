const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("study.db");

db.serialize(() => {
    db.run(`
    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      subject TEXT NOT NULL,
      topic TEXT NOT NULL,
      hours INTEGER NOT NULL,
      status TEXT DEFAULT 'planned'
    )
  `);
});

module.exports = db;