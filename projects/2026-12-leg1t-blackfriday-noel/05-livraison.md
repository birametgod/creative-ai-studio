# Livraison — Carrousel LEG1T « Black Friday & Noël », version A (2026-11-27)
**Statut** : proposition à valider par le fondateur. Non publiée.

## Carrousel final : `exports/2026-12-leg1t-blackfriday-noel/v004/carrousel-A/` (10 slides, 1080 × 1350, pixels carrés)
| # | Fichier | Origine |
|---|---|---|
| 1 | slide01_flyer.png / .psd | Flyer A v002 (ondes à 60 %) ; QA : PRÊT (04-qa-flyer-v001.md) |
| 2 | slide02_vhs-logo.mp4 | Rendu identique à la slide aimée du fondateur, avec le défaut de pixels non carrés (133:135) corrigé dans vhs_logo.sh |
| 3–9 | slide03_marche-aux-puces … slide09_evenement | Montages rythmés de l'agent vidéo (03-montage-edl-v003.json), sources dans exports/videos |
| 10 | slide10_produit-atelier.mp4 | Slide conservée par le fondateur |

- **Versions sans habillage** (look VHS, sans logo) : `v004/_intermediaires/*_vhs.mp4`.
- **Fichiers écartés** : slide06_scene.mp4 a été déplacé dans `v004/_ecartes/`. Les rendus de v003/carrousel-A, en pixels non carrés, ne sont pas à utiliser.

## Décisions attendues du fondateur
1. **Logo d'habillage centré sur les slides 3 à 9** : il couvre des visages et des pièces. Trois options : le monter, le réduire, ou le retirer (la référence du montage n'a aucun texte).
2. **Droits** :
   - IMG_3484 : écusson de fédération et logo d'équipementier ;
   - IMG_1036 : écran géant de stade.
3. **Pièces à confirmer comme LEG1T** :
   - IMG_1233 : veste orange à motif masque, tenue à flammes ;
   - le plan au t-shirt portrait tiré du film.
4. **Accent orangé** (232,150,52) : valeur provisoire.
5. **Apostrophe typographique** dans JUSQU’AU.

## Limites
- **Conversion HDR vers SDR** : approchée, par un LUT maison, faute de zscale ou libplacebo.
- **Gros plans** : aucun vrai gros plan produit dans les rushs ; les macros sont des recadrages.
- **Rushs sombres ou teintés** : le caméscope est sombre et doux ; IMG_9147 et IMG_4712 sont teintés en rouge par l'éclairage, sans correction pour ne pas fausser les pièces.
- **Son** : masters muets, le son est à poser dans Instagram.

## Mise à jour — flyer vidéo v005
- **Fichier** : `v005/carrousel-A/slide01_flyer-video_scene-stade_v005.mp4`, 8,37 s, 1080 × 1350, pixels carrés. Couverture : `..._v005_couverture.png`.
- **Changements**, d'après le retour du fondateur :
  - -30% à 72 % d'opacité dans la bande y 500–690, sans changer sa couleur ;
  - dégradé allégé (`v005/sources-fusion/scrim-leger_1080x1350.png`).
- **Inchangé** : le fond (`v004/_intermediaires/slide06_scene-stade_vhs.mp4`), les textes et le logo.
- **Abandonnée** : la mention « bonnet à -50% », à la demande du fondateur.

## Mise à jour — slide 8 v005 (toit, atelier et pirogue)
- **Fichier** : `exports/2026-12-leg1t-blackfriday-noel/v005/carrousel-A/slide08_toit-atelier-pirogue.mp4`, 13,2 s, 20 plans, 1080 × 1350, SAR 1:1, 30 i/s, muet.
- **Composition** : les 12 plans de la v004, puis 8 plans de la pirogue, finale comprise. EDL : `03-montage-edl-slide08-v005.json`.
- **Chaîne** : montage_edl.py, puis vhs_grade.sh, puis overlay_screen.sh (habillage A). Source vérifiée inchangée (SHA-256).
- **Limites** : source en 480 px de large, donc image douce ; le logo centré couvre encore les visages sur la pirogue.

## Mise à jour — slide 8 v006 (fusion équilibrée)
- **Fichier** : `exports/2026-12-leg1t-blackfriday-noel/v006/carrousel-A/slide08_toit-atelier-pirogue.mp4`, 11,07 s, 19 plans, 1080 × 1350, SAR 1:1, 30 i/s, muet. Planche : `v006/planche_slide08.jpg`.
- **Montage** : alternance toit / pirogue / atelier, pirogue en 2e plan (0,6 s), finale pirogue sur les 1,8 dernières secondes de la vidéo. EDL : `03-montage-edl-slide08-v006.json`.
- **Répartition** : toit 5 plans (le rush IMG_0647 n'a qu'environ 2,5 s utiles avec personne ; les nouveaux plans de toits vides ont été écartés), atelier 7, pirogue 7.
- **Décision** : le logo d'habillage reste sur les slides 3 à 9 (fondateur, 2026-11-28).
- **Sources** : SHA-256 inchangées.

