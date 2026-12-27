# NexaCommerce — AI-Powered E-Commerce Platform

Full-stack e-commerce platform with AI shopping assistant, RAG, MCP server, and DevOps.

## Stack
- Frontend: Next.js 16, React 19, TypeScript, Tailwind CSS 4, TanStack Query
- Backend: NestJS 11, Prisma 7, PostgreSQL 16 + pgvector
- AI: Node.js/Express + OpenAI (TypeScript)
- MCP: Model Context Protocol server exposing commerce tools

## Quick Start

```bash
# Install dependencies
pnpm install

# Start PostgreSQL (with pgvector)
docker compose up -d

# Run migrations + seed
cd apps/api && npx prisma migrate dev && npx prisma db seed

# Dev mode (API + storefront)
cd ../.. && pnpm dev

# Production mode
pnpm build && pnpm start
```

## Services
- Storefront: http://localhost:3000
- API: http://localhost:4000
- AI Engine: http://localhost:5000
- MCP Server: stdio (run `pnpm --filter mcp-server dev`)

## Scripts
- `pnpm dev` — dev mode (API + storefront)
- `pnpm build` — production build
- `pnpm start` — production start
- `pnpm lint` — lint all
- `pnpm type-check` — type check all

## Project Structure
```
apps/
  storefront/   # Next.js customer app
  api/          # NestJS backend
services/
  ai-engine/    # AI service (TypeScript/Express)
  mcp-server/   # MCP commerce tools
infrastructure/
  docker/       # Dockerfiles
.github/
  workflows/    # CI (GitHub Actions)
```
