# Success Chapel Website — Payload CMS 3 Architecture & Schema Design

This document translates the **Success Chapel Terms of Reference (ToR v1.0)** into a concrete **Payload CMS 3 + Next.js (App Router) + PostgreSQL** data model, RBAC security policy, and integration blueprint designed to run cleanly within the **TZS 300,000/year (~$10/mo)** hosting budget.

---

## 1. High-Level Architecture

```
                         ┌─────────────────────────────────┐
  Visitors (Mobile 3G/4G)│      Cloudflare Free Tier       │
  ──────────────────────►│  DNS · SSL · WAF · CDN · Cache  │
                         └────────────────┬────────────────┘
                                          │ HTTPS
                         ┌────────────────▼────────────────┐
                         │  Single VPS (4GB RAM + Coolify) │
                         │  ┌───────────────────────────┐  │
                         │  │  Next.js + Payload CMS 3  │  │
                         │  │  • Public Site (App Rtr)  │  │
                         │  │  • Persistent Radio Bar   │  │
                         │  │  • Admin Panel (/admin)   │  │
                         │  │  • REST + Local API       │  │
                         │  └─────────────┬─────────────┘  │
                         │                │                │
                         │  ┌─────────────▼─────────────┐  │
                         │  │       PostgreSQL 16       │  │
                         │  └─────────────┬─────────────┘  │
                         └────────────────┼────────────────┘
                                          │ Daily pg_dump / Weekly Media
                         ┌────────────────▼────────────────┐
                         │  Cloudflare R2 / Backblaze B2   │
                         │  (Off-site Encrypted Backups)   │
                         └─────────────────────────────────┘
```

### Key Architectural Decisions
- **Single-app deployment:** Payload 3 embeds directly inside Next.js, cutting hosting RAM and maintenance overhead in half compared to Strapi + Next.js.
- **Built-in Localization:** `locales: ['en', 'sw']`, `defaultLocale: 'en'`, `fallback: true`. Launch in English immediately and phase in Kiswahili translations without schema changes.
- **Persistent Radio Player:** Mounted in Next.js root `app/layout.tsx` via a client-side `RadioProvider` so audio never stops when navigating between pages.
- **Security Hardening:** Cloudflare WAF + Cloudflare Turnstile on all public forms + Payload `maxLoginAttempts` + TOTP 2FA on `Users` + least-privilege RBAC.

---

## 2. Role-Based Access Control (RBAC — ToR A.4)

| Role | Scope & Permissions |
|---|---|
| `admin` | Full system access: Users, ChurchSettings, RadioSettings, GivingRecords (view/export), confidential PrayerRequests, delete permissions, backups/config. |
| `editor` | Create, edit, and publish Pages, Sermons, Events, Ministries, Announcements, Branches, Media; moderate Testimonies; view non-confidential PrayerRequests. Cannot manage users or view GivingRecords. |
| `author` | Create and edit own draft Sermons, Events, Announcements, and Media. Cannot publish directly without Editor/Admin approval or access submissions. |

---

## 3. Payload Collections

### 3.1 `users` (Auth + RBAC + 2FA)
- `name` (text, required)
- `email` (email, unique, auth)
- `role` (select: `admin` | `editor` | `author`, default: `author`, saveToJWT: true)
- `phone` (text)
- `twoFactorEnabled` (checkbox, default: false — paired with TOTP plugin)
- Auth config: `maxLoginAttempts: 5`, `lockTime: 600_000` (10 min lockout)

### 3.2 `church-branches` (Campuses / Branches — ToR A.3)
Supports Dodoma HQ (Nzinje Zuzu), Dar es Salaam (active), and planned 2027 branches (Mbeya, Arusha, Mwanza).
- `name` (text, localized, required) — e.g. "Dodoma Headquarters (Nzinje Zuzu)"
- `slug` (text, unique, required)
- `status` (select: `headquarters` | `active` | `planned`)
- `address` (textarea, localized, required)
- `city` (text, required)
- `googleMapsUrl` (text)
- `googleMapsEmbedUrl` (text)
- `serviceTimes` (array): `{ day, time, label (localized) }`
- `phone` (text), `whatsapp` (text), `email` (email)
- `campusPastor` (text)
- `heroImage` (upload -> `media`)

### 3.3 `sermons` (YouTube Archive & Notes — ToR 4.2, A.2)
- `title` (text, localized, required)
- `slug` (text, unique)
- `youtubeVideoId` (text, required, unique) — e.g. extracted from `youtube.com/@rev.dr.sakomayrick4464`
- `speaker` (text, default: "Rev. Dr. Sako Mayrick", required)
- `preachedDate` (date, required, indexed)
- `scriptureReference` (text) — e.g. "Luke 9:23"
- `topics` (select / relationship, hasMany) — e.g. Faith, Family, Finance, Healing, Worship
- `series` (text)
- `language` (select: `en` | `sw` | `bilingual`)
- `summary` (textarea, localized)
- `notesPdf` (upload -> `media`, optional downloadable PDF notes)
- `audioUrl` (text, optional for podcast feed)
- `featured` (checkbox)

### 3.4 `events` (Calendar & Homepage Cards — ToR A.1, A.3)
- `title` (text, localized, required)
- `slug` (text, unique)
- `startDate` (date with time, required, indexed)
- `endDate` (date with time)
- `branch` (relationship -> `church-branches`)
- `locationText` (text, localized)
- `description` (richText, localized)
- `coverImage` (upload -> `media`)
- `registrationUrl` (text, optional)
- `isFeatured` (checkbox — surfaces on homepage 3–4 event strip)

