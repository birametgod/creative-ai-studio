# 02 — Notes de mise en page · Flyer LEG1T Black Friday & Noël

Rédigé par le graphic-designer le 2026-11-27. Statut : **maquette de proposition** ; validation par le fondateur sur l'aperçu.
Sources lues : CLAUDE.md, brief.md, 01-direction.md, les skills typography, art-direction, brand-identity et production-loop, `lib.jsx` (applyOps), `build_layout.jsx`, la spec du pop-up v009 (`projects/2026-12-popup-createurs/02-layout-v009.json`), la planche de référence fournie par le coordinateur (`keepitlocalstudio`, slide 1). Il n'y a pas encore de rapport QA.

## Fichiers
| Fichier | Statut |
|---|---|
| `02-layout-v001.json` | Première composition (piste A, -30% seul avec une bavure). **Remplacée** par A/B suite à la référence du fondateur. Conservée sans modification |
| `02-layout-v001-A.json` | **À construire.** Piste A : noir chaud, blanc cassé, accent orangé |
| `02-layout-v001-B.json` | **À construire.** Variante vert et jaune. Géométrie strictement identique à A ; seules les couleurs (et le nom des calques de teinte) changent |

Les métriques ci-dessous sont **mesurées** sur des builds de test réels (`exports/_integration-tests/bf-leg1t-spec/v001` à `v005`, `v005` = build exact des fichiers A et B) : `bounds` des calques renvoyés par le pont, et lecture des pixels du PNG (décodeur PNG Node dans le scratchpad). Empreinte SHA-256 de `Layer 1.psd` identique avant et après (`91f6b927…a822`).

---

## v001 (premier jet, piste A, remplacé)
- -30% DrukWide-Bold 200 pt, ligne de base 744, encre x 145 → 936 (792 px, 83 % de 952), capitale 150. Ripple 20 sur objet dynamique.
- Une seule copie fantôme : motionBlur 10, opacité 30, décalage +12 px.
- BLACK FRIDAY & NOËL en DrukWide-Bold 47/+15, ligne de base 540 ; conditions en HelveticaNeue-Bold 36/+40 (828 et 876) ; DM en HelveticaNeue-Bold 31/+20 (1256).
- Logo identique à la version A/B ci-dessous. Grain LINEARLIGHT 28 % (écart-type mesuré : 6,0).

---

## v001-A / v001-B — composition « pile de signal » d'après la référence du fondateur

### Ce qui vient de la référence (procédés seulement)
La slide 1 de keepitlocalstudio empile un mot quatre fois : copie en lignes de balayage, ligne pleine, bloc d'ondes, ligne pleine, puis une copie en lignes. Bichromie, grain fort, largeur presque pleine.
Transposé ici **sans rien copier** (ni logo, ni globe, ni texte, ni le « C » central) :
- le `-30%` est la seule ligne pleine ;
- une copie fantôme au-dessus et une au-dessous, découpées en lignes horizontales ;
- un bloc « signal » d'ondes entre la ligne pleine et le fantôme du bas ;
- le titre occupe 87,5 % de la largeur utile.

### Grille
- Format 1080 × 1350, marges de 64 px. Un seul axe centré à x = 540 pour tous les éléments.
- Colonne optique : la pile de -30% et le surtitre ont la même largeur d'encre (≈ 830 px), ce qui forme un bloc justifié sans aucun trait.
- Rythme vertical, de haut en bas (valeurs mesurées sur v005) :

| Zone | y (encre) | Élément |
|---|---|---|
| Logo | 80 → 159 | LEG1T mono, 188 × 80 px visibles |
| Surtitre | 235 → 283 (tréma compris), ligne de base 282 | BLACK FRIDAY & NOËL |
| Fantôme haut | 320 → 483, ligne de base 480 | -30% en lignes, 40 % |
| **Ligne principale** | 509 → 674, ligne de base 670 | **-30%** plein |
| Signal | 702 → 832 (masque) | ondes, centre (540, 767) |
| Fantôme bas | 862 → 1025, ligne de base 1022 | -30% en lignes, 40 % |
| Conditions | 1077 → 1155, lignes de base 1104 et 1152 | SUR TOUS NOS PRODUITS / JUSQU'AU 31 DÉCEMBRE |
| Appel | 1233 → 1262, ligne de base 1256 | DM @shoplegitstoree |

Écarts : 28 à 37 px entre les rangées de la pile (serrées comme la référence) ; 52 px entre la pile et les conditions ; 78 px d'air avant le DM, qui reste isolé en pied. Toute l'encre est dans x 118 → 963 et y 80 → 1262 (V4 respecté).

