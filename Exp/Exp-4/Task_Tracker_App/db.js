const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("tasks.db", (err) => {
    if (err) console.error("DB Connection Error:", err);
    else console.log("Connected to SQLite DB");
});

db.serialize(() => {
    db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      status TEXT DEFAULT 'pending'
    )
  `);
});

module.exports = db;