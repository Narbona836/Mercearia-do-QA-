// Catálogo replicado fielmente do script.js original do front-end,
// agora com um "id" estável por produto (necessário para o back-end
// nunca confiar em preço/nome enviados pelo cliente).

const productSections = [
  {
    id: "comida",
    name: "Comida",
    description: "Itens básicos para o dia a dia",
    products: [
      { id: "comida-arroz", name: "Arroz", image: "rice", price: 26.90 },
      { id: "comida-feijao", name: "Feijão", image: "beans", price: 9.80 },
      { id: "comida-farinha", name: "Farinha", image: "flour", price: 7.49 },
      { id: "comida-macarrao", name: "Macarrão", image: "pasta", price: 5.99 },
      { id: "comida-acucar", name: "Açúcar", image: "sugar", price: 4.75 },
      { id: "comida-cafe", name: "Café", image: "coffee beans", price: 18.60 },
      { id: "comida-oleo", name: "Óleo", image: "cooking oil", price: 8.35 },
      { id: "comida-sal", name: "Sal", image: "salt", price: 3.20 }
    ]
  },
  {
    id: "feirinha",
    name: "Feirinha",
    description: "Verduras, legumes e hortaliças",
    products: [
      { id: "feirinha-couve", name: "Couve", image: "kale", price: 4.30 },
      { id: "feirinha-alface", name: "Alface", image: "lettuce", price: 3.99 },
      { id: "feirinha-batata", name: "Batata", image: "potato", price: 6.20 },
      { id: "feirinha-tomate", name: "Tomate", image: "tomato", price: 7.45 },
      { id: "feirinha-cebola", name: "Cebola", image: "onion", price: 5.15 },
      { id: "feirinha-cenoura", name: "Cenoura", image: "carrot", price: 4.85 },
      { id: "feirinha-banana", name: "Banana", image: "banana", price: 6.90 },
      { id: "feirinha-maca", name: "Maçã", image: "apple fruit", price: 9.25 }
    ]
  },
  {
    id: "acougue",
    name: "Açougue",
    description: "Cortes selecionados para a semana",
    products: [
      { id: "acougue-contra-file", name: "Contra filé", image: "sirloin steak", price: 42.90 },
      { id: "acougue-alcatra", name: "Alcatra", image: "beef steak", price: 39.70 },
      { id: "acougue-costela", name: "Costela", image: "beef ribs", price: 31.50 },
      { id: "acougue-frango", name: "Frango", image: "chicken meat", price: 18.40 },
      { id: "acougue-linguica", name: "Linguiça", image: "sausage", price: 16.80 },
      { id: "acougue-patinho", name: "Patinho", image: "lean beef", price: 36.25 },
      { id: "acougue-picanha", name: "Picanha", image: "picanha steak", price: 68.90 },
      { id: "acougue-carne-moida", name: "Carne moída", image: "ground beef", price: 29.90 }
    ]
  },
  {
    id: "limpeza",
    name: "Limpeza",
    description: "Produtos para manter tudo em ordem",
    products: [
      { id: "limpeza-amaciante", name: "Amaciante", image: "fabric softener", price: 14.50 },
      { id: "limpeza-sabao-po", name: "Sabão em pó", image: "laundry detergent powder", price: 17.90 },
      { id: "limpeza-detergente", name: "Detergente", image: "dish soap", price: 3.65 },
      { id: "limpeza-desinfetante", name: "Desinfetante", image: "disinfectant bottle", price: 8.90 },
      { id: "limpeza-agua-sanitaria", name: "Água sanitária", image: "bleach bottle", price: 6.40 },
      { id: "limpeza-esponja", name: "Esponja", image: "cleaning sponge", price: 2.99 },
      { id: "limpeza-pano-multiuso", name: "Pano multiuso", image: "cleaning cloth", price: 5.75 },
      { id: "limpeza-limpador", name: "Limpador", image: "cleaning spray", price: 11.30 }
    ]
  }
];

function getAllProducts() {
  return productSections.flatMap((section) =>
    section.products.map((product) => ({
      ...product,
      sectionId: section.id,
      sectionName: section.name
    }))
  );
}

function findProductById(productId) {
  return getAllProducts().find((product) => product.id === productId) || null;
}

module.exports = { productSections, getAllProducts, findProductById };