### Hiérarchie et polices (postScriptName vérifiés avec `list_fonts`)
| Niv. | Texte (exact) | Police | Corps / approche | Position (x, y ligne de base, centré) | Mesures |
|---|---|---|---|---|---|
| 1 | `-30%` | `DrukWide-Bold` | 210 pt / 0 | 540, 670 | encre x 124 → 957 (833 px = 87,5 % de 952), capitale ≈ 157 |
| 1 bis | `-30%` × 2 (fantômes) | `DrukWide-Bold` | 210 pt / 0 | 540, 480 et 540, 1022 | encre x 118 → 963 avec le flou |
| 2 | `BLACK FRIDAY & NOËL` | `DrukWide-Bold` | 49 pt / +15 | 540, 282 | encre x 127 → 955 (828 px), capitale ≈ 37 |
| 3 | `SUR TOUS NOS PRODUITS` | `HelveticaNeue-Bold` | 36 pt / +40 | 540, 1104 | capitale ≈ 26 |
| 3 | `JUSQU'AU 31 DÉCEMBRE` | `HelveticaNeue-Bold` | 36 pt / +40 | 540, 1152 | capitale ≈ 26 |
| 4 | `DM @shoplegitstoree` | `HelveticaNeue-Bold` | 31 pt / +20 | 540, 1256 | capitale ≈ 22 (V9 : ≥ 30 pt, ≥ 21 px) |

Rapports : capitale -30% / surtitre = 4,3 (V2 ≥ 2,8) ; surtitre 37 > conditions 26 > DM 22 (V3).

