# 🛒 Mercearia do QA

> **Projeto desenvolvido com apoio integral de Inteligência Artificial (Codex) com o objetivo de aprimorar conhecimentos em QA Automation, Engenharia de Prompt e desenvolvimento assistido por IA.**

Este projeto nasceu como um experimento prático para explorar como ferramentas de Inteligência Artificial podem auxiliar no desenvolvimento de aplicações e acelerar a criação de cenários para testes automatizados.

Mais do que criar uma simples aplicação web, o objetivo foi entender na prática como um profissional de QA pode utilizar IAs como parceiras no processo de desenvolvimento, validação e automação de testes.

---

# 🚀 Sobre o Projeto

A **Mercearia do QA** é uma aplicação web que simula uma pequena plataforma de compras online, contendo funcionalidades de:

* Login de usuários
* Exibição de produtos
* Adição de produtos ao carrinho
* Persistência de dados utilizando LocalStorage
* Cálculo de descontos
* Finalização de compras
* Devolução de produtos

O projeto foi desenvolvido para servir como base para estudos de:

* QA Automation
* Testes End-to-End
* Playwright
* Cypress
* Engenharia de Prompt
* Desenvolvimento Assistido por IA

---

# 🤖 QA Automation com Inteligência Artificial

A evolução das IAs está transformando a forma como desenvolvemos software e criamos automações.

Durante a construção deste projeto foram explorados conceitos como:

### Geração de Código Assistida por IA

Utilização do Codex para:

* Estruturar funcionalidades
* Criar componentes da aplicação
* Sugerir melhorias
* Acelerar o desenvolvimento

### Engenharia de Prompt

Prática de elaboração de prompts para:

* Construção de regras de negócio
* Geração de cenários de teste
* Refatoração de código
* Criação de documentação

### Mentalidade de QA Moderno

O objetivo não foi apenas gerar código, mas entender:

* Como validar respostas da IA
* Como revisar código gerado
* Como identificar riscos
* Como transformar requisitos em cenários de teste

A IA gera código.

O QA garante a qualidade.

---

# 🎯 Objetivos do Projeto

* Aprender a utilizar IAs no dia a dia de QA
* Explorar o potencial do Codex
* Criar uma aplicação com regras de negócio reais
* Servir como ambiente para automações futuras
* Desenvolver pensamento crítico sobre código gerado por IA

---

# 🛠️ Tecnologias Utilizadas

### Front-End

* HTML5
* CSS3
* JavaScript (Vanilla JS)

### Armazenamento

* LocalStorage

### Ferramentas de IA

* Codex

### Futuras Implementações

* Playwright
* Cypress
* GitHub Actions
* Relatórios Automatizados
* Testes de API

---

# 📂 Estrutura do Projeto

```text
Mercearia-do-QA
│
├── index.html
├── dashboard.html
├── carrinho.html
│
├── styles.css
├── script.js
│
└── README.md
```

---

# 🔐 Funcionalidades

## Login

O usuário pode acessar a aplicação utilizando credenciais válidas.

### Cenários possíveis

* Login com sucesso
* Login com e-mail inválido
* Login com senha inválida
* Campos obrigatórios

---

## Dashboard

Exibição dos produtos disponíveis para compra.

### Funcionalidades

* Visualização de produtos
* Organização por categorias
* Adição ao carrinho

---

## Carrinho

Gerenciamento dos produtos adicionados.

### Funcionalidades

* Listagem de itens
* Cálculo do valor total
* Aplicação de descontos
* Finalização da compra
* Devolução dos produtos

---

# 📋 Regras de Negócio

## Desconto por Categoria

A aplicação calcula descontos de acordo com o valor acumulado por categoria de produtos.

Exemplo:

```text
Categoria: Hortifruti

Valor total: R$ 200,00

Desconto aplicado:
10%
```

---

## Persistência de Dados

Os dados do carrinho são armazenados utilizando:

```javascript
localStorage
```

Isso permite manter as informações mesmo após atualização da página.

---

# 🧪 Possibilidades de Automação

Este projeto foi estruturado para permitir a criação de automações utilizando Playwright ou Cypress.

## Fluxos Automatizáveis

### Login

* Login válido
* Login inválido
* Validação de mensagens de erro

### Dashboard

* Exibição de produtos
* Adição ao carrinho

### Carrinho

* Validação de itens
* Validação de totais
* Validação de descontos
* Finalização da compra

---

# 📈 Evoluções Futuras

* [ ] Implementar API própria
* [ ] Integração com banco de dados
* [ ] Controle de quantidade por produto
* [ ] Remoção individual de itens
* [ ] Testes End-to-End com Playwright
* [ ] Integração contínua com GitHub Actions
* [ ] Relatórios automatizados
* [ ] Dockerização da aplicação
* [ ] Pipeline de CI/CD

---

# 💡 Aprendizados

Durante a construção deste projeto foi possível desenvolver conhecimentos em:

* Engenharia de Prompt
* Desenvolvimento assistido por IA
* Estruturação de regras de negócio
* Boas práticas de QA
* Pensamento crítico sobre código gerado por IA
* Planejamento de cenários de teste

---

# 🤝 Contribuições

Sugestões, melhorias e feedbacks são sempre bem-vindos.

Caso queira contribuir:

```bash
git clone https://github.com/Narbona836/Mercearia-do-QA-.git
```

---

# 👨‍💻 Autor

**Willian Narbona Aquino**

QA Automation Engineer em constante evolução, explorando o uso de Inteligência Artificial para aumentar produtividade, qualidade de software e eficiência na automação de testes.

📌 Foco em:

* Playwright
* Cypress
* Testes de API
* Java
* Qualidade de Software
* Inteligência Artificial aplicada a QA

---

## ⭐ Consideração Final

Este projeto não tem como objetivo substituir o conhecimento técnico humano através da IA.

Seu propósito é demonstrar como um profissional de QA pode utilizar Inteligência Artificial como uma ferramenta estratégica para acelerar o aprendizado, aumentar a produtividade e continuar sendo responsável pela análise crítica e garantia da qualidade do software.
