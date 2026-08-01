// Persistência em memória.
//
// O prompt original pedia SQLite via better-sqlite3 "ou em memória caso SQLite
// não esteja disponível". Como o ambiente de execução deste projeto não tem
// acesso de rede liberado para baixar/compilar o binário nativo do
// better-sqlite3, optou-se pelo fallback em memória, isolado neste único
// arquivo. Para trocar por SQLite de verdade em produção, basta reimplementar
// as funções abaixo usando better-sqlite3 mantendo a mesma assinatura —
// nenhuma outra camada do projeto (services/controllers/routes) precisa mudar.

const state = {
  users: [], // { id, nome, email, senhaHash }
  carts: new Map(), // userId -> [{ itemId, productId, quantity }]
  orders: [] // { id, userId, createdAt, status, items, subtotal, discount, total }
};

let nextUserId = 1;
let nextItemId = 1;
let nextOrderId = 1;

function createUser({ nome, email, senhaHash }) {
  const user = { id: nextUserId++, nome, email: email.toLowerCase(), senhaHash };
  state.users.push(user);
  state.carts.set(user.id, []);
  return user;
}

function findUserByEmail(email) {
  return state.users.find((u) => u.email === email.toLowerCase()) || null;
}

function findUserById(id) {
  return state.users.find((u) => u.id === id) || null;
}

function getCart(userId) {
  if (!state.carts.has(userId)) {
    state.carts.set(userId, []);
  }
  return state.carts.get(userId);
}

function setCart(userId, items) {
  state.carts.set(userId, items);
}

function nextItemIdGenerator() {
  return nextItemId++;
}

function saveOrder(order) {
  const saved = { id: nextOrderId++, ...order };
  state.orders.push(saved);
  return saved;
}

function getOrdersByUser(userId) {
  return state.orders.filter((order) => order.userId === userId);
}

// Utilitário exclusivo para os testes automatizados (reset de estado entre specs).
function _resetForTests() {
  state.users = [];
  state.carts = new Map();
  state.orders = [];
  nextUserId = 1;
  nextItemId = 1;
  nextOrderId = 1;
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  getCart,
  setCart,
  nextItemIdGenerator,
  saveOrder,
  getOrdersByUser,
  _resetForTests
};
