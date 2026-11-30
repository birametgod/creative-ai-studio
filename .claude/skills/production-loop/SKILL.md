---
name: production-loop
description: Boucle multi-agents de production visuelle (direction → mise en page → exécution Photoshop → contrôle qualité → correction), limitée en itérations, avec inspection réelle des aperçus. À utiliser pour tout visuel LEG1T / ATéMiT.
---
# Boucle de production

## Rôles et fichiers produits (dans `projects/<projet>/`)
| Étape | Agent | Entrée | Sortie |
|---|---|---|---|
| 1. Direction | creative-director | brief.md, mémoire (skill art-memory) | `01-direction.md` : intention, contraintes immuables, références utilisées, critères de validation |
| 2. Mise en page | graphic-designer | 01-direction.md | `02-layout-vNNN.json` (spec exécutable par `build_layout`) + `02-layout-notes.md` (grille, hiérarchie, justification) |
| 3. Exécution | photoshop-artist | 02-layout-vNNN.json | `exports/<projet>/vNNN/` : PSD + PNG ; `03-execution-vNNN.json` (retour brut du pont) |
| 4. Contrôle | quality-reviewer | PNG, PSD (`inspect_psd`), brief, direction | `04-qa-vNNN.md` : PASS / À CORRIGER / NON VÉRIFIABLE, avec preuves |
| 5. Correction | graphic-designer → photoshop-artist | 04-qa-vNNN.md | nouvelle spec vNNN+1, nouvel export (jamais d'écrasement) |

## Règles de la boucle
- **Observation réelle obligatoire** : le quality-reviewer ouvre le PNG (outil Read, qui affiche l'image) et inspecte la structure du PSD avec `inspect_psd`. Si un rendu ne peut pas être vu, le point est NON VÉRIFIABLE et n'est jamais PASS.
- Au besoin, contrôler à 100 % en recadrant une zone de l'aperçu. Le recadrage se fait dans le scratchpad, jamais dans exports/.
- Le reviewer est indépendant : il ne corrige pas lui-même et n'assouplit pas les critères pour faire passer une version.
- **Maximum 3 itérations** automatiques (v001 à v003). Si des points À CORRIGER bloquants restent après v003, ou si le même défaut revient deux fois, arrêter et solliciter le fondateur : décrire le défaut, ce qui a été tenté et les options possibles.
- Arrêter aussi immédiatement en cas de donnée manquante (texte exact, crédit, prix, date, asset). Ne rien inventer. Dans une maquette, les placeholders sont marqués « [À FOURNIR] ».
- Les corrections ne touchent que ce que le QA désigne. Un changement de direction artistique exige la validation du fondateur.
- La validation finale appartient au fondateur. Le statut « PASS QA » ne veut pas dire « approuvé ».

## Livraison au fondateur
Fournir : les chemins du PSD et du PNG, le rapport QA final, la justification des choix (02-layout-notes.md), les limites techniques rencontrées et l'historique des itérations (ce qui a changé entre chaque version, et pourquoi).
