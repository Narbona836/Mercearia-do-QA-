const orderService = require("../services/orderService");

function checkout(req, res) {
  try {
    const order = orderService.checkout(req.userId);
    return res.status(201).json({ message: "Compra finalizada.", order });
  } catch (err) {
    return res.status(err.statusCode || 400).json({ error: err.message });
  }
}

function requestReturn(req, res) {
  const { orderId, itemId, reason } = req.body || {};
  const returnRecord = orderService.requestReturn(req.userId, { orderId, itemId, reason });
  return res.status(201).json({ message: "Produtos devolvidos.", return: returnRecord });
}

function listOrders(req, res) {
  return res.status(200).json({ orders: orderService.listOrders(req.userId) });
}

module.exports = { checkout, requestReturn, listOrders };
