
const db = require("../db");

function findUserByPhone(phone) {
  return db.prepare(`
    SELECT id, name, phone, password_hash, role
    FROM users
    WHERE phone = ?
  `).get(phone);
}

module.exports = {
  findUserByPhone,
};
