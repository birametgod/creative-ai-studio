# Livraison — Pop-up Créateurs, v003 (maquette de proposition)

**Statut** : PASS QA, prêt pour la validation du fondateur. **Non diffusable** tant que les décisions 1 et 2 (recolorations des logos) et le logo FOR 2 KULTUR sont en attente.

## Fichiers
- PSD éditable : `exports/2026-12-popup-createurs/v003/popup-createurs_1080x1350_v003.psd`
- Aperçu PNG : `exports/2026-12-popup-createurs/v003/popup-createurs_1080x1350_v003_preview.png`
- Versions précédentes conservées : `v001/` et `v002/`.

## Chaîne de production réellement exécutée
| Étape | Agent | Fichier |
|---|---|---|
| Brief (textes transcrits de la v0) | coordinateur | `brief.md` |
| Direction « Affiche-grille » | creative-director | `01-direction.md` |
| Mise en page v001 → v002 | graphic-designer | `02-layout-v00N.json`, `02-layout-notes.md` |
| Mise en page v003 (une valeur, demandée par le QA) | coordinateur | `02-layout-v003.json`, section v003 des notes |
| Exécution Photoshop | photoshop-artist (v001, tentative 1 en échec : défaut du pont, corrigé) ; coordinateur (v001 tentative 2, v002, v003) | `03-execution-*.json` |
| Contrôle qualité | quality-reviewer (v001, v002) ; coordinateur, contrôle ciblé (v003) | `04-qa-v00N.md` |

## Historique des itérations
- **v001** : 2 défauts bloquants (titre pas bord à bord, grain trop faible) et 4 mineurs.
- **v002** : bloquants corrigés ; logos alignés ; ATéMiT agrandi à 82 px. Reste un débordement de marge d'un demi-pixel.
- **v003** : CRÉATEURS passe de 202,5 à 202,2 pt ; la marge est propre. La limite de 3 itérations automatiques est atteinte.

## Justification artistique (détail dans `01-direction.md` et `02-layout-notes.md`)
- **Bichromie** vert foncé et jaune, reprise de la v0 (palette de campagne, pas de charte permanente).
- **Grille de 6 colonnes**, marges de 64 px, quatre bandes séparées par des filets, pour hiérarchiser ce que la v0 mettait en concurrence.
- **Titre de bord à bord** comme point focal unique. Le -30 % est volontairement plus petit (environ 66 % du titre) pour ne pas lui faire concurrence.
- **Suppression des ondes, du globe et du pictogramme** de la v0 : retenue, aération, et formes non exécutables par le pont.
- **Une seule famille de caractères** (Helvetica Neue Condensed), avec Monument Extended pour les petites étiquettes.
- **Grain** placé sous les textes, pour la matière sans salir la lecture.

## Limites techniques rencontrées
1. **Défaut du pont**, corrigé : un groupe ne pouvait pas être créé dans un autre groupe. Corrigé et testé (`_integration-tests/build_layout-nested-group/v002`).
2. **Défaut du pont**, corrigé : les sorties JSON au-delà de 64 Ko étaient tronquées.
3. **Formes non disponibles** dans le pont : cercles et arcs, trame halftone, contours arrondis. Le cadre du prix est donc rectangulaire.
4. **Logo LEG1T** avec fond blanc intégré : il impose un traitement en Superposition, avec une légère dérive du bleu (+8 à +14) mesurée, invisible à l'œil.
5. **Logotype ATéMiT** en 254 × 168 px : illisible sur mobile, à 360 px.
6. **Affiche v0 absente du disque** : la comparaison « énergie street » n'est pas vérifiable.
7. **Licences des polices** non vérifiées.
8. **Contrôle v003** fait par le coordinateur, limité au seul changement, et non par le reviewer indépendant.

## Décisions attendues du fondateur
Voir `04-qa-v002.md` §6 et `01-direction.md` §10 : recoloration LEG1T et ATéMiT ; fichier ATéMiT HD ; logo FOR 2 KULTUR ; double signature des partenaires ; palette ; ondes, globe et pictogramme ; portée de « LE JOUR-J » ; licences ; format ; plage du grain.

---
# Mise à jour — v006 (direction v2 « la v0 comme base »), 2026-11-27
**Statut** : PASS QA (`04-qa-v006.md`), prêt pour la validation du fondateur. Il remplace la v003 comme proposition courante.
- PSD : `exports/2026-12-popup-createurs/v006/popup-createurs_1080x1350_v006.psd` ; aperçu : `..._v006_preview.png`
- Itérations de la direction v2 :
  - v004 : base v0 sans traits, titre en trame ;
  - v005 : logos réels, distorsion en filtre dynamique, corrections QA ;
  - v006 : trame recalibrée (pas de 10,8 px contre 11–11,5 dans la v0).
- Nouvelles opérations du pont, testées dans `_integration-tests/halftone-v0-style/` : halftoneMask, circles, softSpot, toSmartObject, filtres dynamiques ripple et motionBlur.
- Le logo FOR 2 KULTUR est un dérivé provisoire, extrait de la v0 en 255 × 215 px (`assets/derived/for2kultur/`).
- Les textes du titre et du -30% sont éditables dans leurs objets dynamiques. Preuve tirée du binaire du PSD ; les objets n'ont pas été ouverts.
- Mineur : le nom de document interne est resté « POPUP_CREATEURS_v005 », sans effet sur les fichiers.
- Décisions du fondateur : voir la liste consolidée dans `04-qa-v006.md`.

---
# Mise à jour — v009 (offres signées), 2026-11-27
**Statut** : PASS QA (`04-qa-v009.md`). Remplace la v006 comme proposition courante. Non diffusable tant que les décisions fondateur sont ouvertes.
- PSD : `exports/2026-12-popup-createurs/v009/popup-createurs_1080x1350_v009.psd` ; aperçu : `..._v009_preview.png`
- v007 a été écartée (lecture « équation »), v008 est passée en ITÉRATION NÉCESSAIRE. Les deux sont conservées.
- Décisions ouvertes : voir `04-qa-v009.md`, section « Décisions ».
