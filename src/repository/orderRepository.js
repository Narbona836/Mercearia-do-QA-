const db = require("../db");

function save(order) {
  return db.saveOrder(order);
}

function listByUser(userId) {
  return db.getOrdersByUser(userId);
}

module.exports = { save, listByUser };
