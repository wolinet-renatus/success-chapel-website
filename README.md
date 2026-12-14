# Success Chapel Website & CMS Platform (`www.successchapel.or.tz`)

Official digital ministry platform and Content Management System for **Success of Christ Church (Success Chapel)**, headquartered at Nzinje Zuzu, Dodoma, Tanzania (CAP. 337 Reg. No. 22292 · Member of CPCT).

## Tech Stack
- **Framework & CMS:** Payload CMS 3.96.0 + Next.js 16 (App Router) + TypeScript + Tailwind CSS
- **Database:** PostgreSQL 16 (Dockerized)
- **Containerization:** Docker Compose (development) + Standalone Next.js `Dockerfile` (production VPS / Coolify)
- **Localization:** Built-in English (`en`) & Kiswahili (`sw`) with fallback

## Key Features
- **Public Church Website (`/`):**
  - Photographic Hero Slider with Dodoma, Tanzania worship & ministry photography
  - Senior Pastor's Welcome (**Rev. Dr. Sako Mayrick**)
  - Persistent **Success Online Radio** player (24/7 audio bar that stays playing across page navigations) + `/radio` schedule page
  - Searchable **Sermon Library** (`/sermons`) with topic filters, click-to-load YouTube embeds, and zero-quota YouTube RSS sync (`/next/youtube-sync`)
  - Interactive **Upcoming Events Slider** + `/events` calendar with Google Calendar reminders & WhatsApp sharing
  - **Ministries** (Adults, Youth, Children, Women, Men) & **Branches** (Dodoma HQ, Dar es Salaam, 2027 expansion)
  - **Online Giving** (`/give`) supporting Tanzania Mobile Money (M-Pesa, Mixx by Yas, Airtel Money), Visa/Mastercard, and Bank Transfer fallback
  - Confidential **Connection Card & Prayer Request** submission (`/next/prayer-request`)
- **Custom Success Chapel CMS Admin Dashboard (`/admin`):**
  - Branded with official SCC logo & color system (`#0B5190`, `#3086BA`, `#ED2027`, `#F7E31D`, `#ED8D37`, `#B8BCC1`)
  - Server-side RBAC (`admin`, `editor`, `author`) enforcing confidentiality on `prayer-requests` and `giving-records`
  - Live PostgreSQL KPI stats, real-time CMS search, `+` quick-create buttons, and mobile-first responsive tab bar

## Repository Structure
> **New to this codebase?** Start with the **[Developer Handover: Database Snapshot, Media & One-Command Setup](docs/DEV_HANDOVER_DATABASE_AND_SETUP.md)** (`cd web && ./scripts/dev-bootstrap.sh`) to get the exact same PostgreSQL tables, seeded data, and media locally, plus the **[Developer Guide & Codebase Blueprint](docs/DEVELOPER_GUIDE.md)** for the architecture diagram and file skeleton.

```text
├── docs/
│   ├── DEV_HANDOVER_DATABASE_AND_SETUP.md     # Full PostgreSQL dump, media archive & 1-command dev bootstrap
│   ├── DEVELOPER_GUIDE.md                     # Architecture diagram, skeleton & Day-1 developer guide
│   ├── ANNEXURE_G2_VENDOR_CLARIFICATION_LETTER.md
│   └── PAYLOAD_CMS_SCHEMA_DESIGN.md
├── web/
│   ├── src/
│   │   ├── app/(frontend)/      # Public church website & API routes
│   │   ├── app/(payload)/       # Payload CMS admin & custom.scss theme
│   │   ├── collections/         # ChurchBranches, Sermons, Events, Ministries, PrayerRequests, GivingRecords, etc.
│   │   ├── globals/             # ChurchSettings, RadioSettings, Header, Footer
│   │   ├── components/church/   # HeroSlider, EventsSlider, RadioProvider, GivingForm, Header/Footer
│   │   ├── components/admin/    # SuccessChapelDashboard, DashboardCard, DashboardBanner, SidebarBrand
│   │   └── scripts/             # Bilingual demo seed script (seed-church.ts)
│   ├── scripts/                 # PostgreSQL off-site backup & restore scripts
│   ├── docker-compose.yml       # PostgreSQL 16 + Payload/Next.js dev stack
│   └── Dockerfile               # Production standalone container build
└── TOR FOR DEVELOPMENT AND HOSTING OF SUCCESS CHAPEL WEBSITE.md
```

## Quick Start (Docker)
```bash
cd web
cp .env.example .env
docker compose up -d
```

- **Public Website:** http://localhost:3000 (Kiswahili: http://localhost:3000/?lang=sw)
- **CMS Admin Dashboard:** http://localhost:3000/admin

### Seed Bilingual Demo Data (Optional)
```bash
docker exec success-chapel-web ./node_modules/.bin/tsx src/scripts/seed-church.ts
```

### Database Backup & Restore
```bash
cd web
./scripts/backup-db.sh
./scripts/restore-db.sh ./backups/<archive>.sql.gz
```
