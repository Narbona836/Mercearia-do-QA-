const request = require("supertest");
const createApp = require("../src/app");
const db = require("../src/db");

const app = createApp();

beforeEach(() => {
  db._resetForTests();
});

describe("Autenticação", () => {
  test("registra um usuário com senha válida (letra + número)", async () => {
    const res = await request(app).post("/api/auth/register").send({
      nome: "Willian",
      email: "willian@gmail.com",
      senha: "senha123"
    });

    expect(res.status).toBe(201);
    expect(res.body.user.email).toBe("willian@gmail.com");
  });

  test("rejeita registro com senha só numérica", async () => {
    const res = await request(app).post("/api/auth/register").send({
      nome: "Willian",
      email: "willian@gmail.com",
      senha: "123456"
    });

    expect(res.status).toBe(400);
  });

  test("rejeita registro com senha só alfabética", async () => {
    const res = await request(app).post("/api/auth/register").send({
      nome: "Willian",
      email: "willian@gmail.com",
      senha: "abcdef"
    });

    expect(res.status).toBe(400);
  });

  test("rejeita e-mail duplicado", async () => {
    await request(app).post("/api/auth/register").send({
      nome: "Willian",
      email: "willian@gmail.com",
      senha: "senha123"
    });

    const res = await request(app).post("/api/auth/register").send({
      nome: "Outro",
      email: "willian@gmail.com",
      senha: "outrasenha1"
    });

    expect(res.status).toBe(409);
  });

  test("login com credenciais corretas retorna token", async () => {
    await request(app).post("/api/auth/register").send({
      nome: "Willian",
      email: "willian@gmail.com",
      senha: "senha123"
    });

    const res = await request(app).post("/api/auth/login").send({
      email: "willian@gmail.com",
      senha: "senha123"
    });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  test("login com e-mail em caixa alta funciona (correção do bug de case-sensitivity)", async () => {
    await request(app).post("/api/auth/register").send({
      nome: "Willian",
      email: "willian@gmail.com",
      senha: "senha123"
    });

    const res = await request(app).post("/api/auth/login").send({
      email: "WILLIAN@GMAIL.COM",
      senha: "senha123"
    });

    expect(res.status).toBe(200);
  });

  test("login com senha incorreta retorna 401", async () => {
    await request(app).post("/api/auth/register").send({
      nome: "Willian",
      email: "willian@gmail.com",
      senha: "senha123"
    });

    const res = await request(app).post("/api/auth/login").send({
      email: "willian@gmail.com",
      senha: "senhaerrada1"
    });

    expect(res.status).toBe(401);
  });

  test("acessar /api/cart sem token retorna 401", async () => {
    const res = await request(app).get("/api/cart");
    expect(res.status).toBe(401);
  });
});
