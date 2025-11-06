const Database = require('better-sqlite3');
const path = require('path');

// ✅ Database file path (bundled in repo)
const dbFile = path.join(__dirname, '..', 'data.sqlite');

// ✅ Open database in read/write mode and create if missing
const db = new Database(dbFile, { fileMustExist: false });

// ⚠️ Do NOT create or modify tables here
// Just ensure you already have a valid 'users' table before deploying

module.exports = db;
