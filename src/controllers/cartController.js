const { z } = require("zod");
const cartService = require("../services/cartService");

const addItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1).default(1)
});

const updateItemSchema = z.object({
  quantity: z.number().int().min(1, "A quantidade mínima é 1.")
});

function getCart(req, res) {
  return res.status(200).json(cartService.buildCartResponse(req.userId));
}

function addItem(req, res) {
  const parsed = addItemSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  try {
    const cart = cartService.addItem(req.userId, parsed.data);
    return res.status(201).json(cart);
  } catch (err) {
    return res.status(err.statusCode || 400).json({ error: err.message });
  }
}

function updateItem(req, res) {
  const parsed = updateItemSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  try {
    const cart = cartService.updateItemQuantity(req.userId, req.params.itemId, parsed.data.quantity);
    return res.status(200).json(cart);
  } catch (err) {
    return res.status(err.statusCode || 400).json({ error: err.message });
  }
}

function removeItem(req, res) {
  try {
    const cart = cartService.removeItem(req.userId, req.params.itemId);
    return res.status(200).json(cart);
  } catch (err) {
    return res.status(err.statusCode || 400).json({ error: err.message });
  }
}

function clearCart(req, res) {
  const cart = cartService.clearCart(req.userId);
  return res.status(200).json(cart);
}

module.exports = { getCart, addItem, updateItem, removeItem, clearCart };
