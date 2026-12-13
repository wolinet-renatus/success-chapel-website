#!/usr/bin/env sh
# Tested PostgreSQL restore script for Success Chapel (ToR Annexure G.3 Item 6)
# Usage: ./scripts/restore-db.sh ./backups/success_chapel_20261213T000000Z.sql.gz

set -eu

if [ $# -lt 1 ]; then
  echo "Usage: $0 <path-to-backup.sql.gz>"
  exit 1
fi

ARCHIVE="$1"
CONTAINER_NAME="${PG_CONTAINER:-success-chapel-postgres}"
DB_NAME="${POSTGRES_DB:-success_chapel}"
DB_USER="${POSTGRES_USER:-postgres}"

if [ ! -f "$ARCHIVE" ]; then
  echo "[restore] Archive not found: $ARCHIVE"
  exit 1
fi

echo "[restore] Restoring '$ARCHIVE' into '$DB_NAME' ($CONTAINER_NAME)..."
gunzip -c "$ARCHIVE" | docker exec -i "$CONTAINER_NAME" psql -U "$DB_USER" -d "$DB_NAME"
echo "[restore] Restore completed successfully."
