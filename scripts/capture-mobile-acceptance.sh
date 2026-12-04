#!/usr/bin/env bash
set -euo pipefail

BASE_URL="http://127.0.0.1:3000"
OUT_DIR="artifacts/certificate-acceptance"
mkdir -p "$OUT_DIR"

npm start -- --hostname 127.0.0.1 > /tmp/mghal-next-start.log 2>&1 &
SERVER_PID=$!
cleanup(){ kill "$SERVER_PID" 2>/dev/null || true; }
trap cleanup EXIT

ready=0
for _ in $(seq 1 45); do
  if curl --fail --silent "$BASE_URL/certificates" >/dev/null; then ready=1; break; fi
  sleep 2
done
if [ "$ready" -ne 1 ]; then
  cat /tmp/mghal-next-start.log
  echo "Next.js server did not become ready." >&2
  exit 1
fi

PLAYWRIGHT="npx --yes playwright@1.57.0"
$PLAYWRIGHT screenshot --browser chromium --viewport-size="375,900" --wait-for-timeout=1200 "$BASE_URL/certificates" "$OUT_DIR/certificates-375.png"
$PLAYWRIGHT screenshot --browser chromium --viewport-size="1440,1000" --wait-for-timeout=1200 "$BASE_URL/certificates" "$OUT_DIR/certificates-1440.png"
$PLAYWRIGHT screenshot --browser chromium --viewport-size="375,900" --full-page --wait-for-timeout=1200 "$BASE_URL/certificates/cisco-01" "$OUT_DIR/certificate-detail-375.png"
$PLAYWRIGHT screenshot --browser chromium --viewport-size="1440,1000" --full-page --wait-for-timeout=1200 "$BASE_URL/certificates/cisco-01" "$OUT_DIR/certificate-detail-1440.png"

for image in "$OUT_DIR"/*.png; do test -s "$image"; done
