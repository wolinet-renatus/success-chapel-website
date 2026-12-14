# Success Chapel Website & CMS Platform — Progress Report & Client Confirmation Request

**To:** Office of the Senior Pastor (Rev. Dr. Sako Mayrick) & Success Chapel Website Committee  
**Client:** Success of Christ Church (Success Chapel) — Nzinje Zuzu, Dodoma, Tanzania  
**Project:** Design, Development, Hosting & Launch of `www.successchapel.or.tz`  
**Staging Preview URL:** `https://scw.wolinet.com/`  
**CMS Administration URL:** `https://scw.wolinet.com/admin`  
**Date:** December 14, 2026  

---

## 1. Executive Summary

The new **Success Chapel Website and Custom Node.js Content Management System (CMS)** is now **built and live on our staging environment (`https://scw.wolinet.com/`)** for User Acceptance Testing (UAT) by church leadership and staff prior to final launch on `www.successchapel.or.tz`.

Every major requirement in the **Terms of Reference (ToR — Version 1.0, Sections 3–7 & Annexures A–G)** has been implemented on a modern, secure **Next.js + Payload CMS (Node.js) + PostgreSQL** platform. All legitimate church content has been rescued and migrated from the compromised legacy WordPress site (with all malicious casino spam and template filler removed) so that **100% of menus, pages, sermons, events, branches, and church details are managed directly from the CMS dashboard without needing a developer**.

---

## 2. Live Staging Access for Church Testing (UAT)

- **Public Website (English):** `https://scw.wolinet.com/`
- **Public Website (Kiswahili):** `https://scw.wolinet.com/?lang=sw`
- **CMS Admin Dashboard:** `https://scw.wolinet.com/admin`

For convenience during staging evaluation, **One-Click Test Sign-In** buttons are enabled on the staging login page (`https://scw.wolinet.com/admin/login`) so leadership can test all three ToR staff roles immediately *(these demo buttons are automatically disabled on the live production domain `www.successchapel.or.tz`)*:

| Role | Email | Password | Permissions |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@successchapel.or.tz` | `SuccessChapel@2026` | Full CMS control, Giving Records, Users & Church/Radio Settings |
| **Editor** | `media@successchapel.or.tz` | `EditorChapel@2026` | Sermons, Events, Ministries, Announcements & Media (Giving hidden) |
| **Author** | `author@successchapel.or.tz` | `AuthorChapel@2026` | Draft content creation & announcements |

---

## 3. Summary of Completed Work (Mapped to the ToR)

| ToR Reference | Deliverable / Module | Status | Summary of Implementation |
| :--- | :--- | :--- | :--- |
| **Sec. 4.1, 6.3, A.1** | **Mobile-First Homepage & Brand Identity** | **Completed** | Styled strictly using the official **Success of Christ Church (SCC) logo** and extracted brand palette (`#0B5190`, `#3086BA`, `#ED2027`, `#F7E31D`, `#ED8D37`, `#B8BCC1`, `#FFFFFF`). Includes full-width navigation, photographic hero slider, service times, live banner, and quick actions (*Watch Live, Listen Live, Plan Your Visit, Give*). |
| **Sec. 4.4, A.1** | **Senior Pastor's Welcome** | **Completed** | Dedicated homepage & About section for **Rev. Dr. Sako Mayrick**, supporting both written greeting and embedded welcome video managed in CMS `Church Settings`. |
| **Sec. 4.2, A.2** | **Sermon Library & YouTube Integration** | **Completed** | Searchable `/sermons` archive with topic filters, click-to-load YouTube embeds, Scripture references, downloadable PDF notes support, and automatic YouTube channel sync (`@rev.dr.sakomayrick4464`). |
| **Sec. 4.3, A.2** | **Success Online Radio (24/7 Persistent Player)** | **Completed** | Site-wide persistent audio bar that keeps playing across page transitions, plus dedicated `/radio` schedule page linked to `onlineradiobox.com/tz/success`. |
| **Sec. 4.6, A.1** | **Events Calendar & Announcements** | **Completed** | Interactive homepage events slider and `/events` calendar with Google Calendar reminders, WhatsApp sharing, and seeded recurring church programs (*Morning Star Prayer, Healing Schools, Success Youth Series*). |
| **Sec. 3.4, A.3** | **Content Migration (About, Faith & Legal Status)** | **Completed** | Rescued and migrated clean content from `successchapel.or.tz` into `/about` and CMS `Church Settings`: Church Story & Governance (`CAP. 337`, Reg. No. `22292`, CPCT), Vision (`3 John 1:2`), Mission, all **12 Pillars of Faith**, **Statement of Faith**, and **Legal Status & 9 Ministry Objectives**. |
| **Sec. A.3** | **Campuses / Branches & Ministries** | **Completed** | Multi-branch structure configured for **Dodoma HQ (Nzinje Zuzu)**, **Dar es Salaam (Majumba Sita, Opposite Airwing along Nyerere Road)**, and **2027 Expansion Campuses (Mbeya, Arusha, Mwanza)**, plus tile-based Ministries (*Adults, Youth, Children, Women, Men*). |
| **Sec. A.3** | **Community, Prayer Requests & Testimonies** | **Completed** | Dedicated `/community` page with ministries directory, moderated testimonies, and confidential **Prayer Request & Connection Card** form delivered directly to CMS with role-restricted access. |
| **Sec. 4.5, A.3** | **Online Giving Module & Kingdom Projects** | **Ready for Gateway API** | Two-tap `/give` page featuring Mobile Money (*M-Pesa, Mixx by Yas, Airtel Money*), Card (*Visa/Mastercard*), Direct Bank Transfer details, and rescued Kingdom Projects (*100 Million to Jesus 2030*, *City of God Project 2026 & Prayer House*, *Empower Staff & Missionaries*). Awaits church selection of live payment gateway (see Section 4.1). |
| **Sec. 3.3, A.1** | **Bilingual Support (English & Kiswahili)** | **Completed** | Full **EN / SW** language switcher across Header, Footer, Homepage, About, Community, Sermons, Events, Radio, and Give — all editable per language in the CMS. |
| **Sec. 3.5, A.4** | **Custom CMS Admin Dashboard & RBAC** | **Completed** | Executive Success Chapel Admin Dashboard with live database statistics, role-based access control (`Admin`, `Editor`, `Author`), isolated Dockerized PostgreSQL 16 database, HTTPS/SSL, automated CI/CD deployment, and tested database backup/restore scripts. |

