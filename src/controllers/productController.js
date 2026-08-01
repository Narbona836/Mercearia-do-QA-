const { productSections, findProductById } = require("../data/products");

function listAll(req, res) {
  return res.status(200).json({ sections: productSections });
}

function getById(req, res) {
  const product = findProductById(req.params.id);

  if (!product) {
    return res.status(404).json({ error: "Produto não encontrado." });
  }

  return res.status(200).json({ product });
}

module.exports = { listAll, getById };
