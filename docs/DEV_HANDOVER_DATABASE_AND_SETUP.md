# Developer Handover: Database Snapshot, Media & Full Local Setup

This guide gives any developer **the exact same running system** — all **114 PostgreSQL tables**, all seeded bilingual (**English + Kiswahili**) data, matching uploaded media files, Docker environment, and admin accounts.

---

## 1. What Is Included in the Repository

| Artifact | Path | Purpose |
| :--- | :--- | :--- |
| **Full PostgreSQL Dump (Schema + Data)** | `web/database/success_chapel_full.sql` | Complete `pg_dump` (114 tables, indexes, constraints, sequences, and all seeded church/CMS data; `users_sessions` excluded for security). |
| **Uploaded Media Archive** | `web/database/media-uploads.tar.gz` | All Sharp-processed images referenced by the `media` table (extracted to `web/public/media/`). |
| **One-Command Bootstrap Script** | `web/scripts/dev-bootstrap.sh` | Copies `.env`, extracts media, starts Docker, restores PostgreSQL, and restarts Next.js/Payload. |
| **DB Restore & Backup Scripts** | `web/scripts/restore-db.sh`, `web/scripts/backup-db.sh` | Restore `.sql` or `.sql.gz` snapshots and take timestamped backups. |
| **Environment Template** | `web/.env.example` | Ready-to-use PostgreSQL + Payload local environment variables. |
| **Docker Compose Stack** | `web/docker-compose.yml` | Runs `postgres:16-alpine` (host port `5439`) + `node:22-alpine` (`http://localhost:3000`). |
| **TypeScript Seed Scripts (Alternative)** | `web/src/scripts/seed-church.ts`, `web/src/scripts/seed-extracted-content.ts` | Idempotent programmatic seeders if rebuilding from an empty database. |

---

## 2. Quick Start (One Command — Recommended)

**Prerequisites:** Git and Docker Desktop installed and running.

```bash
git clone https://github.com/wolinet-renatus/success-chapel-website.git
cd success-chapel-website/web
./scripts/dev-bootstrap.sh
```

Wait ~20–30 seconds for Next.js + Payload to compile on first boot, then open:
- **Public Site (English):** `http://localhost:3000`
- **Public Site (Kiswahili):** `http://localhost:3000/?lang=sw`
- **CMS Admin Dashboard:** `http://localhost:3000/admin`

---

## 3. Manual Setup (Step-by-Step)

If you prefer running each step manually or connecting to your own PostgreSQL instance:

```bash
cd web

# 1. Create environment file
cp .env.example .env

# 2. Extract uploaded media files referenced by the `media` DB table
tar -xzf database/media-uploads.tar.gz -C public

# 3. Start PostgreSQL 16 + Next.js/Payload containers
docker compose up -d

# 4. Restore the full database (all 114 tables + data)
./scripts/restore-db.sh ./database/success_chapel_full.sql

# 5. Restart web container so Payload/Next.js loads fresh DB state
docker compose restart web
```

### Restoring into a Non-Docker PostgreSQL Server
```bash
createdb success_chapel
psql -U postgres -d success_chapel < web/database/success_chapel_full.sql
```
Then update `DATABASE_URL` in `web/.env` to point to your PostgreSQL host/port and run:
```bash
cd web && pnpm install && pnpm dev
```

---

## 4. Local Development Accounts (RBAC)

| Role | Email | Password | Access Scope |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@successchapel.or.tz` | `SuccessChapel@2026` | Full access (including `Giving Records`, `Users`, `Church Settings`, `Radio Settings`). |
| **Editor** | `media@successchapel.or.tz` | `EditorChapel@2026` | Content management (`Sermons`, `Events`, `Ministries`, `Announcements`); `Giving Records` hidden & restricted. |

> **Security Note:** Change all passwords and `PAYLOAD_SECRET` before deploying to staging or production.

---

## 5. Database Schema Overview (114 PostgreSQL Tables)

All tables live in the `public` schema of `success_chapel` (managed by Payload CMS 3 + Drizzle ORM with `en` and `sw` localization tables `*_locales`):

- **Church Content:** `church_branches`, `church_branches_service_times`, `events`, `announcements` (+ `*_locales`)
- **Media & Ministry:** `sermons`, `sermons_topics`, `ministries`, `media` (+ `*_locales`)
- **Community & Giving:** `prayer_requests`, `testimonies`, `giving_records` (+ `*_locales`)
- **Site Globals (100% CMS-Driven Frontend):**
  - `header`, `header_nav_items`, `header_rels`
  - `footer`, `footer_nav_items`, `footer_rels`
  - `church_settings`, `church_settings_pillars_of_faith`, `church_settings_statement_of_faith`, `church_settings_ministry_objectives`, `church_settings_giving_projects` (+ `*_locales`)
  - `radio_settings`, `radio_settings_program_schedule` (+ `*_locales`)
- **Core CMS & System:** `users`, `users_sessions`, `pages`, `posts`, `categories`, `forms`, `form_submissions`, `redirects`, `search`, `payload_folders`, `payload_preferences`, `payload_migrations`, `payload_jobs`, `payload_locked_documents`

---

## 6. Key Frontend & Admin Components

- **Public Layout & Navigation:** `web/src/app/(frontend)/layout.tsx`, `web/src/components/church/ChurchHeader.tsx`, `web/src/components/church/ChurchFooter.tsx`
- **Public Pages:** `/` (`page.tsx`), `/about`, `/community`, `/sermons`, `/radio`, `/events`, `/give`
- **Public API Routes:** `web/src/app/(frontend)/next/prayer-request/route.ts`, `web/src/app/(frontend)/next/give/route.ts`, `web/src/app/(frontend)/next/youtube-sync/route.ts`
- **Persistent Radio Player:** `web/src/components/church/RadioProvider.tsx`
- **Custom Admin Dashboard & Sidebar:** `web/src/components/admin/SuccessChapelDashboard.tsx`, `DashboardClientWorkspace.tsx`, `SuccessChapelNav.tsx`, `SuccessChapelNavClient.tsx`, and `web/src/app/(payload)/custom.scss`
- **Official Brand Palette (SCC Logo):** `#0B5190` (Deep Blue), `#3086BA` (Globe Blue), `#ED2027` (Red), `#F7E31D` (Gold), `#ED8D37` (Flame), `#B8BCC1` (Silver), `#FFFFFF` (White).

---

## 7. Essential Maintenance Commands

```bash
# Regenerate TypeScript types after editing any Payload collection or global
docker exec success-chapel-web pnpm generate:types

# Regenerate Payload admin import map after adding/moving custom admin components
docker exec success-chapel-web pnpm generate:importmap

# TypeScript check
docker exec success-chapel-web ./node_modules/.bin/tsc --noEmit

# Take a fresh timestamped PostgreSQL backup
cd web && ./scripts/backup-db.sh

# Refresh the shared developer SQL snapshot
docker exec success-chapel-postgres pg_dump -U postgres -d success_chapel --clean --if-exists --no-owner --no-privileges --exclude-table-data=public.users_sessions > web/database/success_chapel_full.sql
```
