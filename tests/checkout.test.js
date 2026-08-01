const request = require("supertest");
const createApp = require("../src/app");
const db = require("../src/db");

const app = createApp();

async function registerAndLogin() {
  await request(app).post("/api/auth/register").send({
    nome: "Willian",
    email: "willian@gmail.com",
    senha: "senha123"
  });

  const loginRes = await request(app).post("/api/auth/login").send({
    email: "willian@gmail.com",
    senha: "senha123"
  });

  return loginRes.body.token;
}

beforeEach(() => {
  db._resetForTests();
});

describe("Fluxo de checkout", () => {
  test("checkout com carrinho vazio retorna 400", async () => {
    const token = await registerAndLogin();

    const res = await request(app)
      .post("/api/orders/checkout")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(400);
  });

  test("checkout com carrinho populado finaliza a compra e zera o carrinho", async () => {
    const token = await registerAndLogin();

    await request(app)
      .post("/api/cart/items")
      .set("Authorization", `Bearer ${token}`)
      .send({ productId: "comida-arroz", quantity: 2 });

    const checkoutRes = await request(app)
      .post("/api/orders/checkout")
      .set("Authorization", `Bearer ${token}`);

    expect(checkoutRes.status).toBe(201);
    expect(checkoutRes.body.order.total).toBeCloseTo(26.9 * 2);

    const cartRes = await request(app)
      .get("/api/cart")
      .set("Authorization", `Bearer ${token}`);

    expect(cartRes.body.items).toHaveLength(0);
  });

  test("não é possível manipular preço via payload (preço sempre vem do catálogo no servidor)", async () => {
    const token = await registerAndLogin();

    const res = await request(app)
      .post("/api/cart/items")
      .set("Authorization", `Bearer ${token}`)
      .send({ productId: "comida-arroz", quantity: 1, price: 0.01 });

    expect(res.status).toBe(201);
    // O preço enviado no payload (0.01) é ignorado; o total usa o preço real do catálogo.
    expect(res.body.items[0].unitPrice).toBeCloseTo(26.9);
  });

  test("devolução registra um registro estruturado em vez de apenas zerar o carrinho", async () => {
    const token = await registerAndLogin();

    await request(app)
      .post("/api/cart/items")
      .set("Authorization", `Bearer ${token}`)
      .send({ productId: "comida-arroz", quantity: 1 });

    const returnRes = await request(app)
      .post("/api/orders/return")
      .set("Authorization", `Bearer ${token}`)
      .send({ reason: "Produto com defeito" });

    expect(returnRes.status).toBe(201);
    expect(returnRes.body.return.reason).toBe("Produto com defeito");
    expect(returnRes.body.return.status).toBe("devolucao_registrada");
  });
});
