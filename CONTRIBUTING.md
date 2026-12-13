# Contributing to Success Chapel Website & CMS

Thank you for contributing to the **Success of Christ Church (Success Chapel)** digital ministry platform (`www.successchapel.or.tz`).

## Local Development Setup (Docker)
1. Fork or branch off `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. Configure environment variables:
   ```bash
   cd web
   cp .env.example .env
   ```
3. Start PostgreSQL 16 + Payload CMS 3 + Next.js:
   ```bash
   docker compose up -d
   ```
4. Seed bilingual demo data (optional):
   ```bash
   docker exec success-chapel-web ./node_modules/.bin/tsx src/scripts/seed-church.ts
   ```

## Before Opening a Pull Request
- Run TypeScript check:
  ```bash
  docker exec success-chapel-web ./node_modules/.bin/tsc --noEmit
  ```
- Regenerate Payload types / import map if you modified collections, globals, or admin components:
  ```bash
  docker exec success-chapel-web pnpm generate:types
  docker exec success-chapel-web pnpm generate:importmap
  ```
- Verify **mobile-first responsiveness** (`375px` and desktop widths) and both **English (`?lang=en`)** and **Kiswahili (`?lang=sw`)** views.
- Never commit `.env` files, database dumps, or secrets.

## Commit & Auto-Merge Conventions
- Use concise conventional commit titles (`feat:`, `fix:`, `docs:`, `chore:`, `style:`).
- Every PR triggers the **CI** workflow (`tsc --noEmit` + `pnpm build`).
- PRs that are **approved** or labeled **`automerge`** automatically squash-merge and delete their branch once CI passes.
