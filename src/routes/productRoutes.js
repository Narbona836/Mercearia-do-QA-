const { Router } = require("express");
const productController = require("../controllers/productController");

const router = Router();

router.get("/", productController.listAll);
router.get("/:id", productController.getById);

module.exports = router;
