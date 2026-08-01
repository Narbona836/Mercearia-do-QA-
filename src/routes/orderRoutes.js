const { Router } = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const orderController = require("../controllers/orderController");

const router = Router();

router.use(authMiddleware);

router.post("/checkout", orderController.checkout);
router.post("/return", orderController.requestReturn);
router.get("/", orderController.listOrders);

module.exports = router;
