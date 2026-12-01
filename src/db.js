const { DatabaseSync } = require("node:sqlite");

const db = new DatabaseSync("marketstock.db");

module.exports = db;
