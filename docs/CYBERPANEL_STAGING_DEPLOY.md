# CyberPanel Zero-Compile Staging Deployment (`https://scw.wolinet.com`)

Deploy **Success Chapel** to `/home/scw.wolinet.com/public_html` on an existing CyberPanel VPS **without compiling on the server** (no `pnpm install` and no `next build` on the VPS) and **without affecting your other CyberPanel websites**.

---

## Important Note: PostgreSQL vs CyberPanel MySQL

- CyberPanel's built-in **Databases** screen creates **MySQL / MariaDB** databases.
- Success Chapel uses **PostgreSQL 16** (`@payloadcms/db-postgres`).
- The automated server script (`deploy-on-server.sh`) handles this automatically:
  1. If **PostgreSQL** is installed on the VPS, it creates your DB user & database and seeds all **114 tables + bilingual church data**.
  2. If **PostgreSQL** is not installed but **Docker** is available, it spins up a lightweight isolated `postgres:16-alpine` container bound only to `127.0.0.1:5439` with your exact DB name, username, and password, and seeds it automatically.
  3. Passwords containing special characters (such as `@`) are **automatically URL-encoded** (`%40`) in `DATABASE_URL`.

---

## Step 1: Build the Pre-Built Release Locally (on Your Mac)

This compiles Next.js 16 + Payload CMS 3 inside a Linux (`linux/amd64`) Node 22 container on your machine and packages everything — `server.js`, pruned `node_modules`, `.next/static`, `public/media`, and `database/success_chapel_full.sql` — into a single archive:

```bash
cd web
./scripts/build-cyberpanel-release.sh
```

Or build **and upload** directly to your CyberPanel VPS in one step:

```bash
cd web
./scripts/build-cyberpanel-release.sh --upload root@YOUR_VPS_IP
```

Output archive: `web/dist/scw-prebuilt-release.tar.gz` (already `.gitignore`d).

---

## Step 2: Run Zero-Compile Automated Deploy on the CyberPanel VPS

SSH into your CyberPanel VPS and run (passing your DB credentials via environment variables so they are written directly to `/home/scw.wolinet.com/public_html/.env` with `chmod 600` and never stored in Git):

```bash
cd /home/scw.wolinet.com/public_html
tar -xzf scw-prebuilt-release.tar.gz

DB_NAME="scw_scw" \
DB_USER="scw_sc" \
DB_PASS="YOUR_DB_PASSWORD" \
./deploy-on-server.sh
```

What `deploy-on-server.sh` automates:
1. Generates `/home/scw.wolinet.com/public_html/.env` with URL-encoded `DATABASE_URL` and strong random `PAYLOAD_SECRET`, `CRON_SECRET`, and `PREVIEW_SECRET`.
2. Connects to system PostgreSQL (or starts an isolated `scw-postgres` Docker container on `127.0.0.1:5439`), creates the user/database, and imports all **114 tables + seeded EN/SW data** from `database/success_chapel_full.sql`.
3. Starts the pre-built `server.js` on **`127.0.0.1:3010`** using **PM2** (or `systemd` `scw-web.service` if PM2 is not installed) — **zero compilation on the server**.
4. Verifies `http://127.0.0.1:3010/` responds with `HTTP 200`.

---

## Step 3: Enable HTTPS & OpenLiteSpeed Reverse Proxy in CyberPanel

1. In **CyberPanel** → **SSL** → **Manage SSL** → select `scw.wolinet.com` → **Issue SSL**.
2. Go to **Websites** → **List Websites** → **Manage** (`scw.wolinet.com`) → **vHost Conf**, paste the contents of `web/scripts/ols-vhost-proxy.conf`:

```apache
extprocessor scw_app {
  type                    proxy
  address                 127.0.0.1:3010
  maxConns                100
  pcKeepAliveTimeout      60
  initTimeout             60
  retryTimeout            0
  respBuffer              0
}

context / {
  type                    proxy
  handler                 scw_app
  addDefaultCharset       off
  extraHeaders            X-Robots-Tag noindex, nofollow
}
```

3. Click **Save** and **Restart OpenLiteSpeed** (`systemctl restart lsws`).

Open **`https://scw.wolinet.com/`** and **`https://scw.wolinet.com/admin`**!
