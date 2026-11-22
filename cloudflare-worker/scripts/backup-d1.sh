#!/data/data/com.termux/files/usr/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p backups
npx wrangler d1 export hemanta-portfolio-db --remote --output="./backups/d1-latest.sql"
echo "D1 export saved to cloudflare-worker/backups/d1-latest.sql"
echo "Copy this file to a separate secure location. Do not commit contact-message exports to a public repository."
