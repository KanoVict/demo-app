#!/usr/bin/env bash
set -u
OUT="/d/dsh/dschat/会话成果/2026-12-11-聚合App复刻/smoke"
cd "$OUT" || exit 9
echo "== files =="; ls -1 *.dom *.png 2>/dev/null | sort
echo "== dom sizes =="; for f in *.dom; do [ -f "$f" ] && echo "$f $(wc -c < "$f")"; done
echo "== markers per dom =="
for f in *.dom; do
  [ -f "$f" ] || continue
  n=$(grep -o -E "播放|弹幕|首页|我的|搜索|动态|点赞|收藏|评论|分享|清晰度|倍速|下载" "$f" | wc -l)
  empty=$(grep -c "<div id="app"></div>" "$f" 2>/dev/null || echo 0)
  echo "$f markers=$n emptyApp=$empty"
done
echo "== edge errors =="; for f in *.edge.err; do [ -f "$f" ] || continue; s=$(wc -c < "$f"); echo "$f $s"; done
echo CHECK_DONE
