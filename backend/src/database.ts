import sqlite3 from 'sqlite3';
import path from 'path';
import fs from 'fs';

const dbDir = path.resolve(__dirname, '../data');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir);
}

const dbPath = path.join(dbDir, 'tasks.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      type TEXT NOT NULL,
      time TEXT,
      targetDate TEXT,
      completedAt TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS task_completions (
      task_id TEXT NOT NULL,
      date TEXT NOT NULL,
      PRIMARY KEY (task_id, date)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS subscriptions (
      endpoint TEXT PRIMARY KEY,
      keys TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )
  `);

  // Insert default setting for notification offset if not exists
  db.run(`INSERT OR IGNORE INTO settings (key, value) VALUES ('notification_offset', '5')`);
});

export default db;
