# Week 2 — Backend and Data: Complete

**Project:** nexa-commerce
**Branch:** master
**Date:** 2026-12-27
**Status:** ✅ Week 2 complete and verified end-to-end against live PostgreSQL

---

## Overview

Week 2 delivered the NestJS API connected to PostgreSQL via Prisma ORM, with all commerce modules wired, auth (register/login/JWT) with protected cart/order routes, stock validation on add-to-cart, stock decrement on checkout, order ownership enforcement, pagination/search/filter/sort on products, a seed script, and docker-compose for local Postgres.

---

## What was done in this session

### 1. Started local PostgreSQL
- `docker compose up -d` — container `nexa-commerce-db`, healthy, port 5432
- Named volume `nexa-commerce_nexa_commerce_data` for persistence

### 2. Ran Prisma migration + seed
- `pnpm prisma migrate dev --name init` — schema applied, database in sync
- `pnpm prisma:seed` — seeded data verified via `psql`:
  - Category: 4 rows (Laptops, Accessories, Phones, Audio)
  - Product: 3 rows (ProBook X14, GameForge 15, MechType Pro)
  - ProductVariant: 4 rows
  - User: 1 row (demo@nexa.com)

### 3. Fixed `@generated/prisma` runtime resolution
The tsconfig paths alias `@generated/prisma` → `./generated/prisma/index` works at compile-time but not at runtime in compiled JS. Reverted source changes and ran the API with `NODE_OPTIONS="-r tsconfig-paths/register"` so the alias resolves in `dist/`.

### 4. Fixed JWT `sub` claim bug
`jwt.strategy.ts` `validate()` returned the user object (which has `id`, not `sub`), but cart/orders controllers read `req.user.sub`. Fixed the strategy to return `{ sub: user.id, ...result }` so protected routes work.

### 5. Verified all API endpoints against live DB

| Endpoint | Method | Auth | Result |
|----------|--------|------|--------|
| `/products` | GET | No | ✅ Returns 3 products with categories |
| `/categories` | GET | No | ✅ Returns 4 categories with product counts |
| `/auth/register` | POST | No | ✅ Creates user, returns JWT token |
| `/auth/login` | POST | No | ✅ Returns JWT token |
| `/cart` | GET | Yes | ✅ Returns cart (404 when empty) |
| `/cart/items` | POST | Yes | ✅ Stock check + variant-required enforcement |
| `/orders/checkout` | POST | Yes | ✅ Order created in transaction |
| `/orders` | GET | Yes | ✅ User's orders with ownership enforcement |

**Checkout flow verified end-to-end:**
- Order `9b88e106-cc7c-437c-a974-09578e0483ec`, status `PENDING`, total `9998` INR (= 2 × 4999)
- Items with `unitPrice` populated
- Cart cleared after checkout
- Stock decremented (MechType Pro variant: 40 → 38)

### 6. Final quality gates
- `pnpm type-check` (root): storefront `tsc --noEmit` PASS, api `tsc --noEmit -p tsconfig.json` PASS
- `pnpm lint`: eslint EXIT 0, no errors (1 benign `next/no-img-element` warning in storefront, pre-existing)

---

## Files changed in this session

| File | Change |
|------|--------|
| `apps/api/src/auth/strategies/jwt.strategy.ts` | Return `{ sub: user.id, ...result }` from `validate()` |
| `apps/api/src/prisma/prisma.service.ts` | Reverted to `@generated/prisma` import (alias) |
| `apps/api/prisma/seed.ts` | Reverted to `@generated/prisma` import (alias) |

---

## How to reproduce

```bash
# 1. Start PostgreSQL
docker compose up -d

# 2. Generate Prisma client, migrate, seed
cd apps/api
pnpm prisma:generate
pnpm prisma:migrate      # or: pnpm prisma migrate dev --name init
pnpm prisma:seed         # ts-node prisma/seed.ts

# 3. Run the API (with tsconfig-paths for runtime alias resolution)
NODE_OPTIONS="-r tsconfig-paths/register" pnpm start:dev

# 4. Quality gates
cd ../..
pnpm type-check
pnpm lint
```

---

## Current state of project

**Week 1 (storefront):** ✅ Complete — Next.js 16.5.3, Turbopack, React 19, Tailwind 4, App Router, product catalog, header nav, product listing page, type-check/build/lint pass.

**Week 2 (backend and data):** ✅ Complete — NestJS 11, Prisma 7.10.1, PostgreSQL 16, all commerce modules, auth with JWT, protected cart/orders, stock validation, seed script, docker-compose. Verified against live DB.

**Pending (Week 3+):** Connect storefront to NestJS API (api-client package, TanStack Query), product detail page + variant selector, cart/wishlist state management, user registration/sign-in UI, order creation/viewing UI, integration/E2E tests.

---

## Notes

- The API runs in watch mode (`nest start --watch`) during development; for production use `pnpm build` + `pnpm start:prod`.
- `@generated/prisma` requires `tsconfig-paths/register` at runtime in compiled JS (not just at compile-time).
- Prisma 7 requires a driver adapter for direct DB connections (no `datasourceUrl` on PrismaClient constructor). `@prisma/adapter-pg` is used for PostgreSQL, passed via `new PrismaClient({ adapter })`.
- `prisma.config.ts` at API root provides the datasource URL for `prisma migrate` commands (Prisma 7 no longer supports `url` in `schema.prisma`).
- `.env*` is excluded from git; `JWT_SECRET=dev-secret-change-in-production` is dev-only.