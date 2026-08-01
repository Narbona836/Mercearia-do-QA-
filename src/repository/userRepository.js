const db = require("../db");

function create({ nome, email, senhaHash }) {
  return db.createUser({ nome, email, senhaHash });
}

function findByEmail(email) {
  return db.findUserByEmail(email);
}

function findById(id) {
  return db.findUserById(id);
}

module.exports = { create, findByEmail, findById };
