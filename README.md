# Artigos Licitar

Centralize artigos, tutoriais e documentações sobre licitações públicas em um único repositório e ofereça uma interface web estática e responsiva para leitura fácil.

## Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Como Contribuir](#como-contribuir)
- [Instalação e Execução Local](#instalação-e-execução-local)
- [Deploy no GitHub Pages](#deploy-no-github-pages)
- [Licença](#licença)

---

## Sobre o Projeto

O **Artigos Licitar** tem como objetivo reunir, organizar e disponibilizar publicamente conteúdos em Markdown sobre processos de licitação, legislação (ex.: Lei 14.133/21) e boas práticas. Cada artigo contém metadados no front‑matter, facilitando a indexação e a busca.

A interface web, desenvolvida em HTML/CSS/JavaScript puro (com Tailwind CSS via CDN), carrega dinamicamente os arquivos Markdown usando **marked.js** e realça a sintaxe com **highlight.js**.

---

## Estrutura de Pastas

```
/artigos
    indice.json          # Lista de artigos com metadados (title, date, author, tags, summary, path)
    *.md                 # Artigos em Markdown com front‑matter
/assets
    *.png, *.jpg, ...    # Imagens e diagramas usados nos artigos
/frontend
    index.html           # Página inicial – listagem de artigos e busca
    artigo.html          # Visualizador de artigo único
    css/
        style.css        # Estilos complementares ao Tailwind
    js/
        app.js           # Lógica da página inicial (carrega lista, busca)
        reader.js        # Lógica da página de leitura (fetch Markdown → HTML)
README.md                # Documentação do projeto (este arquivo)
.gitignore
LICENSE
```

---

## Como Contribuir

1. **Fork** o repositório e **clone** sua cópia:

   ```bash
   git clone https://github.com/<seu-usuario>/artigoslicitar.git
   cd artigoslicitar
   ```

2. Crie uma nova branch para sua contribuição:

   ```bash
   git checkout -b feat/nome-da-funcionalidade
   ```

3. **Adicione ou atualize** artigos em `artigos/` seguindo o padrão de front‑matter:

   ```markdown
   ---
   title: "Título do Artigo"
   date: "2024-10-15"
   author: "Seu Nome"
   tags: ["licitações", "lei 14133"]
   summary: "Breve resumo do conteúdo para listagem."
   ---
   # Conteúdo do artigo...
   ```

4. Atualize `artigos/indice.json` executando o script de geração (opcional – o CI pode fazer isso automaticamente).

5. Commit e push:

   ```bash
   git add .
   git commit -m "docs: adiciona artigo sobre nova lei de licitações"
   git push origin feat/nome-da-funcionalidade
   ```

6. Abra um **Pull Request** no repositório original.  

> **Dica:** siga o padrão de mensagens de commit usado no projeto (`docs:`, `feat:`, `chore:`).

---

## Instalação e Execução Local

Como o frontend é estático, basta servir a pasta `frontend` com um servidor HTTP simples.

### Opção 1 – Python (já vem na maioria das instalações)

```bash
cd frontend
python -m http.server 8000
```

Acesse `http://localhost:8000` no navegador.

### Opção 2 – Node.js (http-server)

```bash
npm install -g http-server
cd frontend
http-server -p 8000
```

### Opção 3 – VS Code Live Server

Instale a extensão **Live Server**, abra a pasta `frontend` e clique em *Go Live*.

> **Observação:** o site depende dos arquivos JSON e Markdown presentes nas pastas `artigos/` e `assets/`. Certifique‑se de que o caminho relativo esteja correto ao servir a partir da raiz do repositório ou ajuste as URLs em `app.js`/`reader.js`.

---

## Deploy no GitHub Pages

1. No GitHub, vá em **Settings → Pages**.
2. Selecione a branch `main` e a pasta `/frontend` como fonte.
3. Salve. O GitHub Pages publicará automaticamente a URL gerada (ex.: `https://<usuario>.github.io/artigoslicitar/`).

A cada push para a branch `main`, o site será atualizado.

---

## Licença

Este projeto está licenciado sob a licença **MIT** – veja o arquivo `LICENSE` para detalhes.  

---

**Contato:** Caso tenha dúvidas ou sugestões, abra uma *issue* ou envie um e‑mail para `ARTIGOS_LICITAR_SUPPORT@${process.env.USERDOMAIN}` (substitua `${process.env.USERDOMAIN}` pela sua variável de ambiente de domínio).
