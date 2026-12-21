# Success Chapel — Developer Guide & Codebase Blueprint

This guide gives any new developer a **clear mental model, folder skeleton, request-flow architecture, and Day-1 checklist** to understand and extend the **Success Chapel Website & CMS** without guessing where anything lives.

---

## 1. How the System Works (Big Picture)

Success Chapel runs as a **single full-stack Next.js 16 + Payload CMS 3 application** backed by **PostgreSQL 16**. Because Payload 3 runs *inside* Next.js App Router, both the public website (`/`) and the staff CMS (`/admin`) share one codebase, one TypeScript schema, and one container.

```mermaid
flowchart LR
  Visitor["Visitor (Mobile / Desktop)"] -->|HTTPS| Frontend["Next.js App Router\nsrc/app/(frontend)/"]
  Staff["Church Staff (Admin / Editor / Author)"] -->|HTTPS| Admin["Payload Admin CMS\nsrc/app/(payload)/admin"]

  Frontend -->|Payload Local API| Payload["Payload CMS 3 Core\nsrc/payload.config.ts"]
  Frontend -->|POST /next/prayer-request\nPOST /next/give| APIRoutes["Custom Next.js Routes\nsrc/app/(frontend)/next/"]
  APIRoutes --> Payload
  Admin -->|RBAC + overrideAccess:false| Payload

  Payload --> Postgres[("PostgreSQL 16\nDocker / Production")]
  Postgres -->|scripts/backup-db.sh| Backups[("Cloudflare R2 / Backblaze B2\nOff-site Backups")]
```

### Key Architectural Rules to Remember
1. **Never query PostgreSQL with raw SQL in pages** — always use Payload Local API (`getPayload({ config: configPromise })`) so localization (`en`/`sw`), relationships, and RBAC stay consistent.
2. **Custom API routes live under `src/app/(frontend)/next/`** — NOT `src/app/api/`, because Payload's built-in REST API owns `/api/[...slug]`.
3. **Persistent Radio Player** lives in `src/app/(frontend)/layout.tsx` (`<RadioProvider>`). Always use Next.js `<Link>` for internal navigation so audio never stops when switching pages.
4. **Timezone Safety:** Docker containers run in `UTC`, while Tanzania is `EAT (UTC+3)`. Always pass `timeZone: 'Africa/Dar_es_Salaam'` to `toLocale*` date/time calls to prevent React hydration mismatches.
5. **Security & RBAC:** Confidential `prayer-requests` and `giving-records` are protected on the server via `src/access/roles.ts` and `overrideAccess: false`. Never rely on UI hiding alone.

---

## 2. Clean Codebase Skeleton (Where Everything Lives)

