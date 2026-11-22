#!/data/data/com.termux/files/usr/bin/bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT/frontend"
if [ ! -d node_modules ]; then echo 'Dependencies missing. Run ./scripts/setup.sh first.'; exit 1; fi
npm run dev -- --host 0.0.0.0
