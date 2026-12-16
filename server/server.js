const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const db = require("./database/db");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

const PORT = 3000;

// API untuk mengambil semua data loket
app.get("/api/counters", (req, res) => {
  const counters = db.prepare(`SELECT * FROM counters`).all();

  res.json(counters);
});

app.post("/api/counters/:name/next", (req, res) => {
  const name = req.params.name;

  const counter = db.prepare(`SELECT * FROM counters WHERE name = ?`).get(name);

  if (!counter) {
    return res.status(404).json({
      message: "Loket tidak ditemukan",
    });
  }

  if (counter.lastNumber >= 100) {
    return res.status(400).json({
      message: "Nomor antrean sudah mencapai batas maksimal",
    });
  }

  db.prepare(`UPDATE counters SET lastNumber = lastNumber + 1 WHERE name = ?`).run(name);

  const updateCounter = db.prepare(`SELECT * FROM counters WHERE name = ?`).get(name);

  // Mengirim pembaruan nomor antrean ke semua client
  io.emit("counter-update", updateCounter);

  res.json({
    message: "Nomor antrean berhasil diperbarui",
    counter: updateCounter,
  });
});

app.post("/api/counters/reset", (req, res) => {
  // Mengatur semua nomor antrean menjadi 0
  db.prepare(`UPDATE counters SET lastNumber = 0`).run();

  // Mengambil data semua loket setelah di-reset
  const counters = db.prepare(`SELECT * FROM counters`).all();

  // Mengirim pembaruan ke semua client
  io.emit("counters-reset", counters);

  res.json({
    message: "Semua antrean berhasil di-reset",
    counters,
  });
});

// Route utama
app.get("/", (req, res) => {
  res.send("QueueFlow Backend is Running!");
});

// Menjalankan server
server.listen(PORT, () => {
  console.log(`QueueFlow server berjalan di http://localhost:${PORT}`);
});
