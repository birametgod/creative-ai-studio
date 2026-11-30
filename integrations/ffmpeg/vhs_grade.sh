#!/usr/bin/env bash
# Look « VHS » de la slide 02 (vhs_logo.sh) appliqué à une vidéo déjà montée en 1080x1350, sans logo.
# Usage : vhs_grade.sh <entree_1080x1350.mp4> <sortie.mp4> [fondus: none|in|out|both, défaut none] [audio: none|src, défaut none]
# Chaîne identique à vhs_logo.sh (hors logo) :
#   descente 360x450 puis remontée (bilinéaire) ; eq saturation 0.78 / contraste 1.08 ; mêmes courbes ;
#   rgbashift 5 ; bruit 14 (temporel) ; lignes de balayage drawgrid h=3 noir@0.22 ; flottement par crop ; vignette PI/5.
# Écart volontaire avec vhs_logo.sh : le crop de flottement est proportionnel (1064x1330, 4:5) puis setsar=1.
#   Dans vhs_logo.sh, crop 1064x1350 + scale 1080x1350 donne un SAR 133:135 (pixels non carrés) : défaut corrigé ici.
# Fondus : 'in' = 0,25 s depuis le noir (comme slide 02), 'out' = 0,6 s vers le noir. Par défaut aucun,
#   pour que la première image (couverture Instagram) ne soit pas noire.
# Audio 'src' : piste de l'entrée normalisée à -16 LUFS (loudnorm), sinon master muet.
# Garde-fous : chemins confinés au workspace, refus d'écraser (-n et test), entrée jamais modifiée.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SRC="$1"; OUT="$2"; FADES="${3:-none}"; AUDIO="${4:-none}"
for p in "$SRC" "$OUT"; do
  abs="$(cd "$(dirname "$p")" 2>/dev/null && pwd)/$(basename "$p")" || { echo "dossier introuvable: $p" >&2; exit 2; }
  case "$abs" in "$ROOT"/*) ;; *) echo "hors workspace: $p" >&2; exit 2;; esac
done
[ -e "$OUT" ] && { echo "refus d'écraser: $OUT" >&2; exit 3; }
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$SRC")
FADE_OUT=$(python3 -c "print(max(0,$DUR-0.6))")
F=""
case "$FADES" in
  in) F=",fade=in:st=0:d=0.25";;
  out) F=",fade=out:st=${FADE_OUT}:d=0.6";;
  both) F=",fade=in:st=0:d=0.25,fade=out:st=${FADE_OUT}:d=0.6";;
  none) F="";;
  *) echo "fondus inconnus: $FADES" >&2; exit 2;;
esac
FC="[0:v]scale=1080:1350:flags=lanczos,fps=30,setsar=1,\
scale=360:450:flags=bilinear,scale=1080:1350:flags=bilinear,\
eq=saturation=0.78:contrast=1.08,\
curves=r='0/0.05 1/0.97':g='0/0.04 1/0.95':b='0/0.07 1/0.88',\
rgbashift=rh=-5:bh=5,format=gbrp,\
noise=alls=14:allf=t+u,\
drawgrid=w=iw:h=3:t=1:c=black@0.22,\
crop=w=iw-16:h=ih-20:x='8+6*sin(n*1.7)*gt(random(1)\,0.88)':y=10,scale=1080:1350,setsar=1,\
vignette=PI/5${F},format=yuv420p[v]"
AUD=(-an)
if [ "$AUDIO" = "src" ]; then
  AF="loudnorm=I=-16:TP=-1.5:LRA=11"
  [ "$FADES" = "out" ] || [ "$FADES" = "both" ] && AF="$AF,afade=out:st=${FADE_OUT}:d=0.6"
  AUD=(-map 0:a? -c:a aac -b:a 192k -ar 48000 -af "$AF")
fi
ffmpeg -nostdin -v error -n -i "$SRC" -filter_complex "$FC" -map "[v]" "${AUD[@]}" \
  -c:v libx264 -profile:v high -crf 16 -preset slow -pix_fmt yuv420p \
  -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -r 30 -movflags +faststart "$OUT"
echo "OK $OUT"
