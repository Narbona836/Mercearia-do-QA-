const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userRepository = require("../repository/userRepository");

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-nao-usar-em-producao";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";

// Mesma regra de senha do front original: pelo menos uma letra (com acentos)
// e um número.
const PASSWORD_HAS_LETTER = /[A-Za-zÀ-ÿ]/;
const PASSWORD_HAS_NUMBER = /\d/;

class AuthError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

function isPasswordValid(senha) {
  return PASSWORD_HAS_LETTER.test(senha) && PASSWORD_HAS_NUMBER.test(senha);
}

async function register({ nome, email, senha }) {
  const normalizedEmail = email.trim().toLowerCase();

  if (!isPasswordValid(senha)) {
    throw new AuthError("A senha deve conter pelo menos uma letra e um número.");
  }

  if (userRepository.findByEmail(normalizedEmail)) {
    throw new AuthError("Este e-mail já está cadastrado.", 409);
  }

  const senhaHash = await bcrypt.hash(senha, 10);
  const user = userRepository.create({ nome, email: normalizedEmail, senhaHash });

  return sanitizeUser(user);
}

async function login({ email, senha }) {
  const normalizedEmail = (email || "").trim().toLowerCase();
  const user = userRepository.findByEmail(normalizedEmail);

  if (!user) {
    throw new AuthError("E-mail ou senha inválidos.", 401);
  }

  const senhaConfere = await bcrypt.compare(senha, user.senhaHash);

  if (!senhaConfere) {
    throw new AuthError("E-mail ou senha inválidos.", 401);
  }

  const token = jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN
  });

  return { token, user: sanitizeUser(user) };
}

function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

function sanitizeUser(user) {
  return { id: user.id, nome: user.nome, email: user.email };
}

module.exports = { register, login, verifyToken, isPasswordValid, AuthError, JWT_SECRET };
