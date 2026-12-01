
const db = require("../db");

function updateProduct(id, updates) {
  const fields = [];
  const values = [];

  if (updates.sellPrice !== undefined) {
    fields.push("sell_price = ?");
    values.push(updates.sellPrice);
  }

  if (updates.minQuantity !== undefined) {
    fields.push("min_quantity = ?");
    values.push(updates.minQuantity);
  }

  if (fields.length === 0) {
    return null;
  }

  values.push(id);

  const sql = `
    UPDATE products
    SET ${fields.join(", ")}
    WHERE id = ?
    RETURNING
      id,
      name,
      unit,
      sell_price AS sellPrice,
      min_quantity AS minQuantity
  `;

  return db.prepare(sql).get(...values) || null;
}

module.exports = {
  updateProduct,
};
