#!/usr/bin/env bash
set -euo pipefail

BASE_URL="http://127.0.0.1:3000"
OUT_DIR="artifacts/mobile-acceptance"
mkdir -p "$OUT_DIR"

npm start -- --hostname 127.0.0.1 > /tmp/mghal-next-start.log 2>&1 &
SERVER_PID=$!
cleanup(){ kill "$SERVER_PID" 2>/dev/null || true; }
trap cleanup EXIT

ready=0
for _ in $(seq 1 45); do
  if curl --fail --silent "$BASE_URL/" >/dev/null; then ready=1; break; fi
  sleep 2
done
if [ "$ready" -ne 1 ]; then
  cat /tmp/mghal-next-start.log
  echo "Next.js server did not become ready." >&2
  exit 1
fi

PLAYWRIGHT="npx --yes playwright@1.57.0"
$PLAYWRIGHT screenshot --browser chromium --viewport-size="375,812" --full-page --wait-for-timeout=1500 "$BASE_URL/" "$OUT_DIR/home-375.png"
$PLAYWRIGHT screenshot --browser chromium --viewport-size="375,812" --full-page --wait-for-timeout=1500 "$BASE_URL/diaries" "$OUT_DIR/diaries-375.png"
$PLAYWRIGHT screenshot --browser chromium --viewport-size="375,812" --full-page --wait-for-timeout=1500 "$BASE_URL/certificates/cisco-01" "$OUT_DIR/certificate-cisco-01-375.png"

test -s "$OUT_DIR/home-375.png"
test -s "$OUT_DIR/diaries-375.png"
test -s "$OUT_DIR/certificate-cisco-01-375.png"
