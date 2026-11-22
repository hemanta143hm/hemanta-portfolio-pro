#!/data/data/com.termux/files/usr/bin/bash
set -e
: "${DATABASE_URL:?Set DATABASE_URL}"
: "${BACKUP_DIR:=$HOME/hemanta-backups}"
mkdir -p "$BACKUP_DIR"
pg_dump "$DATABASE_URL" --format=custom --file="$BACKUP_DIR/hemanta-$(date +%Y%m%d-%H%M%S).dump"
echo "Backup written to $BACKUP_DIR"
