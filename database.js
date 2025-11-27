/*
author: Naima Tomic
Date: 27.11.2025
Description: start REST API servery
*/

module.exports = function (file) {
  const Database = require('better-sqlite3');

  // load DB
  this.db = new Database(file);

  // create table if not exists
  const table = `CREATE TABLE IF NOT EXISTS message (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      message TEXT
    )`;
  this.db.prepare(table).run();
  this.sampleData = function () {
    const insert = this.db.prepare('INSERT INTO message (name, message) VALUES (?, ?)');
    const messages = [
      ['Admin', 'Hallo Node.js!'],
      ['Pablo', 'Ola Node.js!'],
      ['Paolo', 'Ciao Node.js!']
    ];

    for (const msg of messages) {
      insert.run(msg[0], msg[1]);
    }
  };

  // all messages
  this.getMessages = function () {
    return this.db.prepare("SELECT * FROM message").all();
  };

  // single message
  this.getMessage = function (id) {
    return this.db.prepare("SELECT * FROM message WHERE id = ?").get(id);
  };

  // create message
  this.createMessage = function (name, message) {
    return this.db.prepare("INSERT INTO message (name, message) VALUES (?, ?)").run(name, message);
  };

  // update message
  this.updateMessage = function (id, name, message) {
    return this.db.prepare("UPDATE message SET name=?, message=? WHERE id=?")
      .run(name, message, id);
  };

  // delete message
  this.deleteMessage = function (id) {
    return this.db.prepare("DELETE FROM message WHERE id=?").run(id);
  };
}
