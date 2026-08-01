const { z } = require("zod");
const authService = require("../services/authService");

const registerSchema = z.object({
  nome: z.string().trim().min(1, "Nome é obrigatório."),
  email: z.string().trim().email("E-mail inválido."),
  senha: z.string().min(1, "Senha é obrigatória.")
});

const loginSchema = z.object({
  email: z.string().trim().email("E-mail inválido."),
  senha: z.string().min(1, "Senha é obrigatória.")
});

async function register(req, res) {
  const parsed = registerSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  try {
    const user = await authService.register(parsed.data);
    return res.status(201).json({ user });
  } catch (err) {
    return res.status(err.statusCode || 400).json({ error: err.message });
  }
}

async function login(req, res) {
  const parsed = loginSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  try {
    const result = await authService.login(parsed.data);
    return res.status(200).json(result);
  } catch (err) {
    return res.status(err.statusCode || 400).json({ error: err.message });
  }
}

module.exports = { register, login };
