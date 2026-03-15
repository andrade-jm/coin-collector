import Database from '@tauri-apps/plugin-sql';

let db: Database | null = null;

export async function getDb(): Promise<Database> {
  if (db) return db;

  db = await Database.load('sqlite:coins.db');

  await db.execute(`
    CREATE TABLE IF NOT EXISTS coin_types (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      country      TEXT NOT NULL,
      denomination TEXT NOT NULL,
      composition  TEXT,
      face_value   REAL,
      UNIQUE(country, denomination)
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS circulation_coins (
      id             INTEGER PRIMARY KEY AUTOINCREMENT,
      coin_type_id   INTEGER NOT NULL REFERENCES coin_types(id),
      year           INTEGER NOT NULL,
      mint           TEXT,
      variant        TEXT,
      price          REAL,
      mintage        INTEGER,
      observations   TEXT,
      qty_no_album   INTEGER DEFAULT 0,
      qty_in_album   INTEGER DEFAULT 0,
      qty_high_grade INTEGER DEFAULT 0,
      qty_purchased  INTEGER DEFAULT 0,
      qty_errors     INTEGER DEFAULT 0
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS commemorative_coins (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      country      TEXT NOT NULL,
      year         INTEGER,
      denomination TEXT,
      grade        TEXT,
      subject      TEXT,
      metal        TEXT,
      mintage      INTEGER,
      price        REAL,
      qty_owned    INTEGER DEFAULT 0,
      notes        TEXT
    )
  `);

  return db;
}