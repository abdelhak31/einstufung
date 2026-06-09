const Database = require('better-sqlite3');
const path = require('path');
const crypto = require('crypto');

const DB_PATH = path.join(__dirname, 'data', 'feedback.db');
const db = new Database(DB_PATH);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT,
    level TEXT,
    teaching_rating INTEGER NOT NULL,
    content_rating INTEGER NOT NULL,
    material_rating INTEGER NOT NULL,
    comment_q1 TEXT DEFAULT '',
    comment_q2 TEXT DEFAULT '',
    comment_q3 TEXT DEFAULT '',
    comment_q4 TEXT DEFAULT '',
    code TEXT UNIQUE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generateCode() {
  let code;
  do {
    const part = Array.from({ length: 6 }, () => CHARS[crypto.randomInt(0, CHARS.length)]).join('');
    code = `FDB-${part}`;
  } while (db.prepare('SELECT id FROM feedback WHERE code = ?').get(code));
  return code;
}

function insertFeedback(data) {
  const code = generateCode();
  const stmt = db.prepare(`
    INSERT INTO feedback (name, phone, level, teaching_rating, content_rating, material_rating,
      comment_q1, comment_q2, comment_q3, comment_q4, code)
    VALUES (@name, @phone, @level, @teaching_rating, @content_rating, @material_rating,
      @comment_q1, @comment_q2, @comment_q3, @comment_q4, @code)
  `);
  stmt.run({ ...data, code });
  return { id: code };
}

module.exports = { insertFeedback };
