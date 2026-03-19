# Partner Products API

API REST desenvolvida para o desafio final do bootcamp de Arquiteto(a) de Software.

## Objetivo

Disponibilizar uma API pública para parceiros comerciais, permitindo o gerenciamento de produtos por meio de operações CRUD e consultas específicas.

## Tecnologias utilizadas

- Node.js
- Express
- TypeScript
- Prisma ORM
- SQLite
- Swagger

## Arquitetura

O projeto foi estruturado com base no padrão MVC:

- **Controller**: recebe as requisições HTTP e retorna as respostas
- **Service**: contém as regras de negócio
- **Repository**: encapsula o acesso ao banco de dados
- **Model**: representa a entidade de domínio Produto

## Endpoints

- `POST /products`
- `GET /products`
- `GET /products/count`
- `GET /products/:id`
- `GET /products/name/:name`
- `PUT /products/:id`
- `DELETE /products/:id`

## Documentação

A documentação interativa da API pode ser acessada em:

`/api-docs`

## Como executar o projeto

```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```
