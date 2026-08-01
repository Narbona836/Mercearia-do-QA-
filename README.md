# 🛒 Mercearia do QA — Full-Stack (Front-end original + Back-end Node.js/Express)

Este projeto integra o front-end original da **Mercearia do QA** (HTML/CSS/JS puro) a um
back-end real em **Node.js + Express**, seguindo à risca o prompt de especificação técnica
que originou este projeto. O `localStorage` e o array de produtos hardcoded foram
substituídos por uma API REST com autenticação, catálogo, carrinho e pedidos.

## Como rodar localmente

```bash
npm install
cp .env.example .env
npm start
```

Acesse **http://localhost:3000** — o próprio servidor Express já serve o front-end
(pasta `public/`) e a API (`/api/*`) na mesma origem, então não há problema de CORS
no navegador.

Fluxo de uso: abra `index.html`, faça login com qualquer e-mail `@gmail.com` e uma
senha com letra + número (ex: `senha123`). Como não existe tela de cadastro no front
original, o próprio front tenta o login e, se a conta ainda não existir, cadastra
automaticamente com esses mesmos dados antes de logar — preservando a experiência
original de "qualquer gmail válido entra", mas agora com conta real e persistida no
back-end (senha com hash bcrypt).

## Como rodar os testes

```bash
npm test
```

19 testes automatizados (Jest + Supertest), cobrindo:
- Regra de desconto por categoria (casos de borda: R$99, R$100, R$100,01, R$200, teto de 50%).
- Registro/login (senha inválida, e-mail duplicado, e-mail case-insensitive, credenciais erradas).
- Checkout com carrinho vazio vs. populado, imutabilidade do preço vindo do cliente, devolução estruturada.

## Estrutura de pastas

```text
mercearia-app/
├── server.js                  # ponto de entrada
├── src/
│   ├── app.js                 # configuração do Express (API + estáticos)
│   ├── data/products.js       # catálogo (mesmo do script.js original, com IDs)
│   ├── db.js                  # persistência em memória (ver nota abaixo)
│   ├── middlewares/authMiddleware.js
│   ├── services/              # regras de negócio (discount, auth, cart, order)
│   ├── repository/            # acesso a dados (users, cart, orders)
│   ├── controllers/           # tradução HTTP <-> services
│   └── routes/                # definição das rotas Express
├── public/                    # front-end original integrado (consome a API)
│   ├── index.html / dashboard.html / carrinho.html
│   ├── styles.css
│   └── script.js              # reescrito para usar fetch() em vez de localStorage
└── tests/                     # Jest + Supertest
```

### Nota sobre persistência

O prompt original pedia SQLite via `better-sqlite3` "ou em memória caso SQLite não
esteja disponível". Como o ambiente de execução usado para construir e testar este
projeto não tinha acesso de rede liberado para compilar o binário nativo do
`better-sqlite3`, foi usado o fallback em memória (`src/db.js`), isolado em um único
arquivo. Para produção, basta reimplementar as funções desse arquivo com
`better-sqlite3` (mesma assinatura) — nenhuma outra camada do projeto precisa mudar.

## Rotas da API

### Autenticação (`/api/auth`) — pública

| Método | Rota | Body | Retorno |
|---|---|---|---|
| POST | `/api/auth/register` | `{ nome, email, senha }` | `201 { user }` / `400` senha inválida / `409` e-mail duplicado |
| POST | `/api/auth/login` | `{ email, senha }` | `200 { token, user }` / `401` credenciais inválidas |

### Produtos (`/api/products`) — pública

| Método | Rota | Retorno |
|---|---|---|
| GET | `/api/products` | `200 { sections: [...] }` |
| GET | `/api/products/:id` | `200 { product }` / `404` |

### Carrinho (`/api/cart`) — protegida (`Authorization: Bearer <token>`)

| Método | Rota | Body | Retorno |
|---|---|---|---|
| GET | `/api/cart` | — | `200 { items, totals }` |
| POST | `/api/cart/items` | `{ productId, quantity }` | `201 { items, totals }` / `400` produto inválido |
| PATCH | `/api/cart/items/:itemId` | `{ quantity }` | `200 { items, totals }` / `404` item não encontrado |
| DELETE | `/api/cart/items/:itemId` | — | `200 { items, totals }` / `404` |
| DELETE | `/api/cart` | — | `200 { items, totals }` (esvazia tudo) |

### Pedidos (`/api/orders`) — protegida

| Método | Rota | Body | Retorno |
|---|---|---|---|
| POST | `/api/orders/checkout` | — | `201 { order }` / `400` carrinho vazio |
| POST | `/api/orders/return` | `{ orderId?, itemId?, reason? }` | `201 { return }` |
| GET | `/api/orders` | — | `200 { orders }` |

Todas as respostas de erro seguem o formato `{ "error": "mensagem em português" }`,
com os códigos HTTP `400` (payload inválido), `401` (sem token / token inválido /
credenciais inválidas), `404` (recurso não encontrado) e `409` (e-mail duplicado).

## O que mudou no front-end original

- `script.js` foi reescrito para chamar a API (`fetch`) em vez de usar `localStorage`
  e o array de produtos hardcoded — os IDs, classes e estrutura do HTML/CSS
  originais foram mantidos intactos.
- O token JWT fica em `localStorage` (`merceariaQaToken`) apenas como credencial de
  sessão; os dados reais (carrinho, pedidos, catálogo) vivem no servidor.
- `dashboard.html` e `carrinho.html` agora exigem token válido — se não houver
  sessão, o usuário é redirecionado para `index.html` (corrige a falha do front
  original, que permitia acessar essas páginas digitando a URL diretamente).
- O botão "Sair" limpa o token local antes de navegar para `index.html`.
- Cada item do carrinho ganhou um pequeno botão "✕" para remoção individual
  (usando `DELETE /api/cart/items/:itemId`), já que o back-end passou a suportar
  essa operação.
- "Finalizar compra" e "Devolver produtos" agora chamam endpoints distintos
  (`/orders/checkout` e `/orders/return`) que produzem registros diferentes no
  servidor, em vez de ambos apenas zerarem o carrinho como no código original.