---

## 4. Confirmations & Inputs Required from Success Chapel Leadership

To complete final integration and prepare for production launch on **`www.successchapel.or.tz`**, we kindly request written confirmation and the following items (per **ToR Annexure C & Annexure F**):

### 4.1 Online Giving Payment Gateway Approval (Action Required)
Please confirm which Tanzanian payment gateway Success Chapel approves for live mobile money (*M-Pesa, Mixx by Yas, Airtel Money*) and card (*Visa/Mastercard*) giving:

| Feature | Option 1: **Pesapal** | Option 2: **Selcom** |
| :--- | :--- | :--- |
| **Onboarding Cost** | **Free onboarding** (no upfront deposit required) | Requires an onboarding deposit of **TZS 1,500,000** |
| **Payment Channels** | M-Pesa, Mixx by Yas, Airtel Money, Visa, Mastercard | M-Pesa, Mixx by Yas, Airtel Money, Visa, Mastercard |
| **Payout / Settlement** | **Manual approval required** — does not support automatic bank payouts; church finance logs into the Pesapal portal to approve/initiate withdrawals | **Automatic payout & withdrawal** — funds settle and withdraw automatically to the church bank account without manual approval |
| **Best Fit** | Lowest upfront cost to go live quickly | Automated hands-free treasury settlement for higher giving volume |

> **Decision Needed:** Please confirm whether you prefer **Option 1 (Pesapal)** or **Option 2 (Selcom)** so we can initiate merchant KYC documentation and connect the live API keys.

---

### 4.2 Official Church Content, Photography & Media Assets (ToR Annexure C)
The staging site currently uses realistic demo photography and rescued legacy text. Please share any official church assets you would like published before launch:

1. **Photography (10–20 high-resolution photos):**
   - Official portrait of **Rev. Dr. Sako Mayrick** (for Pastor's Welcome & About page).
   - Real photos of **Dodoma HQ (Nzinje Zuzu)** & **Dar es Salaam (Majumba Sita)** worship services, congregation, sanctuary, and exterior.
   - Ministry photos for **Adults, Youth, Children's Church, Women, and Men**, plus recent community outreach / events.
2. **Pastor's Welcome Video (Optional / Recommended):**
   - A 60–120 second landscape welcome video from Rev. Dr. Sako Mayrick (YouTube link or video file).
3. **Direct Bank Transfer Details (for `/give` page):**
   - Bank Name, Account Name, Account Number, Branch Name, and SWIFT/BIC code (for diaspora/international partners).
4. **Official Contacts & Digital Channels (ToR Annexure F):**
   - Official Church Office **Phone & WhatsApp** numbers (Dodoma HQ and Dar es Salaam branch).
   - Official Church **Email address** (for prayer request & connection card notifications).
   - Exact **Google Maps pin links** for Dodoma HQ (Nzinje Zuzu) and Dar es Salaam (Majumba Sita).
   - Official **Facebook, Instagram, TikTok, and X** handles/URLs.
   - Exact **Wednesday, Friday, and Sunday service times** for both Dodoma HQ and Dar es Salaam.
5. **Success Online Radio & Sermons:**
   - Direct audio stream URL (Icecast / Shoutcast / AzuraCast / Zeno direct stream link) for instant in-browser playback + weekly broadcast schedule.
   - Any specific **recent YouTube sermon links** or **downloadable PDF sermon notes** to feature at launch.
6. **Content & Translation Review:**
   - Please review the English and Kiswahili text on `https://scw.wolinet.com/` (especially `/about`, `/community`, and `/give`) and confirm any edits or additions.

---

### 4.3 Production Cutover & Training Schedule (ToR Sections 7 & 9)
Once the items above are confirmed and staging UAT is signed off:
1. **Live Payment Gateway & Email Notifications** will be wired and tested.
2. **DNS Cutover** will point `www.successchapel.or.tz` to the new hardened production server with SSL, WAF, 2FA, and automated off-site backups.
3. **Staff Training & Handover:** Please nominate the **2 church staff focal persons** and confirm a preferred date for the half-day CMS training session (in Dodoma or via video call).

---

*Prepared for review and sign-off by Success of Christ Church (Success Chapel) Leadership.*
