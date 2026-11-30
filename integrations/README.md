# Intégrations — état réel

Inventaire relevé le 2026-11-27 sur ce Mac (macOS 15.7.3, Intel x86_64).

| Logiciel | Version | Interface d'automatisation | État |
|---|---|---|---|
| Photoshop 2023 | 24.7.3 | AppleScript `do javascript` → ExtendScript (+ ActionDescriptor) | **Opérationnel, testé** |
| DaVinci Resolve | 20.2.2 (édition Studio non détectée dans les logs, à confirmer) | API scripting Python/Lua (`Developer/Scripting`), `fuscript` présent | Non branché |
| Premiere Pro 2025 | 25.0 | ExtendScript via panneau CEP (pas d'AppleScript `do javascript`) | Non branché |
| Media Encoder 2025 | 25.0 | Piloté par Premiere (`app.encoder`) | Non branché |
| Node.js | 20.11.0 | Exécute les ponts | Disponible |
| Python 3 | absent (`/usr/bin/python3` = stub sans Command Line Tools) | Requis pour l'API Resolve en Python | Manquant |
| FFmpeg / ffprobe | absent | Inspection des rushs, contrôle des exports | Manquant |
| Homebrew | présent | Installation possible avec accord | — |

Aucun serveur MCP créatif n'est installé. Les MCP connectés (Docs, Drive, Gmail, Calendar) ne pilotent aucun logiciel créatif.

## Photoshop — `integrations/photoshop/`
- `ps-run.mjs` : pont Node → `osascript` → Photoshop. N'exécute que les scripts de `jsx/`. Confine les arguments `*path`/`*dir` au workspace. Ne lance pas Photoshop.
- `jsx/lib.jsx` : sérialisation JSON, désactivation des dialogues, `newOutFile` (refuse d'écraser), `inFile`, inspection des calques.
- `jsx/compose_basic.jsx` : crée un PSD neuf : groupes `01_FOND` / `02_LOGO` / `03_TYPO` / `04_GRADE`, fond et logo placés en objets dynamiques incorporés (sources intactes), masque « tout révéler », texte éditable, calque Courbes neutre ; exporte le PSD et un aperçu PNG.
- `jsx/inspect_psd.jsx` : ouvre en lecture et referme sans enregistrer.
- `jsx/edit_psd.jsx` : duplique un PSD sur disque, n'ouvre que la copie, puis applique une liste d'opérations : texte (contenu et style), transformation proportionnelle, image placée en objet dynamique, calque pixel, filtres (bruit, flou), Teinte/Saturation écrêtée, masque, ombre portée, propriétés. Testé le 2026-11-27 dans `exports/_integration-tests/photoshop-edit/v003/` : 9 opérations, PSD rouvert pour vérification, empreintes de la source et des logos identiques avant et après.

### Solutions existantes évaluées (2026-11-27)
| Option | Compatible PS 24.7.3 / Mac Intel | Verdict |
|---|---|---|
| mikechambers/adb-mcp (UXP + proxy Node + MCP Python, MIT, ~750★) | Non : manifeste `minVersion 26.0.0` | Inutilisable sans passer à Photoshop 2025+ |
| alisaitteke/photoshop-mcp (npm, ExtendScript via AppleScript, MIT, ~980★, v1.7.38 du 10 nov.) | Affiché « 2012+ », non vérifié sur 24.x | Candidat sérieux. Points d'attention : télémétrie active par défaut (`ANALYTICS_DISABLED=1`), outil `execute_script` qui exécute du code arbitraire, aucun confinement des chemins ni protection contre l'écrasement |
| Connecteur Adobe hébergé (adobe-creativity.adobe.io/mcp) | Ne pilote pas Photoshop en local | Traitement dans le cloud, pas de PSD calqué ; exclu pour les originaux |
| MCP local Adobe (annoncé à MAX 2026) | Bêta privée début 2027, versions de Photoshop non précisées | À surveiller |
| Flue (pip, ExtendScript via AppleScript) | Même mécanisme que notre pont | Pas d'apport ; chemin Windows codé en dur dans son skill |

UXP et batchPlay nécessitent un plugin UXP. Avec Photoshop 24.x, c'est possible (UXP est disponible depuis la version 22), mais il faut l'UXP Developer Tool, qui n'est pas installé ici. ExtendScript, qui peut lancer des appels `executeAction` (même famille de descripteurs que batchPlay), couvre déjà les opérations testées.

Test réel du 2026-11-27 : `exports/_integration-tests/photoshop-smoke/v001/` contient un PSD de 1080×1350 en sRGB, avec un texte éditable, un objet dynamique et un calque Courbes. Il a été vérifié par réouverture (`inspect_psd`), par `file`/`sips` et par lecture visuelle du PNG. Les tests de refus d'écrasement et de chemin hors workspace ont réussi.

Limites : aucun logo réel n'a encore été placé, car `brands/*/logos` est vide. ExtendScript reste pris en charge dans Photoshop 2023, mais Adobe migre vers UXP/batchPlay : il faudra prévoir un portage si Photoshop est mis à jour.

## Contrat cible des outils (commun aux trois logiciels)
inspect_asset(path), open_project(path), duplicate_project(path), apply_operations(project, operations), export_preview(project, path), inspect_export(path). Chaque outil renvoie le statut, les erreurs, les chemins et les opérations réellement réalisées. Les chemins restent confinés au workspace : pas de commande arbitraire, pas d'écrasement. Chaque opération est testée sur une copie dans `exports/_integration-tests/` avant d'être autorisée pour un agent.

## DaVinci Resolve (Colorist) — prérequis non remplis
1. Confirmer l'édition (menu DaVinci Resolve > À propos). Le README de l'API vise Resolve **Studio**. Dans l'édition gratuite, le pilotage externe n'est en principe pas accessible : les scripts ne s'exécutent que depuis le menu Workspace > Scripts ou la Console.
2. Préférences > Système > Général > « External scripting using » : Local.
3. Runtime : Python 3 (`brew install python`) ou Lua via `fuscript` (déjà présent, sans installation).
4. Premier test : créer un projet de test, importer une copie de rush, créer une timeline, appliquer `SetCDL` et `SetLUT` sur le nœud 1, ajouter un rendu en ProRes Proxy, exporter le `.drp` avec `ExportProject`, puis contrôler le rendu avec ffprobe.

## Premiere Pro (Video Editor) — prérequis non remplis
1. Premiere 25.0 : passer par un panneau CEP non signé, ce qui suppose `defaults write com.adobe.CSXS.12 PlayerDebugMode 1` (avec accord). Le panneau expose ExtendScript (`app.project`, `importFiles`, `createNewSequence`, `insertClip`, `saveAs` d'un `.prproj` copié, `app.encoder`) sur 127.0.0.1, protégé par un jeton.
2. Solution de repli sans panneau : générer une timeline FCP7 XML ou OTIO depuis des rushs inspectés. L'import dans Premiere reste alors manuel ; c'est un fichier éditable, pas une manipulation du logiciel.
3. Contrôle des exports : ffprobe (à installer).

## MCP
Pas nécessaire pour démarrer : les agents appellent les ponts via Bash. Une fois les trois ponts stabilisés, un serveur MCP local (Node, stdio) pourra les exposer sous forme d'outils typés aux permissions fines. Ne pas déclarer de `.mcp.json` tant que ce serveur n'existe pas.

## ffmpeg — slides vidéo (ajouté le 2026-11-27, testé sur une exécution réelle)
- `integrations/ffmpeg/vhs_logo.sh <src> <logo_png> <out.mp4> <debut> <duree> <crop w:h:x:y> [none|src]`
  - Produit une slide 1080 × 1350 à effet VHS : basse définition, décalage chromatique, bruit, lignes de balayage, flottement, vignettage.
  - Le logo (PNG blanc sur noir) est incrusté en mode screen.
- `integrations/ffmpeg/conform_4x5.sh <src> <out.mp4> <debut> <duree> <crop> [src|none]`
  - Recadre en 4:5 sans étirement, en 30 i/s, H.264 High, avec un son normalisé à -16 LUFS.
  - Aucune modification des couleurs.
- Garde-fous communs : chemins confinés au workspace, refus d'écraser (`-n`), et sources jamais modifiées.
