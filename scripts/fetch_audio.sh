#!/usr/bin/env bash
# صدای ۴۹۵ غزل را می‌گیرد و فشرده (مونو ۴۰kbps) در site/audio می‌گذارد.
# اجرا:  scripts/fetch_audio.sh [پوشهٔ mp3های ازپیش‌دانلودشده]
set -euo pipefail
COMMIT=0b37a285fa4a4a9419d17bca3a6b62e193dc7129
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="${1:-}"
if [ -z "$SRC" ]; then
  TMP="$(mktemp -d)"
  trap 'rm -rf "$TMP"' EXIT
  git -C "$TMP" init -q
  git -C "$TMP" remote add origin https://github.com/kavehbc/hafez
  git -C "$TMP" sparse-checkout set data/audio
  git -C "$TMP" fetch -q --depth 1 --filter=blob:none origin "$COMMIT"
  git -C "$TMP" checkout -q FETCH_HEAD
  SRC="$TMP/data/audio"
fi
mkdir -p "$ROOT/site/audio"
find "$SRC" -name '*.mp3' -print0 | OUT="$ROOT/site/audio" xargs -0 -P "$(nproc)" -I{} \
  sh -c 'ffmpeg -nostdin -loglevel error -y -i "$1" -map 0:a -map_metadata -1 -ac 1 -ar 24000 -b:a 40k "$OUT/$(basename "$1")"' _ {}
COUNT=$(find "$ROOT/site/audio" -name '*.mp3' -size +10k | wc -l)
echo "فایل صوتی: $COUNT | حجم: $(du -sh "$ROOT/site/audio" | cut -f1)"
[ "$COUNT" -eq 495 ]
