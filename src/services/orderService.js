const cartRepository = require("../repository/cartRepository");
const orderRepository = require("../repository/orderRepository");
const { calculateDiscountedTotal } = require("./discount");
const { CartError } = require("./cartService");

function checkout(userId) {
  const items = cartRepository.getItems(userId);

  if (!items.length) {
    throw new CartError("O carrinho está vazio.");
  }

  const totals = calculateDiscountedTotal(items);

  const order = orderRepository.save({
    userId,
    status: "concluido",
    createdAt: new Date().toISOString(),
    items,
    subtotal: totals.subtotal,
    discountAmount: totals.discountAmount,
    total: totals.total,
    returns: []
  });

  cartRepository.clear(userId);
  return order;
}

// Diferente do front original (que apenas zerava o carrinho), aqui a
// devolução gera um registro estruturado, opcionalmente vinculado a um
// pedido específico e a um motivo.
function requestReturn(userId, { orderId, itemId, reason } = {}) {
  cartRepository.clear(userId);

  const returnRecord = {
    userId,
    orderId: orderId || null,
    itemId: itemId || null,
    reason: reason || "Não informado",
    requestedAt: new Date().toISOString(),
    status: "devolucao_registrada"
  };

  if (orderId) {
    const orders = orderRepository.listByUser(userId);
    const order = orders.find((o) => o.id === Number(orderId));

    if (order) {
      order.returns.push(returnRecord);
    }
  }

  return returnRecord;
}

function listOrders(userId) {
  return orderRepository.listByUser(userId);
}

module.exports = { checkout, requestReturn, listOrders };
