const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');
const dir = path.join(__dirname, '..', 'database');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
const db = new Database(path.join(dir, 'spu_workflow.db'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
CREATE TABLE IF NOT EXISTS students (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 full_name TEXT NOT NULL,
 email TEXT NOT NULL UNIQUE COLLATE NOCASE,
 registration_number TEXT NOT NULL UNIQUE COLLATE NOCASE,
 password TEXT NOT NULL,
 programme TEXT,
 department TEXT,
 created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS staff (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 full_name TEXT NOT NULL,
 email TEXT NOT NULL UNIQUE COLLATE NOCASE,
 role TEXT NOT NULL CHECK(role IN ('admin','hod','dean','registrar')),
 department TEXT,
 password TEXT NOT NULL,
 created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS academic_requests (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 request_code TEXT NOT NULL UNIQUE,
 student_id INTEGER NOT NULL REFERENCES students(id),
 student_name TEXT NOT NULL,
 registration_number TEXT NOT NULL,
 student_email TEXT NOT NULL,
 department TEXT,
 programme TEXT,
 request_type TEXT NOT NULL,
 description TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'Pending Admin Review',
 current_stage TEXT NOT NULL DEFAULT 'admin',
 priority TEXT DEFAULT 'Medium',
 admin_decision TEXT,
 hod_decision TEXT,
 dean_decision TEXT,
 registrar_decision TEXT,
 created_at TEXT DEFAULT CURRENT_TIMESTAMP,
 updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS notifications (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 recipient_role TEXT,
 recipient_id INTEGER,
 student_id INTEGER,
 request_id INTEGER REFERENCES academic_requests(id),
 message TEXT NOT NULL,
 is_read INTEGER DEFAULT 0,
 created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_requests_student ON academic_requests(student_id);
CREATE INDEX IF NOT EXISTS idx_requests_stage ON academic_requests(current_stage, status);
`);
module.exports = db;
