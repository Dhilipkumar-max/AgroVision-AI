import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, '../agrovision.sqlite');

const sqliteDb = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('SQLite Connection Error:', err.message);
  } else {
    console.log('SQLite Connected.');
    
    // Create tables if they don't exist
    sqliteDb.run(`
      CREATE TABLE IF NOT EXISTS chat_messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        farm_id TEXT NOT NULL,
        sender TEXT NOT NULL,
        message TEXT NOT NULL,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `, (err) => {
      if (err) {
        console.error('Error creating chat_messages table:', err.message);
      } else {
        console.log('chat_messages table ready.');
      }
    });
  }
});

export default sqliteDb;
