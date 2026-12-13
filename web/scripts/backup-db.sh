#!/usr/bin/env sh
# Automated daily PostgreSQL off-site backup for Success Chapel (ToR Sec. 3.5 & G.3 Item 6)
# Usage: RCLONE_REMOTE=r2:success-chapel-backups ./scripts/backup-db.sh

set -eu

TIMESTAMP=$(date -u +"%Y%m%dT%H%M%SZ")
BACKUP_DIR="${BACKUP_DIR:-./backups}"
CONTAINER_NAME="${PG_CONTAINER:-success-chapel-postgres}"
DB_NAME="${POSTGRES_DB:-success_chapel}"
DB_USER="${POSTGRES_USER:-postgres}"
RETENTION_DAYS="${RETENTION_DAYS:-14}"

mkdir -p "$BACKUP_DIR"
OUT_FILE="$BACKUP_DIR/${DB_NAME}_${TIMESTAMP}.sql.gz"

echo "[backup] Dumping PostgreSQL database '$DB_NAME'..."
docker exec "$CONTAINER_NAME" pg_dump -U "$DB_USER" -d "$DB_NAME" --clean --if-exists | gzip -9 > "$OUT_FILE"
echo "[backup] Created local archive: $OUT_FILE ($(du -h "$OUT_FILE" | cut -f1))"

if [ -n "${RCLONE_REMOTE:-}" ]; then
  echo "[backup] Uploading to off-site remote: $RCLONE_REMOTE"
  rclone copy "$OUT_FILE" "$RCLONE_REMOTE/db/"
  echo "[backup] Off-site upload complete."
else
  echo "[backup] RCLONE_REMOTE not set — skipped off-site upload (set RCLONE_REMOTE for Cloudflare R2 / Backblaze B2)."
fi

# Prune old local backups
find "$BACKUP_DIR" -name "${DB_NAME}_*.sql.gz" -mtime +"$RETENTION_DAYS" -delete
echo "[backup] Done."
