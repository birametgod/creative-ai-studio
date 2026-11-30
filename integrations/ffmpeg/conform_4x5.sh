#!/usr/bin/env bash
# Conforme une vidéo en slide de carrousel 1080x1350 (4:5) sans étirement : recadrage + mise à l'échelle,
# 30 i/s, H.264 High, son normalisé (loudnorm -16 LUFS) ou muet. Aucune retouche colorimétrique.
# Usage : conform_4x5.sh <source> <sortie.mp4> <debut_s> <duree_s> <crop w:h:x:y> [audio: src|none]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SRC="$1"; OUT="$2"; SS="$3"; DUR="$4"; CROP="$5"; AUDIO="${6:-src}"
for p in "$SRC" "$OUT"; do
  abs="$(cd "$(dirname "$p")" 2>/dev/null && pwd)/$(basename "$p")" || { echo "dossier introuvable: $p" >&2; exit 2; }
  case "$abs" in "$ROOT"/*) ;; *) echo "hors workspace: $p" >&2; exit 2;; esac
done
[ -e "$OUT" ] && { echo "refus d'écraser: $OUT" >&2; exit 3; }
FO=$(python3 -c "print(max(0,$DUR-0.4))")
VF="crop=${CROP},scale=1080:1350:flags=lanczos,setsar=1,fps=30,fade=in:st=0:d=0.2,fade=out:st=${FO}:d=0.4,format=yuv420p"
AUD=(-an)
[ "$AUDIO" = "src" ] && AUD=(-map 0:a:0? -c:a aac -b:a 192k -ar 48000 -af "loudnorm=I=-16:TP=-1.5:LRA=11,afade=in:d=0.2,afade=out:st=${FO}:d=0.4")
ffmpeg -nostdin -v error -n -ss "$SS" -t "$DUR" -i "$SRC" -map 0:v:0 -vf "$VF" "${AUD[@]}" \
  -c:v libx264 -profile:v high -crf 17 -preset slow -r 30 -movflags +faststart "$OUT"
echo "OK $OUT"
