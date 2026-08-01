const db = require("../db");

function getItems(userId) {
  return db.getCart(userId);
}

function addItem(userId, { productId, quantity }) {
  const items = db.getCart(userId);
  const existing = items.find((item) => item.productId === productId);

  if (existing) {
    existing.quantity += quantity;
  } else {
    items.push({ itemId: db.nextItemIdGenerator(), productId, quantity });
  }

  db.setCart(userId, items);
  return items;
}

function updateItemQuantity(userId, itemId, quantity) {
  const items = db.getCart(userId);
  const item = items.find((i) => i.itemId === itemId);

  if (!item) {
    return null;
  }

  item.quantity = quantity;
  db.setCart(userId, items);
  return item;
}

function removeItem(userId, itemId) {
  const items = db.getCart(userId);
  const index = items.findIndex((i) => i.itemId === itemId);

  if (index === -1) {
    return false;
  }

  items.splice(index, 1);
  db.setCart(userId, items);
  return true;
}

function clear(userId) {
  db.setCart(userId, []);
}

module.exports = { getItems, addItem, updateItemQuantity, removeItem, clear };
