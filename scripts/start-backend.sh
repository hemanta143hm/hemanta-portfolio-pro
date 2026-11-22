#!/data/data/com.termux/files/usr/bin/bash
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT/backend"
: "${APP_OWNER_PASSWORD:?Set APP_OWNER_PASSWORD before starting backend}"
mvn spring-boot:run
