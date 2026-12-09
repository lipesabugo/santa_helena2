const express = require("express");
const path = require("path");

const app = express();

// Render define a porta via variável de ambiente PORT
const PORT = process.env.PORT || 3000;

// Middlewares para processar dados de formulário
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve os arquivos estáticos (html, css, imagens) da pasta public
app.use(express.static(path.join(__dirname, "public")));

// Rota para receber o formulário de contato
app.post("/contato", (req, res) => {
  const { nome, telefone, mensagem } = req.body;

  // Em um projeto real aqui poderia enviar e-mail, salvar em banco, etc.
  console.log("Novo contato recebido:");
  console.log({ nome, telefone, mensagem, data: new Date().toLocaleString("pt-BR") });

  res.redirect("/contato.html?enviado=true");
});

// Rota simples de verificação (útil para o Render checar se o app está no ar)
app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
