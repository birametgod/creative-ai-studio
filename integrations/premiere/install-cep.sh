#!/bin/zsh
# Installe (ou met à jour) le panneau CEP Studio Bridge pour Premiere Pro.
# Prérequis : defaults write com.adobe.CSXS.12 PlayerDebugMode 1 (extension non signée).
set -euo pipefail
HERE="${0:A:h}"
ROOT="${HERE:h:h}"
SRC="$HERE/cep/com.studio.bridge"
DEST="$HOME/Library/Application Support/Adobe/CEP/extensions/com.studio.bridge"
PORT="${STUDIO_BRIDGE_PORT:-47321}"

mkdir -p "$DEST"
rsync -a --delete --exclude config.json "$SRC/" "$DEST/"
printf '{"root": "%s", "port": %s}\n' "$ROOT" "$PORT" > "$DEST/config.json"

mkdir -p "$HOME/.studio-bridge"; chmod 700 "$HOME/.studio-bridge"
TOKEN_FILE="$HOME/.studio-bridge/premiere.token"
if [[ ! -s "$TOKEN_FILE" ]]; then
  ( umask 077; openssl rand -hex 32 > "$TOKEN_FILE" )
fi
echo "Panneau installé : $DEST"
echo "Config : $(cat "$DEST/config.json")"
echo "Redémarrer Premiere, puis Fenêtre > Extensions (héritées) > Studio Bridge si le panneau ne démarre pas seul."
