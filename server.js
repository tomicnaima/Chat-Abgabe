/*
author: Naima Tomic
Date: 27.11.2025
Description: start REST API server
*/

const express = require("express");
const Database = require("better-sqlite3");
const app = express();
const port = 3000;

app.use(express.json());

// database setup
const db = new Database("messages.db");

// create table if not exists
db.prepare(`
  CREATE TABLE IF NOT EXISTS message (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    message TEXT
  )
`).run();

// if empty, insert some sample data
const rowCount = db.prepare("SELECT COUNT(*) as count FROM message").get().count;
if (rowCount === 0) {
  db.prepare("INSERT INTO message (name, message) VALUES (?, ?)").run("Admin", "Hallo Node.js!");
  db.prepare("INSERT INTO message (name, message) VALUES (?, ?)").run("Pablo", "Ola Node.js!");
  db.prepare("INSERT INTO message (name, message) VALUES (?, ?)").run("Paolo", "Ciao Node.js!");
}

// Endpoints

app.get("/", (req, res) => {
  res.json({ message: "Hello CHAT!" });
});

app.get("/api/messages", (req, res) => {
  const messages = db.prepare("SELECT * FROM message").all();
  res.json({ messages });
});

app.get("/api/messages/:id", (req, res) => {
  const msg = db.prepare("SELECT * FROM message WHERE id=?").get(req.params.id);
  res.json(msg);
});

app.post("/api/messages", (req, res) => {
  const { name, message } = req.body;
  db.prepare("INSERT INTO message (name, message) VALUES (?, ?)").run(name, message);
  res.json({ status: "created" });
});

app.put("/api/messages/:id", (req, res) => {
  const { name, message } = req.body;
  db.prepare("UPDATE message SET name=?, message=? WHERE id=?").run(name, message, req.params.id);
  res.json({ status: "updated" });
});

app.delete("/api/messages/:id", (req, res) => {
  db.prepare("DELETE FROM message WHERE id=?").run(req.params.id);
  res.json({ status: "deleted" });
});

// start the server!
app.listen(port, () => {
  console.log(`Server läuft auf Port ${port}`);
});
