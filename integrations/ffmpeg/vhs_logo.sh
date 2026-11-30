#!/usr/bin/env bash
# Slide vidéo « VHS + logo » en 1080x1350 (4:5), H.264, 30 i/s.
# Usage : vhs_logo.sh <video_source> <logo_png_blanc_sur_noir_1080x1350> <sortie.mp4> <debut_s> <duree_s> <crop w:h:x:y> [audio: none|src]
# - Lecture seule des sources ; refus d'écraser la sortie (-n) ; chemins confinés au workspace.
# - Logo incrusté en mode « screen » : le noir du PNG est neutre.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SRC="$1"; LOGO="$2"; OUT="$3"; SS="$4"; DUR="$5"; CROP="$6"; AUDIO="${7:-none}"
for p in "$SRC" "$LOGO" "$OUT"; do
  abs="$(cd "$(dirname "$p")" 2>/dev/null && pwd)/$(basename "$p")" || { echo "dossier introuvable: $p" >&2; exit 2; }
  case "$abs" in "$ROOT"/*) ;; *) echo "hors workspace: $p" >&2; exit 2;; esac
done
[ -e "$OUT" ] && { echo "refus d'écraser: $OUT" >&2; exit 3; }
FADE_OUT=$(python3 -c "print(max(0,$DUR-0.6))")
FC="[0:v]crop=${CROP},scale=1080:1350:flags=lanczos,fps=30,setsar=1,\
scale=360:450:flags=bilinear,scale=1080:1350:flags=bilinear,\
eq=saturation=0.78:contrast=1.08,\
curves=r='0/0.05 1/0.97':g='0/0.04 1/0.95':b='0/0.07 1/0.88',\
rgbashift=rh=-5:bh=5[bg];\
[1:v]scale=1080:1350,setsar=1,format=gbrp,gblur=sigma=0.9,rgbashift=rh=-4:bh=4,fade=in:st=0.3:d=0.8,format=gbrp[lg];\
[bg]format=gbrp[bgp];[bgp][lg]blend=all_mode=screen,\
noise=alls=14:allf=t+u,\
drawgrid=w=iw:h=3:t=1:c=black@0.22,\
crop=w=iw-16:h=ih:x='8+6*sin(n*1.7)*gt(random(1)\,0.88)':y=0,scale=1080:1350,\
vignette=PI/5,setsar=1,fade=in:st=0:d=0.25,fade=out:st=${FADE_OUT}:d=0.6,format=yuv420p[v]"
AUD=(-an)
[ "$AUDIO" = "src" ] && AUD=(-map 0:a? -c:a aac -b:a 192k -af "afade=in:d=0.3,afade=out:st=${FADE_OUT}:d=0.6")
ffmpeg -nostdin -v error -n -ss "$SS" -t "$DUR" -i "$SRC" -loop 1 -t "$DUR" -i "$LOGO" \
  -filter_complex "$FC" -map "[v]" "${AUD[@]}" -c:v libx264 -profile:v high -crf 16 -preset slow \
  -r 30 -movflags +faststart "$OUT"
echo "OK $OUT"
