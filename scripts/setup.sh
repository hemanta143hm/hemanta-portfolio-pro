#!/data/data/com.termux/files/usr/bin/bash
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
echo "[1/3] Checking Node.js"; command -v node >/dev/null || { echo "Install nodejs-lts with pkg"; exit 1; }
command -v mvn >/dev/null || echo "Maven not installed; run pkg install maven or build backend remotely."
echo "[2/3] Installing frontend packages"; cd "$ROOT/frontend"; npm install
if command -v java >/dev/null 2>&1; then echo "Java found: $(java -version 2>&1 | head -n 1)"; else echo "Java not found. Install a supported JDK or use cloud build for backend."; fi
echo "Setup complete. Configure backend environment before enabling admin APIs."
