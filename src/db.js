import path from 'node:path';
import fs from 'node:fs';
import Database from 'better-sqlite3';

const databasePath = process.env.DATABASE_PATH || './data/calculator.sqlite';
const databaseDir = path.dirname(databasePath);

if (!fs.existsSync(databaseDir)) {
  fs.mkdirSync(databaseDir, { recursive: true });
}

export const db = new Database(databasePath);
db.pragma('foreign_keys = ON');

export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL UNIQUE,
      theme TEXT NOT NULL DEFAULT 'dark',
      decimal_places INTEGER NOT NULL DEFAULT 8,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS calculations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      expression TEXT NOT NULL,
      result TEXT NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('success', 'error')),
      error_message TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    );

    INSERT OR IGNORE INTO users (id, username) VALUES (1, 'guest');
    INSERT OR IGNORE INTO settings (user_id, theme, decimal_places) VALUES (1, 'dark', 8);
  `);
}

export function getCalculations() {
  return db.prepare(`
    SELECT id, expression, result, status, error_message, created_at
    FROM calculations
    ORDER BY id DESC
    LIMIT 30
  `).all();
}

export function createCalculation({ expression, result, status, errorMessage = null, userId = 1 }) {
  const statement = db.prepare(`
    INSERT INTO calculations (user_id, expression, result, status, error_message)
    VALUES (@userId, @expression, @result, @status, @errorMessage)
  `);

  const info = statement.run({ userId, expression, result, status, errorMessage });

  return db.prepare(`
    SELECT id, expression, result, status, error_message, created_at
    FROM calculations
    WHERE id = ?
  `).get(info.lastInsertRowid);
}

export function clearCalculations() {
  const info = db.prepare('DELETE FROM calculations WHERE user_id = 1').run();
  return info.changes;
}
