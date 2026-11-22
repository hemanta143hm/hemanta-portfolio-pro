#!/data/data/com.termux/files/usr/bin/bash
set -u
API="${API_BASE_URL:-http://127.0.0.1:8080/api/v1}"
echo "Checking API: $API/health"
curl --fail --silent --show-error "$API/health" || { echo 'API is not reachable.'; exit 1; }
echo