## Mise à jour — slide 1 v006 « BLACK DECEMBER » (2026-11-28)
- **Pourquoi** : un commentaire sur le brouillon (« Juste Noël non ? … black Friday est passé ») ; publication prévue le 29/11, après le Black Friday (27/11). Le fondateur choisit « BLACK DECEMBER », sans mention de Noël.
- **Flyer** : `v006/flyer/slide01_flyer_black-december_v006.psd/.png`. Spec `02-layout-v006-black-december.json` (v002-A, seul le titre N2 change : « BLACK DECEMBER », DrukWide-Bold 58 pt au lieu de 49). Exécution : `03-execution-flyer-v006.json`.
- **Vidéo** : `v006/carrousel-A/slide01_flyer-video_black-december_v006.mp4` (8,37 s, 1080 × 1350, SAR 1:1, 30 i/s, muet) + `_couverture.png`. Même recette que la v005 ; couche texte `v006/sources-fusion/flyer-elements_alpha_black-december_1080x1350.png` (bande titre y 190–310 remplacée, alpha tiré de la luminance du nouveau flyer). Planche : `v006/planche_slide01_black-december.jpg`.
- v002 et v005 conservées.

## Mise à jour — nouvelle slide « fusion 6 vidéos » v007 (2026-11-29)
- **Demande** : fusionner les 6 vidéos ajoutées dans `exports/videos` (IMG_9064, IMG_7299, IMG_1507, IMG_9100, IMG_9073, IMG_1544 ; identiques aux copies de Downloads, SHA-256 vérifiés avant et après).
- **Fichier** : `v007/carrousel-A/slide_fusion6_parcs.mp4`, 9,0 s, 14 plans, 1080 × 1350, SAR 1:1, 30 i/s, muet. Planches : `v007/planche-test_slide-fusion6.jpg`, `v007/planche_slide-fusion6.jpg`.
- **Montage** : alternance pont / colonnes / grotte / herbe / rondins, grille 100 BPM, finale pont large 1,2 s. EDL `03-montage-edl-slide-fusion6-v007.json`. Chaîne : montage_edl.py, vhs_grade.sh (none none), overlay_screen.sh (habillage A).
- **Écarté** : IMG_1544 (groupe de dos, trop lointain).
- **À confirmer** : que toutes les pièces visibles sont LEG1T ; place dans le carrousel (11 slides si la slide 6 reste).

## Mise à jour — slide fusion6 v008 (2026-11-29)
- Fondateur : « commence par celle ci » (IMG_9073). Ouverture sur le plan large des rondins (IMG_9073, 0,3 s). Mêmes plans que la v007, ordre réorganisé pour éviter deux plans IMG_9073 de suite. EDL `03-montage-edl-slide-fusion6-v008.json`.
- Fichier : `v008/carrousel-A/slide_fusion6_parcs_v008.mp4` (9,0 s, 1080 × 1350, SAR 1:1, 30 i/s, muet). Planche : `v008/planche_slide-fusion6_v008.jpg`. v007 conservée.

## Mise à jour — slide fusion6 v009 (2026-11-29)
- Fondateur : IMG_7299 « revient beaucoup trop ». Passage de 4 à 2 plans (rire B1, dos imprimé B4) ; danse B2 et groupe B3 retirés. 13 plans, 7,8 s. EDL `03-montage-edl-slide-fusion6-v009.json`.
- Fichier : `v009/carrousel-A/slide_fusion6_parcs_v009.mp4`. Planche : `v009/planche_slide-fusion6_v009.jpg`. v007 et v008 conservées.

## Mise à jour — story « merci » v010 (2026-11-29)
- Fondateur : ajouter « Merci à tous ceux qui ont porté nos pièces cette année » directement dans la vidéo de la story (slide 2, logo VHS).
- Texte : Photoshop, Gotham-Bold 30 pt, approche 60, blanc cassé (236,230,218), deux lignes centrées à y 1010 et 1054, sous la ligne -30 %. Spec `02-texte-merci-v010.json`, exécution `03-execution-texte-merci-v010.json`, PSD/PNG dans `v010/story-merci/`.
- Vidéo : `v010/story-merci/slide02_vhs-logo_merci_v010.mp4` (9,97 s, 1080 × 1350, SAR 1:1, 30 i/s, muet). Fusion en mode Écran à 90 %, texte en fondu de 1,2 à 1,8 s. Planche : `planche_merci_v010.jpg`. Slide 2 d'origine (v004) inchangée.
- Emoji 🙏🏿 non intégré (rendu couleur non garanti dans Photoshop) : à ajouter dans Instagram si voulu.

## Mise à jour — story « merci » v011, texte en effet VHS (2026-11-29)
- Fondateur : « avec l'effet vhs ». Le texte reçoit le traitement du logo de vhs_logo.sh : gblur 0,9, rgbashift rouge -4 / bleu +4, grain 10, lignes de balayage (1 px sur 3, noir 30 %), fondu 1,2 → 1,8 s, fusion Écran à 90 %.
- Fichier : `v011/story-merci/slide02_vhs-logo_merci-vhs_v011.mp4` (10,0 s, 1080 × 1350, SAR 1:1, muet). Contrôles : `detail_texte_v011.jpg`, `planche_merci-vhs_v011.jpg`. v010 conservée.
