#!/usr/bin/env bash
# ==============================================================================
# Automated Zero-Compile Server Deployment for CyberPanel (Docker-First!)
# Path:   /home/scw.wolinet.com/public_html
# Domain: https://scw.wolinet.com
#
# What this script does (NO pnpm install, NO next build, NO host Node upgrade!):
#   1. Reads DB & app config from .env (or creates .env with URL-encoded password)
#   2. Runs PostgreSQL 16 in Docker (scw-postgres) on isolated network `scw-net`
#   3. Seeds all 114 tables + full bilingual church data from success_chapel_full.sql
#   4. Runs pre-built `server.js` in Docker (node:22-slim) bound ONLY to 127.0.0.1:3010
#   5. Verifies HTTP 200 on http://127.0.0.1:3010
# ==============================================================================
set -euo pipefail

APP_DIR="${APP_DIR:-/home/scw.wolinet.com/public_html}"
APP_PORT="${APP_PORT:-3010}"
DOCKER_PG_PORT="${DOCKER_PG_PORT:-5439}"
SITE_URL="${NEXT_PUBLIC_SERVER_URL:-https://scw.wolinet.com}"
cd "$APP_DIR"

echo "=== Success Chapel Zero-Compile CyberPanel Deploy ($APP_DIR) ==="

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

  if [ -z "${DB_PASS:-}" ]; then
    read -r -s -p "Enter PostgreSQL password for user '$DB_USER': " DB_PASS
    echo ""
  fi

  ENC_PASS="$(urlencode "$DB_PASS")"
  GEN_SECRET="$(openssl rand -hex 32)"
  GEN_CRON="$(openssl rand -hex 16)"
  GEN_PREVIEW="$(openssl rand -hex 16)"

  cat > "$APP_DIR/.env" <<EOF
NODE_ENV=production
PORT=3000
HOSTNAME=0.0.0.0
NEXT_PUBLIC_SERVER_URL=$SITE_URL
DB_NAME=$DB_NAME
DB_USER=$DB_USER
DB_PASS=$DB_PASS
DATABASE_URL=postgres://${DB_USER}:${ENC_PASS}@scw-postgres:5432/${DB_NAME}
PAYLOAD_SECRET=$GEN_SECRET
CRON_SECRET=$GEN_CRON
PREVIEW_SECRET=$GEN_PREVIEW
EOF
  chmod 600 "$APP_DIR/.env"
else
  echo "[1/5] Using existing $APP_DIR/.env"
fi

set -a
# shellcheck disable=SC1091
source "$APP_DIR/.env"
set +a

DB_NAME="${DB_NAME:-scw_scw}"
DB_USER="${DB_USER:-scw_sc}"

if ! command -v docker >/dev/null 2>&1; then
  echo "ERROR: Docker is required for zero-compile isolated deployment."
  exit 1
fi

# 2. Create isolated Docker network & start PostgreSQL 16 container
echo "[2/5] Starting isolated PostgreSQL 16 container (scw-postgres)..."
docker network inspect scw-net >/dev/null 2>&1 || docker network create scw-net >/dev/null

if ! docker ps -a --format '{{.Names}}' | grep -q '^scw-postgres$'; then
  docker run -d \
    --name scw-postgres \
    --network scw-net \
    --restart unless-stopped \
    -p "127.0.0.1:${DOCKER_PG_PORT}:5432" \
    -e "POSTGRES_USER=${DB_USER}" \
    -e "POSTGRES_PASSWORD=${DB_PASS}" \
    -e "POSTGRES_DB=${DB_NAME}" \
    -v scw_pgdata:/var/lib/postgresql/data \
    postgres:16-alpine >/dev/null
else
  docker network connect scw-net scw-postgres >/dev/null 2>&1 || true
  docker start scw-postgres >/dev/null
fi

for _ in $(seq 1 30); do
  docker exec scw-postgres pg_isready -U "$DB_USER" -d "$DB_NAME" >/dev/null 2>&1 && break
  sleep 1
done

# 3. Seed PostgreSQL database (all 114 tables + full EN/SW church data)
SQL_DUMP="$APP_DIR/database/success_chapel_full.sql"
if [ -f "$SQL_DUMP" ]; then
  echo "[3/5] Importing full PostgreSQL schema & seeded data into '${DB_NAME}'..."
  docker exec -i scw-postgres psql -U "$DB_USER" -d "$DB_NAME" < "$SQL_DUMP" >/dev/null
  echo "      Database seeded successfully (all tables & bilingual church content loaded)."
else
  echo "[3/5] WARNING: $SQL_DUMP not found; skipping DB import."
fi

# 4. Run Pre-Built Standalone Node 22 Server in Docker (ZERO server compile!)
echo "[4/5] Starting pre-built Next.js + Payload container (scw-web on 127.0.0.1:${APP_PORT})..."
docker rm -f scw-web >/dev/null 2>&1 || true
docker run -d \
  --name scw-web \
  --network scw-net \
  --restart unless-stopped \
  -p "127.0.0.1:${APP_PORT}:3000" \
  --env-file "$APP_DIR/.env" \
  -v "$APP_DIR:/app" \
  -w /app \
  node:22-slim \
  node server.js >/dev/null

# 5. Health Check
echo "[5/5] Verifying live app on http://127.0.0.1:${APP_PORT} ..."
HTTP_CODE="000"
for _ in $(seq 1 15); do
  HTTP_CODE="$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:${APP_PORT}/" || echo "000")"
  [ "$HTTP_CODE" = "200" ] && break
  sleep 2
done
echo "      Local HTTP status: $HTTP_CODE"

if [ "$HTTP_CODE" != "200" ]; then
  echo "      Recent container logs:"
  docker logs --tail 25 scw-web
fi

echo ""
echo "=== Deployment Complete ==="
echo "Container     : scw-web (Node 22) + scw-postgres (PostgreSQL 16)"
echo "App Listening : http://127.0.0.1:${APP_PORT}"
echo "Public URL    : ${SITE_URL} (after adding OpenLiteSpeed proxy in CyberPanel)"
echo "Admin CMS     : ${SITE_URL}/admin"
echo "Admin Login   : admin@successchapel.or.tz / SuccessChapel@2026"
echo "Logs          : docker logs -f scw-web"
