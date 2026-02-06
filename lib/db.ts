import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'freight.db');

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    initSchema();
  }
  return db;
}

function initSchema() {
  if (!db) return;
  
  db.exec(`
    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      name TEXT,
      api_key TEXT UNIQUE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    
    CREATE TABLE IF NOT EXISTS shipments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_id INTEGER NOT NULL,
      tracking_number TEXT NOT NULL,
      carrier TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      is_late BOOLEAN DEFAULT 0,
      refund_amount REAL DEFAULT 0,
      claim_status TEXT DEFAULT 'unclaimed',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (customer_id) REFERENCES customers(id)
    );
    
    INSERT OR IGNORE INTO customers (id, email, name, api_key) 
    VALUES (1, 'admin@local', 'Admin', 'dev_key_mvp_2024');
  `);
}

export default getDb;


