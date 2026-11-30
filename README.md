# Creative AI Studio — LEG1T × ATéMiT
## Démarrage
Ouvrir le dossier dans un terminal et lancer `claude` (Claude Code doit être installé). Les fichiers .claude sont cachés sur macOS; Cmd+Shift+. les affiche dans Finder. Les agents et skills sont des définitions locales; vérifier leur découverte dans votre version de Claude Code.

## Rejoindre le studio (collaborateurs)
Le dépôt Git contient la méthode : `CLAUDE.md`, `.claude/` (agents et skills), `brands/` (chartes, logos, mémoire artistique), `projects/` (briefs) et `integrations/` (ponts logiciels). Les médias (`assets/`, `exports/`) ne sont **pas** dans Git : ils sont partagés via un dossier Google Drive.

1. **Compte** : un compte Claude (plan Team recommandé) et Claude Code installé (`npm install -g @anthropic-ai/claude-code` ou l'installeur officiel).
2. **Cloner** le dépôt privé : `git clone <url-du-depot> creative-ai-studio && cd creative-ai-studio`.
3. **Médias** : les médias sont dans le dossier Google Drive `Studio LEG1T & ATéMiT` (contenant `assets/` et `exports/`).
   - Installer Google Drive pour ordinateur, se connecter, et choisir « Dupliquer les fichiers » dans les préférences (Photoshop et ffmpeg ont besoin des fichiers en local).
   - Sur drive.google.com → « Partagés avec moi » → clic droit sur `Studio LEG1T & ATéMiT` → **Organiser → Ajouter un raccourci** → « Mon Drive ».
   - Dans le dossier du studio cloné, lancer :
   ```sh
   ./setup.sh
   ```
     Le script trouve le dossier Drive, crée (ou répare) les liens `assets` et `exports`, vérifie les outils installés et affiche « ✅ Studio prêt ». Il ne supprime aucun fichier : un dossier existant non vide est conservé en `*.backup-<date>`. En cas d'erreur, il explique quoi faire ; on peut aussi demander à Claude : « lance ./setup.sh et corrige ce qui bloque ».
4. **Prérequis locaux** (voir `integrations/README.md`) :
   - Node.js 20+ pour les ponts ;
   - Photoshop 2023 (24.7.3) : seule version testée du pont `integrations/photoshop/`. Sur une autre version, refaire le test de fumée dans `exports/_integration-tests/` avant toute production ;
   - ffmpeg pour les slides vidéo (`brew install ffmpeg`) ;
   - Premiere : le jeton du pont se trouve dans `~/.studio-bridge/premiere.token`, propre à chaque machine et jamais versionné.
5. **Lancer** `claude` dans le dossier : CLAUDE.md, agents et skills se chargent automatiquement.

### Règles de collaboration
- La mémoire personnelle de Claude (`~/.claude/`) n'est pas partagée : toute règle validée par le fondateur doit être écrite dans `brands/<marque>/validated-rules.md` ou `feedback-log.md`, puis commitée.
- Une branche par projet (`projet/2026-12-xxx`), fusion après validation du fondateur.
- Ne jamais écraser une version d'export (`v001`, `v002`…) ; ne jamais commiter de rushs ni d'originaux clients.
- `.claude/settings.local.json` reste personnel (permissions locales).
Ajouter logos, références, polices autorisées, LUTs et rushs dans les dossiers correspondants. Compléter les chartes (bases proposées, non officielles). Copier projects/BRIEF-TEMPLATE.md pour chaque campagne.
## Premier prompt à envoyer à Claude
Lis CLAUDE.md et l’ensemble des agents et skills. Audite la structure et vérifie leur compatibilité avec ma version de Claude Code. Je veux construire un studio créatif pour LEG1T et ATéMiT. Commence par identifier mes logiciels installés et les interfaces d’automatisation disponibles. Propose un MVP Photoshop avec un vrai fichier PSD éditable et un aperçu PNG. Ne modifie pas mes originaux, n’installe rien sans mon accord et ne simule pas les résultats. Ensuite propose les étapes pour DaVinci Resolve et Premiere.
## Limites
Ce pack fournit des instructions, pas des connecteurs exécutables. Aucun test dans Claude Code ou Adobe/Resolve n’a été réalisé. Les choix artistiques sont des bases à valider, et les assets originaux ne sont pas inclus.
