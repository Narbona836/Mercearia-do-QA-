const CART_KEY = "merceariaQaCart";

const productSections = [
  {
    name: "Comida",
    description: "Itens básicos para o dia a dia",
    products: [
      { name: "Arroz", image: "rice", price: 26.90 },
      { name: "Feijão", image: "beans", price: 9.80 },
      { name: "Farinha", image: "flour", price: 7.49 },
      { name: "Macarrão", image: "pasta", price: 5.99 },
      { name: "Açúcar", image: "sugar", price: 4.75 },
      { name: "Café", image: "coffee beans", price: 18.60 },
      { name: "Óleo", image: "cooking oil", price: 8.35 },
      { name: "Sal", image: "salt", price: 3.20 }
    ]
  },
  {
    name: "Feirinha",
    description: "Verduras, legumes e hortaliças",
    products: [
      { name: "Couve", image: "kale", price: 4.30 },
      { name: "Alface", image: "lettuce", price: 3.99 },
      { name: "Batata", image: "potato", price: 6.20 },
      { name: "Tomate", image: "tomato", price: 7.45 },
      { name: "Cebola", image: "onion", price: 5.15 },
      { name: "Cenoura", image: "carrot", price: 4.85 },
      { name: "Banana", image: "banana", price: 6.90 },
      { name: "Maçã", image: "apple fruit", price: 9.25 }
    ]
  },
  {
    name: "Açougue",
    description: "Cortes selecionados para a semana",
    products: [
      { name: "Contra filé", image: "sirloin steak", price: 42.90 },
      { name: "Alcatra", image: "beef steak", price: 39.70 },
      { name: "Costela", image: "beef ribs", price: 31.50 },
      { name: "Frango", image: "chicken meat", price: 18.40 },
      { name: "Linguiça", image: "sausage", price: 16.80 },
      { name: "Patinho", image: "lean beef", price: 36.25 },
      { name: "Picanha", image: "picanha steak", price: 68.90 },
      { name: "Carne moída", image: "ground beef", price: 29.90 }
    ]
  },
  {
    name: "Limpeza",
    description: "Produtos para manter tudo em ordem",
    products: [
      { name: "Amaciante", image: "fabric softener", price: 14.50 },
      { name: "Sabão em pó", image: "laundry detergent powder", price: 17.90 },
      { name: "Detergente", image: "dish soap", price: 3.65 },
      { name: "Desinfetante", image: "disinfectant bottle", price: 8.90 },
      { name: "Água sanitária", image: "bleach bottle", price: 6.40 },
      { name: "Esponja", image: "cleaning sponge", price: 2.99 },
      { name: "Pano multiuso", image: "cleaning cloth", price: 5.75 },
      { name: "Limpador", image: "cleaning spray", price: 11.30 }
    ]
  }
];

function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(value);
}

function getProductPrice(productName) {
  const product = productSections
    .flatMap((section) => section.products)
    .find((item) => item.name === productName);

  return product ? product.price : 0;
}

function calculateDiscountedTotal(cart) {
  const sectionTotals = cart.reduce((totals, item) => {
    const section = item.section || "Sem seção";
    const price = Number(item.price) || getProductPrice(item.product);

    totals[section] = (totals[section] || 0) + price;
    return totals;
  }, {});

  return Object.values(sectionTotals).reduce((total, sectionTotal) => {
    const discountRate = Math.floor(sectionTotal / 100) * 0.05;

    return total + sectionTotal * (1 - discountRate);
  }, 0);
}

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const countElement = document.querySelector("#cartCount");

  if (countElement) {
    countElement.textContent = getCart().length;
  }
}

function showToast(message) {
  const oldToast = document.querySelector(".toast");

  if (oldToast) {
    oldToast.remove();
  }

  const toast = document.createElement("p");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.remove(), 1800);
}

function setupLogin() {
  const form = document.querySelector("#loginForm");

  if (!form) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value.trim();
    const error = document.querySelector("#loginError");
    const validEmail = email.includes("@gmail.com");
    const validPassword = /[A-Za-zÀ-ÿ]/.test(password) && /\d/.test(password);

    if (validEmail && validPassword) {
      error.textContent = "";
      window.location.href = "dashboard.html";
      return;
    }

    error.textContent = "Tente de novo";
  });
}

function setupDashboard() {
  const sectionsContainer = document.querySelector("#productSections");

  if (!sectionsContainer) {
    return;
  }

  sectionsContainer.innerHTML = productSections.map((section) => {
    const products = section.products.map((product) => `
      <article class="product-card">
        <div class="product-photo">
          <img src="https://loremflickr.com/480/320/${encodeURIComponent(product.image)}" alt="Foto de ${product.name}" loading="lazy">
        </div>
        <div>
          <h3>${product.name}</h3>
          <p>${section.description}</p>
        </div>
        <strong class="product-price">${formatCurrency(product.price)}</strong>
        <button class="primary-button add-cart" type="button" data-product="${product.name}" data-section="${section.name}" data-price="${product.price}">
          Colocar no carrinho
        </button>
      </article>
    `).join("");

    return `
      <section class="product-section" aria-label="${section.name}">
        <div class="section-heading">
          <h2>${section.name}</h2>
          <span>${section.products.length} produtos</span>
        </div>
        <div class="product-grid">${products}</div>
      </section>
    `;
  }).join("");

  sectionsContainer.addEventListener("click", (event) => {
    const button = event.target.closest(".add-cart");

    if (!button) {
      return;
    }

    const cart = getCart();
    cart.push({
      product: button.dataset.product,
      section: button.dataset.section,
      price: Number(button.dataset.price),
      addedAt: new Date().toISOString()
    });
    saveCart(cart);
    showToast(`${button.dataset.product} foi para o carrinho.`);
  });
}

function setupCart() {
  const cartItems = document.querySelector("#cartItems");

  if (!cartItems) {
    return;
  }

  const emptyMessage = document.querySelector("#emptyCartMessage");
  const finishButton = document.querySelector("#finishPurchase");
  const returnButton = document.querySelector("#returnProducts");
  const cartTotal = document.querySelector("#cartTotal");
  const cartDiscountTotal = document.querySelector("#cartDiscountTotal");

  function renderCart() {
    const cart = getCart();
    const total = cart.reduce((sum, item) => sum + (Number(item.price) || getProductPrice(item.product)), 0);
    const discountedTotal = calculateDiscountedTotal(cart);

    emptyMessage.style.display = cart.length ? "none" : "block";
    cartTotal.textContent = formatCurrency(total);
    cartDiscountTotal.textContent = formatCurrency(discountedTotal);
    cartItems.innerHTML = cart.map((item, index) => `
      <article class="cart-item">
        <div>
          <strong>${item.product}</strong>
          <span>${item.section}</span>
        </div>
        <span>${formatCurrency(Number(item.price) || getProductPrice(item.product))}</span>
      </article>
    `).join("");
  }

  finishButton.addEventListener("click", () => {
    if (!getCart().length) {
      showToast("O carrinho está vazio.");
      return;
    }

    saveCart([]);
    renderCart();
    showToast("Compra finalizada.");
  });

  returnButton.addEventListener("click", () => {
    saveCart([]);
    renderCart();
    showToast("Produtos devolvidos.");
  });

  renderCart();
}

setupLogin();
setupDashboard();
setupCart();
updateCartCount();
