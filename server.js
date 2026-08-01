require("dotenv").config();
const createApp = require("./src/app");

const app = createApp();
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Mercearia do QA (back-end) rodando em http://localhost:${PORT}`);
});
