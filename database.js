const Database = require('better-sqlite3');
const path = require('path');
const crypto = require('crypto');

const DB_PATH = path.join(__dirname, 'data', 'results.db');
const db = new Database(DB_PATH);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS results (
    id TEXT PRIMARY KEY,
    code TEXT UNIQUE NOT NULL,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT DEFAULT '',
    prior_knowledge TEXT DEFAULT '',
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    percentage INTEGER NOT NULL,
    level_cefr TEXT NOT NULL,
    level_name TEXT NOT NULL,
    level_desc TEXT NOT NULL,
    speaking_grade TEXT DEFAULT '',
    speaking_notes TEXT DEFAULT '',
    final_level TEXT DEFAULT '',
    teacher_name TEXT DEFAULT '',
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generateCode() {
  let code;
  do {
    const part = Array.from({ length: 4 }, () => CHARS[crypto.randomInt(0, CHARS.length)]).join('');
    code = `CGC-${part}`;
  } while (db.prepare('SELECT id FROM results WHERE code = ?').get(code));
  return code;
}

function insertResult(data) {
  const id = crypto.randomUUID();
  const code = generateCode();
  const stmt = db.prepare(`
    INSERT INTO results (id, code, first_name, last_name, email, phone, prior_knowledge,
      score, total, percentage, level_cefr, level_name, level_desc)
    VALUES (@id, @code, @first_name, @last_name, @email, @phone, @prior_knowledge,
      @score, @total, @percentage, @level_cefr, @level_name, @level_desc)
  `);
  stmt.run({ id, code, ...data });
  return { id, code };
}

function getResultByCode(code) {
  return db.prepare('SELECT * FROM results WHERE code = ?').get(code) || null;
}

function updateResult(code, data) {
  const fields = [];
  const values = {};
  for (const [k, v] of Object.entries(data)) {
    if (['speaking_grade', 'speaking_notes', 'final_level', 'teacher_name', 'status'].includes(k)) {
      fields.push(`${k} = @${k}`);
      values[k] = v;
    }
  }
  if (fields.length === 0) return null;
  fields.push("updated_at = datetime('now')");
  values.code = code;
  const sql = `UPDATE results SET ${fields.join(', ')} WHERE code = @code`;
  db.prepare(sql).run(values);
  return getResultByCode(code);
}

function markEmailed(code) {
  db.prepare("UPDATE results SET status = 'emailed', updated_at = datetime('now') WHERE code = ?").run(code);
}

module.exports = { insertResult, getResultByCode, updateResult, markEmailed };
