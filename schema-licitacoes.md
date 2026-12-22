# Arquitetura do Banco de Dados - Sistema de Licitações

Este documento descreve a modelagem inicial do banco de dados relacional para o sistema de publicação de artigos sobre licitações públicas.

## 1. Tabela de Usuários (`users`)
Armazena os dados dos administradores e autores que poderão criar e gerenciar os artigos.

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'author', -- 'admin', 'author'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

## 2. Tabela de Categorias (`categories`)
Permite organizar os artigos por temas específicos (ex: Pregão Eletrônico, Leilões, Dispensa de Licitação).

```sql
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT
);
```

## 3. Tabela de Artigos (`articles`)
Tabela principal que armazena o conteúdo das publicações.

```sql
CREATE TABLE articles (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    summary TEXT,
    content TEXT NOT NULL,
    author_id INT REFERENCES users(id) ON DELETE SET NULL,
    category_id INT REFERENCES categories(id) ON DELETE SET NULL,
    published BOOLEAN DEFAULT FALSE,
    published_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

## 4. Índices para Performance
Adição de índices para acelerar as buscas por artigos publicados e URLs amigáveis (`slug`).

```sql
CREATE INDEX idx_articles_slug ON articles(slug);
CREATE INDEX idx_articles_published ON articles(published);
CREATE INDEX idx_categories_slug ON categories(slug);
```