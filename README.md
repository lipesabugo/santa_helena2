# Automolas Santa Helena Ltda — Site Institucional

Site institucional desenvolvido em **Node.js + Express**, servindo páginas estáticas
(HTML/CSS/JS) para a empresa Automolas Santa Helena Ltda, oficina mecânica automotiva
em Confresa - MT.

## Estrutura do projeto

```
automolas-site/
├── server.js          # Servidor Express
├── package.json       # Dependências e scripts
├── public/
│   ├── index.html     # Página inicial
│   ├── sobre.html      # Sobre a empresa
│   ├── servicos.html   # Lista de serviços
│   ├── contato.html    # Formulário de contato
│   ├── css/
│   │   └── style.css
│   └── img/            # Coloque aqui a imagem "oficina-hero.jpg" (ou troque o nome no CSS)
```

## Como rodar localmente

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor:
   ```bash
   npm start
   ```
3. Acesse no navegador:
   ```
   http://localhost:3000
   ```

## Como publicar no Render

1. Suba este projeto para um repositório no GitHub (crie um repo e faça `git init`,
   `git add .`, `git commit -m "primeira versão"`, `git push`).
2. No [Render](https://render.com), clique em **New +** → **Web Service**.
3. Conecte o repositório do GitHub.
4. Configure:
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free (suficiente para esse projeto)
5. Clique em **Create Web Service**. O Render vai instalar as dependências e subir o
   site automaticamente, gerando uma URL pública (algo como
   `https://automolas-santa-helena.onrender.com`).
6. Sempre que você der `git push` para o repositório, o Render refaz o deploy
   automaticamente.

> Importante: o Render define a porta do servidor pela variável de ambiente `PORT`,
> por isso o `server.js` já está preparado para usar `process.env.PORT`
> (não precisa alterar nada).

## Observação acadêmica

Os dados institucionais a seguir são públicos e reais, obtidos de fontes de dados da
Receita Federal / cadastros empresariais públicos:
- Nome, CNAE e endereço
- CNPJ: 40.140.882/0001-05
- Data de abertura: 17/12/2020
- Porte: Microempresa (ME)
- Telefone/WhatsApp: (67) 99943-3503

Textos sobre serviços, horário de funcionamento e diferenciais foram elaborados como
proposta de conteúdo baseada no padrão do segmento de oficinas mecânicas, já que não
houve entrevista direta com a proprietária da empresa. A empresa não possui uma logo
oficial divulgada publicamente (sem site ou redes sociais próprias encontrados), por
isso foi criada uma logo simples em SVG (`public/img/logo.svg`) com base no nome da
empresa, para fins deste projeto acadêmico.

## Próximos passos sugeridos

- Adicionar uma foto real da fachada ou do interior da oficina em `public/img/`
- Se conseguir contato direto com a proprietária, confirmar horário de funcionamento
  e, se existir, substituir a logo criada por uma logo oficial da empresa
