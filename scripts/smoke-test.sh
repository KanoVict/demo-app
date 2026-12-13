#!/usr/bin/env bash
set -u
ROOT="/d/dsh/dschat/会话成果/2026-12-11-聚合App复刻"
OUT="$ROOT/smoke"
UDD="C:/Users/kano/AppData/Local/Temp/dshsmoke_run"
PORT=8099
pkill -f "http.server 8099" 2>/dev/null
rm -rf "$OUT" "$UDD"
mkdir -p "$OUT" "$UDD"
cd "$ROOT/dist" || exit 9
"C:/Users/kano/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/python/python.exe" -m http.server "$PORT" --bind 127.0.0.1 > "$OUT/server.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null' EXIT
for i in $(seq 1 40); do
  curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break
  sleep 0.25
done
echo "server_up: $(curl -s -o /dev/null -w %{http_code} http://127.0.0.1:$PORT/)"
EDGE="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
ROUTES="home detail/v-001 detail/v-002 detail/v-003 player/v-001 player/v-002 douyin aiju dynamic search me settings"
for rt in $ROUTES; do
  safe=$(echo "$rt" | tr "/" "_")
  udd="$UDD/$rt"
  mkdir -p "$udd"
  url="http://127.0.0.1:$PORT/#/$rt"
  timeout 40 "$EDGE" --headless=new --disable-gpu --no-sandbox --no-first-run --no-default-browser-check --hide-scrollbars --user-data-dir="$udd" --window-size=430,932 --virtual-time-budget=1500 --dump-dom "$url" > "$OUT/$safe.dom" 2>"$OUT/$safe.edge.err"
  echo "dom $rt exit=$?"
  timeout 40 "$EDGE" --headless=new --disable-gpu --no-sandbox --no-first-run --no-default-browser-check --hide-scrollbars --user-data-dir="$udd" --window-size=430,932 --virtual-time-budget=1500 --screenshot="$OUT/$safe.png" "$url" >/dev/null 2>&1
  echo "shot $rt exit=$?"
done
echo SMOKE_DONE
ls -1 "$OUT"
