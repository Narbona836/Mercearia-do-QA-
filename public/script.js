// Front-end da Mercearia do QA integrado ao back-end real (Node.js/Express).
// Antes: tudo era hardcoded em memória e persistido em localStorage.
// Agora: login, produtos, carrinho e pedidos vêm da API em /api/*.
// O token JWT continua guardado no navegador (localStorage), mas apenas
// como credencial — os dados (produtos, carrinho, pedidos) vivem no servidor.

const TOKEN_KEY = "merceariaQaToken";
const API_BASE = "/api";

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

async function apiRequest(path, { method = "GET", body, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" };

  if (auth) {
    const token = getToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.error || "Erro inesperado ao falar com o servidor.");
    error.status = response.status;
    throw error;
  }

  return data;
}

function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(value);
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

// Garante que dashboard.html e carrinho.html só são acessados com sessão válida.
// Corrige a falha do front original, em que bastava digitar a URL para entrar.
function requireAuthOrRedirect() {
  if (!getToken()) {
    window.location.href = "index.html";
    return false;
  }
  return true;
}

async function updateCartCount() {
  const countElement = document.querySelector("#cartCount");

  if (!countElement || !getToken()) {
    return;
  }

  try {
    const cart = await apiRequest("/cart");
    countElement.textContent = cart.items.length;
  } catch (err) {
    // Token expirado/inválido: limpa e força novo login silenciosamente.
    if (err.status === 401) {
      clearToken();
    }
  }
}

function setupLogout() {
  document.querySelectorAll('a[href="index.html"]').forEach((link) => {
    link.addEventListener("click", () => clearToken());
  });
}

// --- Página de Login (index.html) ---
function setupLogin() {
  const form = document.querySelector("#loginForm");

  if (!form) {
    return;
  }

  // Se o usuário já está logado, não faz sentido ficar na tela de login.
  if (getToken()) {
    window.location.href = "dashboard.html";
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.querySelector("#email").value.trim();
    const senha = document.querySelector("#password").value.trim();
    const error = document.querySelector("#loginError");
    const submitButton = form.querySelector('button[type="submit"]');

    error.textContent = "";
    submitButton.disabled = true;

    try {
      const { token } = await loginOuCadastrar(email, senha);
      setToken(token);
      window.location.href = "dashboard.html";
    } catch (err) {
      error.textContent = err.message || "Tente de novo";
    } finally {
      submitButton.disabled = false;
    }
  });
}

// O front original não tinha tela de cadastro: qualquer e-mail @gmail.com
// com senha alfanumérica válida "logava" na hora. Para preservar essa
// experiência agora que existe um back-end real com contas de verdade,
// tentamos login e, se a conta ainda não existir, cadastramos
// automaticamente com os mesmos dados antes de logar.
async function loginOuCadastrar(email, senha) {
  try {
    return await apiRequest("/auth/login", { method: "POST", auth: false, body: { email, senha } });
  } catch (err) {
    if (err.status === 401) {
      await apiRequest("/auth/register", {
        method: "POST",
        auth: false,
        body: { nome: email.split("@")[0], email, senha }
      });
      return apiRequest("/auth/login", { method: "POST", auth: false, body: { email, senha } });
    }
    throw err;
  }
}

// --- Página de Dashboard ---
function setupDashboard() {
  const sectionsContainer = document.querySelector("#productSections");

  if (!sectionsContainer) {
    return;
  }

  if (!requireAuthOrRedirect()) {
    return;
  }

  loadProducts(sectionsContainer);

  sectionsContainer.addEventListener("click", async (event) => {
    const button = event.target.closest(".add-cart");

    if (!button) {
      return;
    }

    button.disabled = true;

    try {
      await apiRequest("/cart/items", {
        method: "POST",
        body: { productId: button.dataset.productId, quantity: 1 }
      });
      showToast(`${button.dataset.productName} foi para o carrinho.`);
      updateCartCount();
    } catch (err) {
      showToast(err.message || "Não foi possível adicionar o produto.");
    } finally {
      button.disabled = false;
    }
  });
}

async function loadProducts(sectionsContainer) {
  try {
    const { sections } = await apiRequest("/products", { auth: false });

    sectionsContainer.innerHTML = sections.map((section) => {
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
          <button class="primary-button add-cart" type="button" data-product-id="${product.id}" data-product-name="${product.name}">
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
  } catch (err) {
    sectionsContainer.innerHTML = `<p class="error-message">Não foi possível carregar os produtos. ${err.message || ""}</p>`;
  }
}

// --- Página de Carrinho ---
function setupCart() {
  const cartItems = document.querySelector("#cartItems");

  if (!cartItems) {
    return;
  }

  if (!requireAuthOrRedirect()) {
    return;
  }

  const emptyMessage = document.querySelector("#emptyCartMessage");
  const finishButton = document.querySelector("#finishPurchase");
  const returnButton = document.querySelector("#returnProducts");
  const cartTotal = document.querySelector("#cartTotal");
  const cartDiscountTotal = document.querySelector("#cartDiscountTotal");

  async function renderCart() {
    try {
      const cart = await apiRequest("/cart");

      emptyMessage.style.display = cart.items.length ? "none" : "block";
      cartTotal.textContent = formatCurrency(cart.totals.subtotal);
      cartDiscountTotal.textContent = formatCurrency(cart.totals.total);

      cartItems.innerHTML = cart.items.map((item) => `
        <article class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <span>${item.sectionName || ""}${item.quantity > 1 ? ` · qtd: ${item.quantity}` : ""}</span>
          </div>
          <span>
            ${formatCurrency(item.lineTotal)}
            <button class="link-button remove-item" type="button" data-item-id="${item.itemId}" aria-label="Remover ${item.name}">✕</button>
          </span>
        </article>
      `).join("");
    } catch (err) {
      if (err.status === 401) {
        clearToken();
        window.location.href = "index.html";
      }
    }
  }

  cartItems.addEventListener("click", async (event) => {
    const removeButton = event.target.closest(".remove-item");

    if (!removeButton) {
      return;
    }

    try {
      await apiRequest(`/cart/items/${removeButton.dataset.itemId}`, { method: "DELETE" });
      await renderCart();
      updateCartCount();
    } catch (err) {
      showToast(err.message || "Não foi possível remover o item.");
    }
  });

  finishButton.addEventListener("click", async () => {
    try {
      await apiRequest("/orders/checkout", { method: "POST" });
      await renderCart();
      updateCartCount();
      showToast("Compra finalizada.");
    } catch (err) {
      showToast(err.message || "O carrinho está vazio.");
    }
  });

  returnButton.addEventListener("click", async () => {
    try {
      await apiRequest("/orders/return", { method: "POST", body: { reason: "Solicitado pelo cliente" } });
      await renderCart();
      updateCartCount();
      showToast("Produtos devolvidos.");
    } catch (err) {
      showToast(err.message || "Não foi possível registrar a devolução.");
    }
  });

  renderCart();
}

setupLogin();
setupDashboard();
setupCart();
setupLogout();
updateCartCount();
