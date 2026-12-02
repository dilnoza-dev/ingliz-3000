#!/usr/bin/env bash
# Ilovani mahalliy sinash uchun statik server: bash serve.sh [port]   (standart: 8765)
# Repo ildizini skript joylashuvidan topadi; server allaqachon ishlayotgan boʻlsa, qayta ishga tushirmaydi.
set -euo pipefail
PORT="${1:-8765}"
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
if curl -s -o /dev/null -w "%{http_code}" "http://127.0.0.1:${PORT}/index.html" | grep -q 200; then
  echo "server ishlayapti: http://127.0.0.1:${PORT}/index.html"
  exit 0
fi
nohup python3 -m http.server "${PORT}" --bind 127.0.0.1 --directory "${REPO}" > /dev/null 2>&1 &
for _ in 1 2 3 4 5 6 7 8 9 10; do
  if curl -s -o /dev/null "http://127.0.0.1:${PORT}/index.html"; then break; fi
  sleep 0.3
done
echo "server ishga tushdi: http://127.0.0.1:${PORT}/index.html  (repo: ${REPO})"