```text
SUCCESSCHAPELWEBSITE/
├── README.md                                  # Project overview & quickstart
├── CONTRIBUTING.md                            # Git branching, PR & CI workflow
├── docs/
│   ├── DEVELOPER_GUIDE.md                     # ← You are here (Architecture & Day-1 guide)
│   ├── PAYLOAD_CMS_SCHEMA_DESIGN.md           # Full database & RBAC design spec
│   └── ANNEXURE_G2_VENDOR_CLARIFICATION_LETTER.md
├── .github/
│   ├── workflows/ci.yml                       # Auto TypeScript check + production build
│   ├── workflows/auto-merge.yml               # Auto-merge approved/labeled PRs
│   └── workflows/welcome-contributor.yml      # Contributor onboarding comments
└── web/                                       # ★ Main Application (Next.js 16 + Payload 3)
    ├── docker-compose.yml                     # Local dev stack (Postgres 16 + Node 22)
    ├── Dockerfile                             # Production standalone build
    ├── scripts/
    │   ├── backup-db.sh                       # Daily pg_dump + optional R2/B2 upload
    │   └── restore-db.sh                      # One-command database restore
    ├── public/
    │   ├── favicon.ico, apple-touch-icon.png  # Official SCC favicons & PWA icons
    │   ├── site.webmanifest                   # PWA manifest (#0B5190)
    │   └── images/church/                     # ★ Official SCC logo + 9 Tanzanian photos
    └── src/
        ├── payload.config.ts                  # ★ Central CMS config (collections, globals, i18n, admin)
        ├── payload-types.ts                   # Auto-generated TS types (run pnpm generate:types)
        ├── access/
        │   └── roles.ts                       # ★ isAdmin, isEditorOrAdmin, isStaff RBAC helpers
        ├── collections/                       # ★ Database tables (Payload Collections)
        │   ├── Users/index.ts                 #   Auth + role (admin/editor/author) + login lockout
        │   ├── ChurchBranches.ts              #   Dodoma HQ, Dar es Salaam, 2027 campuses
        │   ├── Sermons.ts                     #   YouTube ID, speaker, scripture, PDF notes
        │   ├── Events.ts                      #   Calendar events & homepage slider cards
        │   ├── Ministries.ts                  #   Adults, Youth, Children, Women, Men
        │   ├── Announcements.ts               #   Normal & urgent church notices
        │   ├── PrayerRequests.ts              #   Confidential submissions (admin-only when private)
        │   ├── Testimonies.ts                 #   Moderated member testimonies
        │   ├── GivingRecords.ts               #   Admin-only payment reconciliation
        │   └── (Pages, Posts, Media, Categories)  # Core CMS collections
        ├── globals/                           # ★ Sitewide singletons
        │   ├── ChurchSettings.ts              #   Pastor welcome, livestream toggle, bank details
        │   └── RadioSettings.ts               #   Success Online Radio stream URL & schedule
        ├── app/
        │   ├── (frontend)/                    # ★ Public Church Website
        │   │   ├── layout.tsx                 #   Root layout: RadioProvider + Header + Footer
        │   │   ├── page.tsx                   #   Homepage (HeroSlider, Welcome, Media, EventsSlider, etc.)
        │   │   ├── about/page.tsx             #   About, Vision, Statement of Faith, Leadership
        │   │   ├── sermons/page.tsx           #   Searchable Sermon Library & Topic filter
        │   │   ├── radio/page.tsx             #   Success Online Radio & EAT schedule
        │   │   ├── events/page.tsx            #   Full Events Calendar + Reminders + WhatsApp share
        │   │   ├── give/page.tsx              #   Tanzania Mobile Money + Card + Bank Transfer
        │   │   └── next/                      #   Custom Next.js API Route Handlers
        │   │       ├── prayer-request/route.ts
        │   │       ├── give/route.ts
        │   │       └── youtube-sync/route.ts  #   Zero-quota YouTube RSS importer
        │   └── (payload)/                     # ★ Staff CMS Admin (/admin)
        │       ├── custom.scss                #   SCC brand tokens, white curved-blue sidebar & cards
        │       └── admin/importMap.js         #   Auto-generated (run pnpm generate:importmap)
        ├── components/
        │   ├── church/                        # ★ Public reusable UI components
        │   │   ├── ChurchHeader.tsx           #   Sticky nav, EN/SW toggle, Login, 1-tap Give
        │   │   ├── ChurchFooter.tsx           #   Campuses, digital channels, quick links
        │   │   ├── HeroSlider.tsx             #   3-slide photographic Dodoma hero carousel
        │   │   ├── EventsSlider.tsx           #   Touch-friendly horizontal events slider
        │   │   ├── RadioProvider.tsx          #   Persistent global audio player & context
        │   │   ├── LiteYouTubeEmbed.tsx       #   Fast 3G thumbnail facade for YouTube
        │   │   ├── ConnectionCardForm.tsx     #   Public prayer & connection form
        │   │   └── GivingForm.tsx             #   Interactive TZS giving checkout form
        │   └── admin/                         # ★ Custom Admin Dashboard components
        │       ├── SuccessChapelDashboard.tsx #   Server component (live DB counts + RBAC)
        │       ├── DashboardClientWorkspace.tsx # Live search + KPIs + mobile tab bar
        │       ├── DashboardBanner.tsx        #   Blue hero banner + gold pill + search
        │       ├── DashboardSection.tsx       #   Editorial serif section wrapper
        │       ├── DashboardCard.tsx          #   Left-edge accented card + (+) quick-create
        │       ├── dashboardConfig.ts         #   Single source of truth for all CMS cards
        │       ├── SidebarBrand.tsx           #   Logo + Workspace header in sidebar
        │       └── AdminLogo.tsx / AdminIcon.tsx
        └── scripts/
            └── seed-church.ts                 # Idempotent bilingual demo seed script
```

---

## 3. Day-1 Developer Walkthrough (Start Here)

Follow these 5 steps to go from a fresh clone to editing code in under 5 minutes:

### Step 1: Clone & Configure Environment
```bash
git clone https://github.com/wolinet-renatus/success-chapel-website.git
cd success-chapel-website/web
cp .env.example .env
```

### Step 2: Start the Docker Stack
```bash
docker compose up -d
```
- **PostgreSQL 16** runs on host port `5439` (container port `5432`).
- **Next.js + Payload** runs on http://localhost:3000.

### Step 3: Seed Bilingual Demo Data & Accounts
```bash
docker exec success-chapel-web ./node_modules/.bin/tsx src/scripts/seed-church.ts
```
This creates:
- **Admin:** `admin@successchapel.or.tz` / `SuccessChapel@2026`
- **Editor:** `media@successchapel.or.tz` / `EditorChapel@2026`
- All 6+ Tanzanian photos in Media, plus English & Kiswahili demo content for `ChurchSettings`, `RadioSettings`, `ChurchBranches`, `Ministries`, `Sermons`, and `Events`.

### Step 4: Verify Both Portals
- Public Website (EN): http://localhost:3000
- Public Website (SW): http://localhost:3000/?lang=sw
- CMS Admin Dashboard: http://localhost:3000/admin

