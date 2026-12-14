#!/usr/bin/env sh
# One-command developer bootstrap for Success Chapel Website (Payload CMS 3 + Next.js 16 + PostgreSQL 16)
# Usage (from /web directory): ./scripts/dev-bootstrap.sh

set -eu

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
WEB_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$WEB_DIR"

echo "=== Success Chapel Developer Bootstrap ==="

# 1. Create .env if missing
if [ ! -f .env ]; then
  echo "[1/5] Creating web/.env from web/.env.example..."
  cp .env.example .env
else
  echo "[1/5] web/.env already exists (keeping current values)."
fi

# 2. Extract matching uploaded media files if public/media is missing or empty
if [ -f database/media-uploads.tar.gz ]; then
  if [ ! -d public/media ] || [ -z "$(ls -A public/media 2>/dev/null || true)" ]; then
    echo "[2/5] Extracting uploaded media assets to web/public/media/..."
    mkdir -p public
    tar -xzf database/media-uploads.tar.gz -C public
  else
    echo "[2/5] web/public/media/ already populated."
  fi
fi

# 3. Start PostgreSQL + Web containers
echo "[3/5] Starting Docker containers (postgres + web)..."
docker compose up -d

# 4. Wait for PostgreSQL health
echo "[4/5] Waiting for PostgreSQL (success-chapel-postgres) to be ready..."
TRIES=0
until docker exec success-chapel-postgres pg_isready -U postgres -d success_chapel >/dev/null 2>&1; do
  TRIES=$((TRIES + 1))
  if [ "$TRIES" -ge 30 ]; then
    echo "ERROR: PostgreSQL did not become ready in time."
    exit 1
  fi
  sleep 2
done

# 5. Restore full schema + seeded data snapshot
if [ -f database/success_chapel_full.sql ]; then
  echo "[5/5] Restoring full PostgreSQL schema & data snapshot..."
  ./scripts/restore-db.sh ./database/success_chapel_full.sql >/dev/null
  docker compose restart web
else
  echo "[5/5] No SQL snapshot found; running TypeScript seed scripts instead..."
  docker exec success-chapel-web ./node_modules/.bin/tsx src/scripts/seed-church.ts
  docker exec success-chapel-web ./node_modules/.bin/tsx src/scripts/seed-extracted-content.ts
fi

echo ""
echo "=== Setup Complete ==="
echo "Public Website : http://localhost:3000"
echo "Swahili Site   : http://localhost:3000/?lang=sw"
echo "CMS Admin      : http://localhost:3000/admin"
echo "Admin Login    : admin@successchapel.or.tz / SuccessChapel@2026"
echo "Editor Login   : media@successchapel.or.tz / EditorChapel@2026"
echo "PostgreSQL     : postgres://postgres:postgres@127.0.0.1:5439/success_chapel"
