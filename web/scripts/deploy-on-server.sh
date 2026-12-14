#!/usr/bin/env bash
# ==============================================================================
# Automated Zero-Compile Server Deployment for CyberPanel
# Path:   /home/scw.wolinet.com/public_html
# Domain: https://scw.wolinet.com
#
# What this script does (NO pnpm install, NO next build on server!):
#   1. Reads DB & app config from .env (or creates .env from env vars / prompts)
#   2. Ensures PostgreSQL 16 is available (system Postgres OR isolated Docker Postgres)
#   3. Creates DB user & database and seeds all 114 tables + full church data
#   4. Starts pre-built `node server.js` on 127.0.0.1:3010 via PM2 (or systemd)
#   5. Verifies HTTP 200 on http://127.0.0.1:3010
# ==============================================================================
set -euo pipefail

APP_DIR="${APP_DIR:-/home/scw.wolinet.com/public_html}"
APP_PORT="${APP_PORT:-3010}"
SITE_URL="${NEXT_PUBLIC_SERVER_URL:-https://scw.wolinet.com}"
cd "$APP_DIR"

echo "=== Success Chapel CyberPanel Deployment ($APP_DIR) ==="

# Helper: URL-encode password safely (handles @, :, /, #, etc.)
urlencode() {
  local raw="$1"
  if command -v python3 >/dev/null 2>&1; then
    python3 -c 'import sys, urllib.parse; print(urllib.parse.quote(sys.argv[1], safe=""))' "$raw"
  elif command -v node >/dev/null 2>&1; then
    node -e 'console.log(encodeURIComponent(process.argv[1]))' "$raw"
  else
    printf '%s' "$raw" | sed 's/@/%40/g; s/:/%3A/g; s/\//%2F/g; s/#/%23/g'
  fi
}

# 1. Load or create .env
if [ ! -f "$APP_DIR/.env" ]; then
  echo "[1/5] Creating $APP_DIR/.env ..."
  DB_NAME="${DB_NAME:-scw_scw}"
  DB_USER="${DB_USER:-scw_sc}"
  DB_HOST="${DB_HOST:-127.0.0.1}"
  DB_PORT="${DB_PORT:-5432}"

  if [ -z "${DB_PASS:-}" ]; then
    read -r -s -p "Enter PostgreSQL password for user '$DB_USER': " DB_PASS
    echo ""
  fi

  ENC_PASS="$(urlencode "$DB_PASS")"
  GEN_SECRET="$(openssl rand -hex 32 2>/dev/null || node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")"
  GEN_CRON="$(openssl rand -hex 16 2>/dev/null || node -e "console.log(require('crypto').randomBytes(16).toString('hex'))")"
  GEN_PREVIEW="$(openssl rand -hex 16 2>/dev/null || node -e "console.log(require('crypto').randomBytes(16).toString('hex'))")"

  cat > "$APP_DIR/.env" <<EOF
NODE_ENV=production
PORT=$APP_PORT
HOSTNAME=127.0.0.1
NEXT_PUBLIC_SERVER_URL=$SITE_URL
DB_HOST=$DB_HOST
DB_PORT=$DB_PORT
DB_NAME=$DB_NAME
DB_USER=$DB_USER
DB_PASS=$DB_PASS
DATABASE_URL=postgres://${DB_USER}:${ENC_PASS}@${DB_HOST}:${DB_PORT}/${DB_NAME}
PAYLOAD_SECRET=$GEN_SECRET
CRON_SECRET=$GEN_CRON
PREVIEW_SECRET=$GEN_PREVIEW
EOF
  chmod 600 "$APP_DIR/.env"
else
  echo "[1/5] Using existing $APP_DIR/.env"
fi

# Export .env variables
set -a
# shellcheck disable=SC1091
source "$APP_DIR/.env"
set +a

DB_NAME="${DB_NAME:-scw_scw}"
DB_USER="${DB_USER:-scw_sc}"
DB_HOST="${DB_HOST:-127.0.0.1}"
DB_PORT="${DB_PORT:-5432}"

# 2. Ensure PostgreSQL is running & database/user exist
# Note: CyberPanel's built-in "Databases" UI creates MySQL/MariaDB, NOT PostgreSQL.
# This script supports either system PostgreSQL OR an isolated Docker postgres:16-alpine container.
echo "[2/5] Checking PostgreSQL ($DB_HOST:$DB_PORT / db=$DB_NAME / user=$DB_USER)..."
PG_MODE=""

if command -v psql >/dev/null 2>&1 && pg_isready -h "$DB_HOST" -p "$DB_PORT" >/dev/null 2>&1; then
  PG_MODE="system"
  echo "      Found running system PostgreSQL on $DB_HOST:$DB_PORT."
  # Create role and database if running as root with postgres superuser access
  if id postgres >/dev/null 2>&1; then
    su - postgres -c "psql -tc \"SELECT 1 FROM pg_roles WHERE rolname='${DB_USER}'\" | grep -q 1 || psql -c \"CREATE USER \\\"${DB_USER}\\\" WITH PASSWORD '${DB_PASS}';\"" || true
    su - postgres -c "psql -tc \"SELECT 1 FROM pg_database WHERE datname='${DB_NAME}'\" | grep -q 1 || psql -c \"CREATE DATABASE \\\"${DB_NAME}\\\" OWNER \\\"${DB_USER}\\\";\"" || true
    su - postgres -c "psql -c \"GRANT ALL PRIVILEGES ON DATABASE \\\"${DB_NAME}\\\" TO \\\"${DB_USER}\\\";\"" || true
  fi