Justifications :
- **Druk Wide Bold** pour le -30% : la forme large porte la masse sur une seule ligne courte et diffère du Futura condensé du pop-up. Futura-CondensedExtraBold, mesuré au même corps, ne fait que 440 px de large.
- **Druk Wide Bold aussi pour le surtitre**, et non Monument Extended Regular (mesuré : les espaces de Monument creusent des trous dans « BLACK FRIDAY  & NOËL »). Une famille de moins ; la hiérarchie se fait par le corps. Le glyphe **Ë** existe dans Druk Wide (vérifié sur le rendu).
- **Helvetica Neue Bold** pour les niveaux 3 et 4 : lisibilité aux petits corps, en négatif sur fond granuleux (le Medium s'amincit sur fond sombre).
- Saisie dans la casse exacte, sans option Capitales, sans contour ni ombre.

### Traitement de la pile -30% (03_TYPOGRAPHIE)
- **Ligne principale** : texte → objet dynamique `N1 -30% (objet dynamique)`, **ripple 20, medium**. Le chiffre reste net, plein, sans trame (décision du coordinateur), et éditable par double-clic.
- **Fantômes** (`N1 -30% FANTOME HAUT` / `BAS (objet dynamique)`) : texte → `halftoneMask` (radius 4, gris 110, angle 0, points pleins) → objet dynamique → **motionBlur 0°, 14 px** → opacité **40 %**. Les points alignés sur une grille à 0° se fondent horizontalement en lignes de balayage régulières (environ une ligne toutes les 8 px), comme sur la référence. La copie unique de la v001 (bavure à droite) est supprimée : les fantômes jouent désormais ce rôle.
- **Signal** (groupe `SIGNAL_ONDES`) : opération `circles`, 16 cercles concentriques de 5 px d'épaisseur, rayons 84 → 414 par pas de 22, centre (540, 767), puis `maskRect` du groupe sur [124, 702, 956, 832], donc la même largeur que le -30%. Seuls apparaissent des arcs presque verticaux, « ((((( ))))) ». Les rayons < 84 ont été retirés après le test v004 : ils formaient une cible fermée au centre, qu'on aurait pu lire comme un symbole. Le centre reste vide, sans le « C » de la référence.

### Texture (02_TEXTURE)
Calque `GRAIN ANALOGIQUE` : gris 128, bruit monochrome 12, flou gaussien 0,4, **mode Lumière linéaire, opacité 34 %**. L'Incrustation (Overlay) ne rend presque rien sur un fond quasi noir (écart-type mesuré : 1,7) ; la Lumière linéaire ajoute le bruit de façon presque symétrique. Écart-type de luminance mesuré sur 200 × 160 px de fond : **A 7,1 ; B 8,2** (V10 : 4 à 10). Fond moyen rendu : A ≈ (18,17,16) ; B ≈ (11,55,28). Le grain est sous la typographie, pour garder les petits corps propres.

### Logo LEG1T (04_LOGO / LOGO_LEG1T_MONO) — recoloration signalée, à valider
- `placeImage` de `brands/leg1t/logos/Layer 1.psd`, `fit: "contain"`, **box [428,25 ; −19,6 ; 651,75 ; 248,6]** (223,5 × 268,2, ratio 4500:5400 du canevas, aucune déformation).
- Visible mesuré : **x 446 → 633, y 80 → 159 (188 × 80 px)**, centré sur x 539,5. Les fractions données (≈ 84 % de la largeur ; centre visible à 0,539 de la hauteur) placent le centre 5,5 px trop bas sur ce document : centre réel mesuré à **0,517** de la hauteur de box. La box a été recalée d'après la mesure (premier test : visible à y 59, dans la marge).
- Traitement mono éprouvé : groupe en SCREEN, original, Inverser écrêté, couleur unie en Produit écrêtée.
  - **A** : `TEINTE BLANC CASSE LEG1T (a valider)` = **(235,228,216)**, calculé par c = (cible − fond)/(1 − fond/255) pour une cible (236,230,218) sur (16,15,14). Rendu mesuré : maximum (236,230,218).
  - **B** : `TEINTE JAUNE LEG1T (a valider)` = **(245,190,0)**, la valeur validée au rendu de la v009 du pop-up sur le même fond. Rendu attendu ≈ (245,204,27) : en SCREEN, le bleu ne peut pas descendre sous celui du fond (limite connue).
- Le logo ne porte jamais l'accent (piste A).

### Palettes
| | Fond | Texte (niv. 2 à 4) | -30%, fantômes, signal | Logo |
|---|---|---|---|---|
| A | (16,15,14) | (236,230,218) | (232,150,52), accent provisoire du coordinateur | blanc cassé |
| B | (8,55,27), fond de la v009 | (245,204,5) | (245,204,5) | jaune |

Contraste A (calculé) : blanc cassé sur fond ≈ 15:1 ; accent sur fond ≈ 8:1 (V8).

### Structure des calques (du bas vers le haut)
Background · `02_TEXTURE` (GRAIN ANALOGIQUE) · `03_TYPOGRAPHIE` (N2, fantôme haut, N1, SIGNAL_ONDES, fantôme bas, N3 × 2, N4) · `04_LOGO` › `LOGO_LEG1T_MONO`. 32 opérations par spec.

### Écarts avec 01-direction.md (à arbitrer par le fondateur)
1. **Ondes (`circles`)** : la direction les interdit (§6, §7, V13) comme motif propre au pop-up. Elles sont réintroduites **à la demande du coordinateur**, d'après la référence fournie par le fondateur. Elles sont isolées dans `SIGNAL_ONDES` : pour les retirer, il suffit de masquer le groupe, et la pile reste équilibrée.
2. **Accent hors du seul -30%** (V6, piste A) : les fantômes et le signal sont dans l'accent, parce qu'ils forment avec le -30% un même bloc, comme sur la référence. Alternative : passer `SIGNAL_ONDES` en blanc cassé.
3. **Variante B** : elle reprend le fond et le jaune du pop-up. La direction prévenait du risque de confusion avec l'offre du pop-up (Q1).
4. **Largeur du -30%** à 87,5 % de la largeur utile (V2 : 70 à 90 %, donc dans la limite), pour « remplir presque toute la largeur ».
5. **Calques texte** : 4 calques texte au premier niveau ; les trois `-30%` sont des textes dans des objets dynamiques (éditables par double-clic). Il n'y a aucun texte ajouté.

### Point bloquant technique : l'apostrophe
Dans tous les builds de test, Photoshop **convertit `JUSQU'AU` en `JUSQU’AU`** (U+2019) : le contenu du calque relu par le pont contient l'apostrophe typographique. Cela vient de la préférence « guillemets typographiques » de Photoshop au moment où le script affecte `contents`. La spec contient bien l'apostrophe droite (U+0027), mais aucune opération d'applyOps ne peut l'empêcher. Correctif possible, **hors de mon périmètre** (modification du pont, à décider par le coordinateur) : `app.preferences.smartQuotes = false` avant `addText`, avec restauration ensuite. Sinon, faire valider l'apostrophe typographique par le fondateur (Q5 de la direction).

### À vérifier au QA
- Lisibilité en vignette de 270 px : le -30% principal doit dominer les fantômes. Sur le test, les fantômes à 40 % se lisent comme une texture, et le -30% reste le seul plein.
- Ripple : bords ondulés ≤ 6 px (V11).
- Rendu du jaune du logo en B : bleu ≈ +22.
- V15 (raccord avec la slide VHS) : non vérifiable pour l'instant.
