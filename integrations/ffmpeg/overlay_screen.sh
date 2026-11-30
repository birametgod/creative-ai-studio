#!/usr/bin/env bash
# Incruste un calque PNG 1080x1350 « clair sur noir » (logo + signature) sur une slide vidéo, en mode screen.
# Usage : overlay_screen.sh <video_1080x1350.mp4> <overlay.png> <sortie.mp4> [opacite 0-1, défaut 0.9]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SRC="$1"; OVL="$2"; OUT="$3"; OP="${4:-0.9}"
for p in "$SRC" "$OVL" "$OUT"; do
  abs="$(cd "$(dirname "$p")" 2>/dev/null && pwd)/$(basename "$p")" || { echo "dossier introuvable: $p" >&2; exit 2; }
  case "$abs" in "$ROOT"/*) ;; *) echo "hors workspace: $p" >&2; exit 2;; esac
done
[ -e "$OUT" ] && { echo "refus d'écraser: $OUT" >&2; exit 3; }
ffmpeg -nostdin -v error -n -i "$SRC" -loop 1 -i "$OVL" -filter_complex \
 "[0:v]format=gbrp[a];[1:v]scale=1080:1350,setsar=1,format=gbrp[b];[a][b]blend=all_mode=screen:all_opacity=${OP}:shortest=1,format=yuv420p[v]" \
 -map "[v]" -map 0:a? -c:a copy -c:v libx264 -profile:v high -crf 17 -preset slow -r 30 -movflags +faststart "$OUT"
echo "OK $OUT"
