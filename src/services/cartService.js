const cartRepository = require("../repository/cartRepository");
const { findProductById } = require("../data/products");
const { calculateDiscountedTotal } = require("./discount");

class CartError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

function buildCartResponse(userId) {
  const items = cartRepository.getItems(userId);
  const enrichedItems = items.map((item) => {
    const product = findProductById(item.productId);
    return {
      itemId: item.itemId,
      productId: item.productId,
      name: product ? product.name : "Produto removido do catálogo",
      sectionId: product ? product.sectionId : null,
      sectionName: product ? product.sectionName : null,
      unitPrice: product ? product.price : 0,
      quantity: item.quantity,
      lineTotal: product ? Math.round(product.price * item.quantity * 100) / 100 : 0
    };
  });

  const totals = calculateDiscountedTotal(items);

  return { items: enrichedItems, totals };
}

function addItem(userId, { productId, quantity }) {
  const product = findProductById(productId);

  if (!product) {
    throw new CartError("Produto não encontrado no catálogo.");
  }

  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new CartError("A quantidade deve ser um número inteiro maior ou igual a 1.");
  }

  cartRepository.addItem(userId, { productId, quantity });
  return buildCartResponse(userId);
}

function updateItemQuantity(userId, itemId, quantity) {
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new CartError("A quantidade deve ser um número inteiro maior ou igual a 1.");
  }

  const updated = cartRepository.updateItemQuantity(userId, Number(itemId), quantity);

  if (!updated) {
    throw new CartError("Item não encontrado no carrinho.", 404);
  }

  return buildCartResponse(userId);
}

function removeItem(userId, itemId) {
  const removed = cartRepository.removeItem(userId, Number(itemId));

  if (!removed) {
    throw new CartError("Item não encontrado no carrinho.", 404);
  }

  return buildCartResponse(userId);
}

function clearCart(userId) {
  cartRepository.clear(userId);
  return buildCartResponse(userId);
}

module.exports = { buildCartResponse, addItem, updateItemQuantity, removeItem, clearCart, CartError };
