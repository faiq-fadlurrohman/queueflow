const Database = require("better-sqlite3");
const path = require("path");

// Menentukan Lokasi file database
const dbPath = path.join(__dirname, "queueflow.db");

// Membuat koneksi database
const db = new Database(dbPath);

// Membuat table counters jika belum tersedia
db.exec(`
    CREATE TABLE IF NOT EXISTS counters (
        name TEXT PRIMARY KEY,
        lastNumber INTEGER NOT NULL DEFAULT 0
    )
`);

// Data awal Loket
const intialCounters = [
  { name: "A", lastNumber: 7 },
  { name: "B", lastNumber: 15 },
  { name: "C", lastNumber: 23 },
  { name: "D", lastNumber: 4 },
];

// Memasukkan data awal jika Loket belum tersedia
const insertCounter = db.prepare(`
    INSERT OR IGNORE INTO counters (name, lastNumber)
    VALUES (@name, @lastNumber)
`);

const insertMany = db.transaction((counters) => {
  for (const counter of counters) {
    insertCounter.run(counter);
  }
});

insertMany(intialCounters);

module.exports = db;
