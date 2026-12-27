# Nexa Commerce — Project Rule Book

This file contains standing rules that apply to all work on this repository. Follow them for every change you make.

## 1. Tailwind CSS — canonical classes (suggestCanonicalClasses)

Always write canonical Tailwind opacity modifiers as decimal integers, never as decimal fractions.

- ✅ `border-black/8` — canonical
- ❌ `border-black/[.08]` — not canonical; write as `border-black/8`
- ✅ `dark:border-white/14` — canonical
- ❌ `dark:border-white/[.14]` — not canonical; write as `dark:border-white/14`

Standing rule: whenever adding or editing Tailwind class strings, convert any `[.NN]` fraction notation to its integer equivalent (`/8`, `/14`, etc.) before committing. This was applied to `apps/storefront/components/header.tsx` and `apps/storefront/components/product-card.tsx`.

## 2. Backend (API — NestJS / Prisma 7 / PostgreSQL)

- Authorization is enforced in the backend, never only in the UI.
- Never trust an LLM to authorize access or make payment decisions.
- Multi-step operations (checkout, order creation) use database transactions with stock decrement.
- Prisma 7: `url` is removed from `schema.prisma`; connection URL lives in `prisma.config.ts` via `defineConfig()`; `PrismaClient` is constructed with an adapter (`@prisma/adapter-pg`), not `datasourceUrl`.
- `orders.service.ts`: wrap Decimal prices in `Number()` to avoid Prisma 7 Decimal lint errors.
- `.env*` files are excluded from git (`apps/api/.gitignore`). `JWT_SECRET=dev-secret-change-in-production` is dev-only.

## 3. Commits

- Commit messages follow conventional commit format (enforced by commitlint at root `commitlint.config.js`).
- Example: `feat(api): ...`, `fix(storefront): ...`
- Do not commit secrets (`.env*`, credentials).
