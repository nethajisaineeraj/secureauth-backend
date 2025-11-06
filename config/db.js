const Database = require('better-sqlite3');
const path = require('path');

// ✅ Database file path (bundled in repo)
const dbFile = path.join(__dirname, '..', 'data.sqlite');

// ✅ Open database in READONLY mode
// (throws an error if file doesn't exist — so create it locally before deploy)
const db = new Database(dbFile, { readonly: true });

// ⚠️ Do NOT create or modify tables here
// Just ensure you already have a valid 'users' table before deploying

module.exports = db;
