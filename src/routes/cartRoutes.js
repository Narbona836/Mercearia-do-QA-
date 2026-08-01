const { Router } = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const cartController = require("../controllers/cartController");

const router = Router();

router.use(authMiddleware);

router.get("/", cartController.getCart);
router.post("/items", cartController.addItem);
router.patch("/items/:itemId", cartController.updateItem);
router.delete("/items/:itemId", cartController.removeItem);
router.delete("/", cartController.clearCart);

module.exports = router;
