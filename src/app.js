const path = require("path");
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");

function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  // API
  app.use("/api/auth", authRoutes);
  app.use("/api/products", productRoutes);
  app.use("/api/cart", cartRoutes);
  app.use("/api/orders", orderRoutes);

  app.get("/api/health", (req, res) => res.status(200).json({ status: "ok" }));

  // Front-end integrado (mesma origem -> sem problema de CORS no navegador)
  app.use(express.static(path.join(__dirname, "..", "public")));

  // 404 para rotas de API não encontradas
  app.use("/api", (req, res) => res.status(404).json({ error: "Rota não encontrada." }));

  return app;
}

module.exports = createApp;