### 3.5 `ministries` (Cornerstone Houston Tile Pattern — ToR 6.1, A.3)
- `name` (text, localized, required) — Adults, Youth, Children, Women, Men
- `slug` (text, unique)
- `shortSummary` (textarea, localized)
- `description` (richText, localized)
- `leaderName` (text)
- `meetingSchedule` (text, localized)
- `coverImage` (upload -> `media`)
- `sortOrder` (number)

### 3.6 `announcements` (Homepage Notices — ToR A.1)
- `title` (text, localized, required)
- `body` (richText, localized)
- `priority` (select: `normal` | `urgent`)
- `branch` (relationship -> `church-branches`, optional — blank means all branches)
- `publishAt` (date)
- `expiresAt` (date)

### 3.7 `prayer-requests` (Confidential Community Submissions — ToR A.3, Sec. 11)
- `fullName` (text, optional if anonymous)
- `contactInfo` (text — phone/WhatsApp/email, optional)
- `request` (textarea, required)
- `isConfidential` (checkbox, default: true — restricts read access to `admin` role only)
- `branch` (relationship -> `church-branches`, optional)
- `status` (select: `new` | `prayed` | `archived`, default: `new`)
- **Hook:** `afterChange` sends email notification to monitored church prayer inbox (via Resend/Brevo) without exposing full confidential text if configured for admin-only portal review.

### 3.8 `testimonies` (Moderated Submissions — ToR A.3)
- `authorName` (text, required)
- `contactEmail` (email, admin-only)
- `title` (text, localized)
- `story` (textarea, localized, required)
- `moderationStatus` (select: `pending` | `approved` | `rejected`, default: `pending`)
- Public API only reads `moderationStatus === 'approved'`.

### 3.9 `giving-records` (Payment Reconciliation — ToR 4.5, Sec. 11)
- `reference` (text, unique, required — gateway transaction reference)
- `provider` (select: `selcom` | `pesapal` | `clickpesa` | `azampay` | `bank_transfer`)
- `channel` (select: `mpesa` | `mixx_by_yas` | `airtel_money` | `card` | `bank`)
- `amount` (number, required)
- `currency` (select: `TZS` | `USD`, default: `TZS`)
- `frequency` (select: `one_time` | `monthly`)
- `fund` (select: `tithe` | `offering` | `missions` | `building` | `thanksgiving`)
- `donorName` (text), `donorPhone` (text), `donorEmail` (email)
- `status` (select: `pending` | `completed` | `failed` | `refunded`)
- `rawWebhookPayload` (json, admin-only)
- **Access:** Strictly `admin`-only read/export; created/updated only via verified server-side payment gateway webhook routes.

---

## 4. Payload Globals (Singleton Settings)

### 4.1 `radio-settings` (Success Online Radio — ToR 4.3)
- `stationName` (text, default: "Success Online Radio")
- `streamUrl` (text, required — direct HTTPS Icecast/Shoutcast/Zeno stream URL)
- `onlineRadioBoxUrl` (text, default: "https://onlineradiobox.com/tz/success/")
- `isLive` (checkbox, default: true)
- `tagline` (text, localized)
- `programSchedule` (array): `{ day, timeRange, programName (localized), host }`
- `androidAppUrl` (text), `iosAppUrl` (text)

### 4.2 `church-settings` (Sitewide Identity & Pastor Welcome — ToR 4.1, 4.4, Annexure F)
- `churchName` (text, default: "Success of Christ Church (Success Chapel)")
- `tagline` (text, localized, default: '"All things are possible by faith" — Luke 9:23')
- `pastorWelcome` (group):
  - `pastorName` (text, default: "Rev. Dr. Sako Mayrick")
  - `greetingHeading` (text, localized)
  - `greetingText` (richText, localized)
  - `welcomeVideoUrl` (text — YouTube or hosted MP4)
  - `pastorPhoto` (upload -> `media`)
- `youtubeChannelUrl` (text, default: "https://www.youtube.com/@rev.dr.sakomayrick4464")
- `youtubeChannelId` (text — for RSS feed sync & live detection)
- `isYouTubeLiveOverride` (checkbox — instant manual toggle for "We are LIVE — watch now" banner)
- `liveStreamUrl` (text)
- `bankTransferDetails` (group): `{ bankName, accountName, accountNumber, swiftCode, branchName }`
- `socialLinks` (group): `{ facebook, instagram, youtube, whatsapp, tiktok }`
- `primaryContact` (group): `{ phone, whatsappNumber, email, address }`

---

## 5. Implementation Notes for ToR Compliance
1. **YouTube Sync (Zero Quota):** A lightweight Next.js route/cron reads `https://www.youtube.com/feeds/videos.xml?channel_id=<ID>` every 15 minutes and upserts new videos into `sermons` as drafts/published items so staff barely need to lift a finger.
2. **Fast 3G Performance (<3s):** Use Next.js `<Image>` with `webp/avif` optimization, static generation + On-Demand Revalidation (`revalidatePath` hooks in Payload), and a click-to-load YouTube facade (never eager-load YouTube iframes on the homepage).
3. **Backup Restore Verification:** Document a 1-command `pg_restore` procedure from Cloudflare R2/B2 and run a live restore test onto staging before UAT sign-off (ToR Annexure G.3 Item 6).
