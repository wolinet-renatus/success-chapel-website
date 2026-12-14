#!/usr/bin/env bash
# ==============================================================================
# Build Pre-Built Standalone Release Bundle for CyberPanel (ZERO server compile)
# Target: /home/scw.wolinet.com/public_html  (https://scw.wolinet.com)
#
# Usage (from web/ directory on your Mac/dev machine):
#   ./scripts/build-cyberpanel-release.sh
#
# Optional auto-upload via SCP:
#   ./scripts/build-cyberpanel-release.sh --upload root@YOUR_VPS_IP
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
WEB_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$WEB_DIR"

SITE_URL="${NEXT_PUBLIC_SERVER_URL:-https://scw.wolinet.com}"
PLATFORM="${BUILD_PLATFORM:-linux/amd64}"
OUT_DIR="$WEB_DIR/dist"
BUNDLE_PATH="$OUT_DIR/scw-prebuilt-release.tar.gz"
UPLOAD_TARGET=""

if [ "${1:-}" = "--upload" ] && [ -n "${2:-}" ]; then
  UPLOAD_TARGET="$2"
fi

echo "=== Building Pre-Built Release for $SITE_URL ($PLATFORM) ==="
mkdir -p "$OUT_DIR"

# 1. Refresh the PostgreSQL SQL snapshot if local Postgres container is running
if docker ps --format '{{.Names}}' 2>/dev/null | grep -q '^success-chapel-postgres$'; then
  echo "[1/4] Refreshing database/success_chapel_full.sql from local PostgreSQL..."
  mkdir -p database
  docker exec success-chapel-postgres pg_dump -U postgres -d success_chapel \
    --clean --if-exists --no-owner --no-privileges \
    --exclude-table-data=public.users_sessions \
    > database/success_chapel_full.sql
else
  echo "[1/4] Using existing database/success_chapel_full.sql"
fi

# 2. Build standalone Next.js + Payload inside Linux container (so native sharp binaries match VPS)
echo "[2/4] Compiling standalone Next.js production bundle locally ($PLATFORM)..."
docker run --rm --platform "$PLATFORM" \
  -v "$WEB_DIR":/app \
  -w /app \
  -e NODE_ENV=production \
  -e NEXT_TELEMETRY_DISABLED=1 \
  -e NEXT_PUBLIC_SERVER_URL="$SITE_URL" \
  -e PAYLOAD_SECRET="build-time-placeholder-overridden-at-runtime" \
  -e DATABASE_URL="postgres://placeholder:placeholder@127.0.0.1:5432/placeholder" \
  -e NODE_OPTIONS="--max-old-space-size=4096 --no-deprecation" \
  node:22-slim \
  bash -lc '
    set -euo pipefail
    corepack enable
    corepack prepare pnpm@10.12.4 --activate
    pnpm install --frozen-lockfile
    pnpm build
  '

# 3. Assemble self-contained pre-built release directory (NO source code, NO build tools needed on VPS)
echo "[3/4] Packaging pre-built release archive..."
STAGE_DIR="$(mktemp -d)"
trap 'rm -rf "$STAGE_DIR"' EXIT

cp -R .next/standalone/. "$STAGE_DIR/"
mkdir -p "$STAGE_DIR/.next/static" "$STAGE_DIR/public" "$STAGE_DIR/database"
cp -R .next/static/. "$STAGE_DIR/.next/static/"
cp -R public/. "$STAGE_DIR/public/"

# Ensure uploaded media is included
if [ -f database/media-uploads.tar.gz ] && [ ! -d "$STAGE_DIR/public/media" ]; then
  tar -xzf database/media-uploads.tar.gz -C "$STAGE_DIR/public"
fi

cp database/success_chapel_full.sql "$STAGE_DIR/database/success_chapel_full.sql"
cp scripts/deploy-on-server.sh "$STAGE_DIR/deploy-on-server.sh"
cp scripts/ols-vhost-proxy.conf "$STAGE_DIR/ols-vhost-proxy.conf"
chmod +x "$STAGE_DIR/deploy-on-server.sh"

tar -czf "$BUNDLE_PATH" -C "$STAGE_DIR" .
SIZE="$(ls -lh "$BUNDLE_PATH" | awk '{print $5}')"
echo "[4/4] Built pre-built release: $BUNDLE_PATH ($SIZE)"

# 4. Optional SCP upload to /home/scw.wolinet.com/public_html
if [ -n "$UPLOAD_TARGET" ]; then
  echo "Uploading release to $UPLOAD_TARGET:/home/scw.wolinet.com/public_html/..."
  scp "$BUNDLE_PATH" "$UPLOAD_TARGET:/home/scw.wolinet.com/public_html/scw-prebuilt-release.tar.gz"
  echo "Upload complete! Now SSH into the VPS and run:"
  echo "  cd /home/scw.wolinet.com/public_html && tar -xzf scw-prebuilt-release.tar.gz && ./deploy-on-server.sh"
else
  echo ""
  echo "Next step — upload and deploy (ZERO compilation on server):"
  echo "  scp $BUNDLE_PATH root@YOUR_VPS_IP:/home/scw.wolinet.com/public_html/"
  echo "  ssh root@YOUR_VPS_IP 'cd /home/scw.wolinet.com/public_html && tar -xzf scw-prebuilt-release.tar.gz && ./deploy-on-server.sh'"
fi
