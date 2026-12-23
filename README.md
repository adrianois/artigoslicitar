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

O **Artigos Licitar** tem como objetivo reunir, organizar e disponibilizar publicamente conteúdos em Markdown sobre processos de licitação, legislação (ex.: Lei 14.133/2021) e boas práticas. Cada artigo contém metadados no front‑matter, facilitando a indexação e a busca.

A interface web, desenvolvida em HTML/CSS/JavaScript puro (com Tailwind CSS via CDN), carrega dinamicamente os arquivos Markdown usando **marked.js** e realça a sintaxe com **highlight.js**.

---

## Estrutura de Pastas

```
/artigos
    indice.json          # Lista de artigos com metadados (id, title, date, author, tags, resumo, arquivo, categoria)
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
   tags: ["licitações", "lei 14.133/2021"]
   ---
   # Conteúdo do artigo...
   ```

4. Acrescente o artigo em `artigos/indice.json` (`arquivo` é o nome do `.md`).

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

O site lê os arquivos de `artigos/`, então sirva a **raiz do repositório**, não a pasta `frontend`:

```bash
python3 -m http.server 8000
```

Acesse `http://localhost:8000/frontend/`.

---

## Deploy no GitHub Pages

1. No GitHub, vá em **Settings → Pages**.
2. Selecione a branch `main` e a pasta `/ (root)` como fonte.
3. Salve. O site fica em `https://<usuario>.github.io/artigoslicitar/frontend/`.

O arquivo `.nojekyll` na raiz é necessário: sem ele, o GitHub converte os `.md` em HTML e o leitor não os encontra.

---

## Licença

Este projeto está licenciado sob a licença **MIT** – veja o arquivo `LICENSE` para detalhes.  

**Contato:** em caso de dúvidas ou sugestões, abra uma *issue*.