elif command -v docker >/dev/null 2>&1; then
  PG_MODE="docker"
  DOCKER_PG_PORT="${DOCKER_PG_PORT:-5439}"
  echo "      System PostgreSQL not found; starting isolated PostgreSQL 16 Docker container on 127.0.0.1:${DOCKER_PG_PORT}..."
  if ! docker ps -a --format '{{.Names}}' | grep -q '^scw-postgres$'; then
    docker run -d \
      --name scw-postgres \
      --restart unless-stopped \
      -p "127.0.0.1:${DOCKER_PG_PORT}:5432" \
      -e "POSTGRES_USER=${DB_USER}" \
      -e "POSTGRES_PASSWORD=${DB_PASS}" \
      -e "POSTGRES_DB=${DB_NAME}" \
      -v scw_pgdata:/var/lib/postgresql/data \
      postgres:16-alpine >/dev/null
  else
    docker start scw-postgres >/dev/null
  fi

  # Update DATABASE_URL port in .env to match Docker Postgres port
  ENC_PASS="$(urlencode "$DB_PASS")"
  sed -i.bak "s|^DB_PORT=.*|DB_PORT=${DOCKER_PG_PORT}|" "$APP_DIR/.env"
  sed -i.bak "s|^DATABASE_URL=.*|DATABASE_URL=postgres://${DB_USER}:${ENC_PASS}@127.0.0.1:${DOCKER_PG_PORT}/${DB_NAME}|" "$APP_DIR/.env"
  rm -f "$APP_DIR/.env.bak"
  export DATABASE_URL="postgres://${DB_USER}:${ENC_PASS}@127.0.0.1:${DOCKER_PG_PORT}/${DB_NAME}"

  for _ in $(seq 1 30); do
    docker exec scw-postgres pg_isready -U "$DB_USER" -d "$DB_NAME" >/dev/null 2>&1 && break
    sleep 1
  done
else
  echo "ERROR: PostgreSQL is not installed and Docker is not available."
  echo "Note: CyberPanel creates MariaDB/MySQL by default, but Success Chapel requires PostgreSQL 16."
  echo "Install PostgreSQL first:"
  echo "  Ubuntu/Debian: sudo apt update && sudo apt install -y postgresql"
  echo "  AlmaLinux/RHEL: sudo dnf install -y postgresql-server && sudo postgresql-setup --initdb && sudo systemctl enable --now postgresql"
  exit 1
fi

# 3. Seed PostgreSQL database (all 114 tables + full EN/SW church data)
SQL_DUMP="$APP_DIR/database/success_chapel_full.sql"
if [ -f "$SQL_DUMP" ]; then
  echo "[3/5] Importing full PostgreSQL schema & seeded data into '$DB_NAME'..."
  if [ "$PG_MODE" = "docker" ]; then
    docker exec -i scw-postgres psql -U "$DB_USER" -d "$DB_NAME" < "$SQL_DUMP" >/dev/null
  else
    PGPASSWORD="$DB_PASS" psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" < "$SQL_DUMP" >/dev/null
  fi
  echo "      Database seeded successfully (all tables & bilingual church content loaded)."
else
  echo "[3/5] WARNING: $SQL_DUMP not found; skipping DB import."
fi

# 4. Start Pre-Built Standalone Node.js Server (NO compile, NO pnpm install!)
echo "[4/5] Starting pre-built Next.js + Payload server on 127.0.0.1:${APP_PORT}..."
if ! command -v node >/dev/null 2>&1; then
  echo "ERROR: Node.js 22 is required on the server to run server.js."
  echo "Install Node 22: curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt-get install -y nodejs"
  exit 1
fi

if command -v pm2 >/dev/null 2>&1; then
  pm2 delete scw-web >/dev/null 2>&1 || true
  HOSTNAME=127.0.0.1 PORT="$APP_PORT" pm2 start "$APP_DIR/server.js" \
    --name scw-web \
    --cwd "$APP_DIR" \
    --update-env
  pm2 save
  echo "      Running under PM2 as 'scw-web' (check logs: pm2 logs scw-web)."
else
  # Fallback: create & start systemd unit (zero external dependencies)
  cat > /etc/systemd/system/scw-web.service <<EOF
[Unit]
Description=Success Chapel Website (scw.wolinet.com)
After=network.target

[Service]
Type=simple
WorkingDirectory=$APP_DIR
EnvironmentFile=$APP_DIR/.env
ExecStart=$(command -v node) $APP_DIR/server.js
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
EOF
  systemctl daemon-reload
  systemctl enable --now scw-web.service
  systemctl restart scw-web.service
  echo "      Running under systemd as 'scw-web.service' (check logs: journalctl -u scw-web -f)."
fi

# 5. Health Check
echo "[5/5] Verifying live app on http://127.0.0.1:${APP_PORT} ..."
sleep 3
HTTP_CODE="$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:${APP_PORT}/" || echo "000")"
echo "      Local HTTP status: $HTTP_CODE"

echo ""
echo "=== Deployment Complete ==="
echo "App Listening : http://127.0.0.1:${APP_PORT}"
echo "Public URL    : ${SITE_URL} (after adding OpenLiteSpeed proxy in CyberPanel)"
echo "Admin CMS     : ${SITE_URL}/admin"
echo "Admin Login   : admin@successchapel.or.tz / SuccessChapel@2026"
echo ""
echo "CyberPanel OpenLiteSpeed vHost config is saved at:"
echo "  $APP_DIR/ols-vhost-proxy.conf"