### Step 5: Essential Daily Commands
```bash
# After editing any collection or global schema:
docker exec success-chapel-web pnpm generate:types

# After adding or renaming any admin component in payload.config.ts:
docker exec success-chapel-web pnpm generate:importmap

# TypeScript check before opening a PR:
docker exec success-chapel-web ./node_modules/.bin/tsc --noEmit

# Restart dev container if you created brand-new route folders:
docker compose restart web
```

---

## 4. "Where Do I Edit...?" Quick Lookup Table

| If you want to change... | Open this file |
| :--- | :--- |
| **Brand colors, sidebar look, or admin card styles** | `web/src/app/(payload)/custom.scss` |
| **Dashboard cards, order, or accent colors** | `web/src/components/admin/dashboardConfig.ts` |
| **Dashboard live statistics or RBAC filtering** | `web/src/components/admin/SuccessChapelDashboard.tsx` |
| **Hero slides & above-the-fold CTAs** | `web/src/components/church/HeroSlider.tsx` |
| **Persistent radio player behavior** | `web/src/components/church/RadioProvider.tsx` |
| **Top navigation, language switcher, or Login button** | `web/src/components/church/ChurchHeader.tsx` |
| **Online giving channels / payment gateway hookup** | `web/src/app/(frontend)/next/give/route.ts` & `GivingForm.tsx` |
| **YouTube automatic sermon sync** | `web/src/app/(frontend)/next/youtube-sync/route.ts` |
| **Staff roles & permissions (`admin`/`editor`/`author`)** | `web/src/access/roles.ts` & `web/src/collections/*.ts` |
| **Database backup / restore automation** | `web/scripts/backup-db.sh` & `web/scripts/restore-db.sh` |

---

## 5. Official Brand Color Tokens

Always reuse the centralised CSS variables (never invent random colors):

| Token | Hex | Intended Use |
| :--- | :--- | :--- |
| `--scc-blue-deep` | `#0B5190` | Primary brand color, headings, active nav, primary actions |
| `--scc-blue-globe` | `#3086BA` | Secondary accents, Media & Ministry cards, links |
| `--scc-red` | `#ED2027` | Sensitive modules (Prayer Requests, Giving Records) & alerts |
| `--scc-gold` | `#F7E31D` | Sparingly for badges, active highlights, featured tags |
| `--scc-flame` | `#ED8D37` | Events & Announcements highlights |
| `--scc-silver` | `#B8BCC1` | Subtle dividers, neutral borders, secondary metadata |
| `--scc-white` | `#FFFFFF` | Dominant surface for cards, sidebar, and header |

---

## 6. Database Schema Changes & Automatic Live Sync

Success Chapel runs **two complementary database sync layers** so adding new fields works automatically like Spring Boot (`ddl-auto=update`) while still supporting formal migrations when needed:

### 1. Automatic Additive Schema Sync (Zero Extra Commands)
When you add any of the following in `web/src/collections/*.ts` or `web/src/globals/*.ts` and push/merge to `main`:
- New fields (`text`, `number`, `checkbox`, `date`, `richText`, `relationship`, `upload`, `select`, `localized`, `array`, `blocks`)
- New options added to an existing `select` / `radio` field
- Brand-new Collections or Globals (including `_locales`, `_rels`, and `payload_locked_documents_rels` columns)
- New indexes or foreign keys

**What happens automatically:**
- **Locally (`pnpm dev`):** Payload's Postgres adapter pushes schema changes automatically on startup.
- **On Live Server (`scw.wolinet.com`, `NODE_ENV=production`):** On container startup, `syncDatabaseOnInit` (`web/src/utilities/syncDatabaseOnInit.ts`) acquires a PostgreSQL advisory lock, introspects the live schema, and applies all **non-destructive additive DDL statements** (`CREATE TYPE`, `ALTER TYPE ... ADD VALUE IF NOT EXISTS`, `CREATE TABLE IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN`, `ADD CONSTRAINT`, `CREATE INDEX IF NOT EXISTS`).
- Existing live data is **never** dropped or truncated. If a newly added `required: true` column has no `defaultValue` on a table that already contains rows, `NOT NULL` is relaxed safely at the DB level so existing rows remain intact.
- Remember to regenerate TypeScript types after schema edits:
  ```bash
  pnpm generate:types
  ```

### 2. Explicit Payload Migrations (For Column Renames, Backfills & Drops)
If you ever need to **rename** a column while preserving existing data, change a column's SQL type, backfill values, or intentionally drop an obsolete column/table:
```bash
cd web
pnpm migrate:create describe_your_change
```
Commit the generated files under `web/src/migrations/` (including the updated `web/src/migrations/index.ts`). On deployment, `syncDatabaseOnInit` executes unapplied explicit migrations non-interactively inside a database transaction **before** running additive schema sync.
