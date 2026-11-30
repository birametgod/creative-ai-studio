#!/bin/bash
# Installation du studio LEG1T × ATéMiT sur un Mac collaborateur.
# Relie assets/ et exports/ au dossier Google Drive « Studio LEG1T & ATéMiT ».
# Ne supprime jamais de fichier : un vrai dossier non vide est renommé en sauvegarde.
#
# Usage : ./setup.sh            (depuis le dossier du studio)
# Option : STUDIO_DRIVE_DIR="/chemin/vers/Studio LEG1T & ATéMiT" ./setup.sh   (chemin forcé)

set -u
STUDIO_NAME="Studio LEG1T & ATéMiT"
CLOUD="${CLOUD_STORAGE_DIR:-$HOME/Library/CloudStorage}"
cd "$(dirname "$0")" || exit 1
ROOT="$(pwd)"

ok()   { printf '✅ %s\n' "$*"; }
info() { printf '   %s\n' "$*"; }
warn() { printf '⚠️  %s\n' "$*"; }
die()  { printf '❌ %s\n' "$*"; exit 1; }

echo "Installation du studio dans : $ROOT"
echo

# 1. Trouver le dossier Drive partagé
if [ -n "${STUDIO_DRIVE_DIR:-}" ]; then
  [ -d "$STUDIO_DRIVE_DIR" ] || die "STUDIO_DRIVE_DIR introuvable : $STUDIO_DRIVE_DIR"
  FOUND=("$STUDIO_DRIVE_DIR")
else
  [ -d "$CLOUD" ] || die "Google Drive pour ordinateur n'est pas installé ou pas connecté.
   Installe-le (https://www.google.com/drive/download/), connecte-toi, puis relance ./setup.sh"
  FOUND=()
  for acct in "$CLOUD"/GoogleDrive-*; do
    [ -d "$acct" ] || continue
    for mydrive in "My Drive" "Mon Drive"; do
      cand="$acct/$mydrive/$STUDIO_NAME"
      [ -d "$cand" ] && FOUND+=("$cand")
    done
  done
  if [ ${#FOUND[@]} -eq 0 ]; then
    ls -d "$CLOUD"/GoogleDrive-* >/dev/null 2>&1 \
      || die "Aucun compte Google Drive connecté. Ouvre l'app Google Drive et connecte-toi, puis relance ./setup.sh"
    die "Dossier « $STUDIO_NAME » introuvable dans ton Drive.
   1. Accepte l'invitation de partage reçue par e-mail.
   2. Sur drive.google.com → Partagés avec moi → clic droit sur « $STUDIO_NAME »
      → Organiser → Ajouter un raccourci → Mon Drive.
   3. Attends une minute que Drive se synchronise, puis relance ./setup.sh"
  fi
  if [ ${#FOUND[@]} -gt 1 ]; then
    warn "Plusieurs dossiers « $STUDIO_NAME » trouvés :"
    for f in "${FOUND[@]}"; do info "$f"; done
    die "Relance en précisant lequel : STUDIO_DRIVE_DIR=\"<chemin>\" ./setup.sh"
  fi
fi
DRIVE="${FOUND[0]}"
ok "Dossier Drive trouvé : $DRIVE"

for sub in assets exports; do
  [ -d "$DRIVE/$sub" ] || die "« $sub » manque dans $DRIVE (synchronisation pas terminée ?)"
done

# 2. Créer ou réparer les liens
STAMP="$(date +%Y%m%d-%H%M%S)"
for sub in assets exports; do
  target="$DRIVE/$sub"
  if [ -L "$sub" ]; then
    if [ "$(readlink "$sub")" = "$target" ] && [ -d "$sub/" ]; then
      ok "$sub déjà relié"
      continue
    fi
    rm "$sub"                       # supprime uniquement le lien, jamais son contenu
    info "Ancien lien $sub (cassé ou incorrect) retiré"
  elif [ -d "$sub" ]; then
    if [ -z "$(ls -A "$sub" | grep -v -e '^\.gitkeep$' -e '^\.DS_Store$')" ]; then
      rm -rf "$sub"                 # dossier vide (hors .gitkeep / .DS_Store)
    else
      mv "$sub" "$sub.backup-$STAMP"
      warn "$sub contenait des fichiers : conservé dans $sub.backup-$STAMP"
    fi
  elif [ -e "$sub" ]; then
    mv "$sub" "$sub.backup-$STAMP"
    warn "$sub n'était pas un dossier : conservé dans $sub.backup-$STAMP"
  fi
  ln -s "$target" "$sub" && ok "$sub relié à Drive"
done

# 3. Vérifications
echo
for sub in assets exports; do
  n=$(ls -A "$sub/" 2>/dev/null | grep -vc '^\.DS_Store$')
  [ "$n" -gt 0 ] && ok "$sub : $n éléments visibles" || warn "$sub est vide (Drive encore en cours de synchronisation ?)"
done

command -v git    >/dev/null && ok "git installé"         || warn "git manquant : xcode-select --install"
command -v claude >/dev/null && ok "Claude Code installé" || warn "Claude Code manquant : https://claude.com/claude-code"
if command -v node >/dev/null; then
  ok "Node.js $(node -v)"
else
  warn "Node.js manquant (requis pour le pont Photoshop) : brew install node"
fi
[ -d "/Applications/Adobe Photoshop 2023" ] && ok "Photoshop 2023 présent" \
  || warn "Photoshop 2023 non trouvé : le pont Photoshop n'est testé que sur cette version"
command -v ffmpeg >/dev/null && ok "ffmpeg installé" || info "ffmpeg absent (optionnel, slides vidéo) : brew install ffmpeg"

echo
ok "Studio prêt. Lance « claude » dans ce dossier pour commencer."
