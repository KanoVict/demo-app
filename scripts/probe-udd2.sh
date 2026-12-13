#!/usr/bin/env bash
set -u
ROOT="/d/dsh/dschat/会话成果/2026-12-11-聚合App复刻"
TMP="C:/Users/kano/AppData/Local/Temp/dshsmoke2"
PY="C:/Users/kano/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/python/python.exe"
pkill -f "http.server 8099" 2>/dev/null
cd "$ROOT/dist"
"$PY" -m http.server 8099 --bind 127.0.0.1 >/dev/null 2>&1 &
SRV=$!
sleep 1
rm -rf "$TMP"; mkdir -p "$TMP"
EDGE="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
for rt in home me search settings detail/v-001 player/v-001; do
  safe=$(echo "$rt" | tr "/" "_")
  udd="$TMP/$rt"; mkdir -p "$udd"
  timeout 40 "$EDGE" --headless=new --disable-gpu --no-sandbox --no-first-run --no-default-browser-check --hide-scrollbars --user-data-dir="$udd" --window-size=430,932 --virtual-time-budget=1500 --dump-dom "http://127.0.0.1:8099/#/$rt" > "$TMP/$safe.dom" 2> "$TMP/$safe.err"
  echo "[$rt] exit=$? size=$(wc -c < "$TMP/$safe.dom")"
done
kill $SRV 2>/dev/null
echo PROBE2_DONE
