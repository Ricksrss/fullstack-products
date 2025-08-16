# Fullstack Products (Express + Prisma + React)

Projeto de exemplo com **API em Node/Express/TypeScript** e **Front-end em React (Vite)**, incluindo integração completa.

## Requisitos

- Node.js 18+
- Docker + Docker Compose (para o PostgreSQL)
- npm (ou pnpm/yarn, se preferir)

## 1) Back-end (API)

```bash
cd api
cp .env.example .env
# Se quiser, ajuste o DATABASE_URL no arquivo .env

# Subir banco de dados
docker compose up -d

# Instalar dependências
npm install

# Gerar cliente Prisma e aplicar migrações
npx prisma generate
npx prisma migrate dev --name init

# Rodar em desenvolvimento
npm run dev
```
A API ficará (por padrão) em `http://localhost:3333/api`.

### Rotas

- `GET /api/health` – healthcheck
- `GET /api/products` – lista produtos
- `GET /api/products/:id` – busca por id
- `POST /api/products` – cria ({ name, price, stock })
- `PUT /api/products/:id` – atualiza ({ name?, price?, stock? })
- `DELETE /api/products/:id` – remove

## 2) Front-end (Web)

```bash
cd web
cp .env.example .env   # opcional
npm install
npm run dev
```
Por padrão, o front usa `VITE_API_URL=http://localhost:3333/api`.
A aplicação roda em `http://localhost:5173`.

## Notas
- Validação de entrada com **Zod** no back-end.
- **CORS** já habilitado para desenvolvimento.
- **React Query** no front para estados de requisição e cache.
- Integração pronta (criar, listar, editar e remover produtos).

Bom estudo e boa construção! 🚀
