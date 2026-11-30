# 02 — Notes de mise en page · v001

Rédigé le 2026-11-27 par le graphic-designer. Spec : `02-layout-v001.json` (47 opérations, JSON validé, noms de calques uniques, NON exécutée).
Statut : maquette de proposition. Les recolorations des logos LEG1T et ATéMiT sont **à valider par le fondateur** (Q2 et Q3 de la direction).

## Sources lues
CLAUDE.md, brief.md, 01-direction.md (suivie telle quelle : direction « Affiche-grille »), skills typography, art-direction, brand-identity et production-loop, `integrations/photoshop/jsx/lib.jsx` (applyOps), `build_layout.jsx`, `exports/_integration-tests/photoshop-logo-mono/v001/spec.json`. Il n'existe pas encore de rapport QA : c'est la première version.

## Méthode de mesure
Les largeurs, approches et hauteurs ont été **mesurées avec CoreText** sur les polices installées (petit outil Swift compilé dans le scratchpad, en lecture seule, sans toucher au projet), et non estimées avec un coefficient moyen. On a relevé l'emprise de l'encre (ink bounds) de chaque ligne et la hauteur de capitale (0,721 em pour Helvetica Neue Condensed Black et Bold ; 0,70 em pour Monument Extended). Les approches latérales (side bearings) sont compensées dans x pour que l'encre tombe juste sur la marge. Limite : le moteur de texte de Photoshop peut appliquer le crénage un peu autrement que CoreText, donc **les positions au pixel près restent à vérifier au QA**.
La présence des glyphes ®, ×, é, É, %, €, =, –, +, [, ] et À a été vérifiée dans chaque police utilisée : aucun ne manque.

## Grille
- Document 1080 × 1350 px, 72 ppi (1 pt = 1 px), sRGB. Fond (24,58,38).
- Marges : 64 px sur les quatre côtés. Largeur utile : x 64 → 1016, soit 952 px.
- 6 colonnes de 138,67 px, gouttière 24 px. Colonnes 1 à 3 : x 64 → 528. Colonnes 4 à 6 : x 552 → 1016. Le filet vertical est centré dans la gouttière (x 539–541).
- Colonne droite des offres et des infos : le texte démarre à **x 576**, c'est-à-dire au début de la colonne 4 plus 24 px de retrait. Sans ce retrait, le texte collerait au filet (11 px).
- Rythme vertical : environ 50 px entre chaque filet et la capitale (ou la ligne de base) la plus proche.

| Zone | Emprise (y) | Contenu |
|---|---|---|
| A | 67 → 86 (ligne de base 86) | ligne partenaires |
| B | 122 → 546 | titre, lignes de base 350 et 546 |
| filet H1 | 594–596 | |
| C | 646 → 894 | offres sur 2 colonnes, filet vertical 646–894 |
| filet H2 | 944–946 | |
| D | 987 → 1103 | date et horaire à gauche ; lieu et adresse à droite |
| filet H3 | 1153–1155 | |
| E | 1186 → 1258 | bande des logos, hauteur visible 72 px |

## Hiérarchie, polices et corps (postScriptName vérifiés avec `list_fonts`)
| Niveau | Calque | Texte | Police | Corps / approche | Position (ligne de base) |
|---|---|---|---|---|---|
| 1 | TITRE L1 POP-UP | POP-UP | HelveticaNeue-CondensedBlack | 313,3 / 0 | x 52,4 · y 350 |
| 1 | TITRE L2 CREATEURS | CRÉATEURS | HelveticaNeue-CondensedBlack | 200,4 / 0 | x 59,4 · y 546 |
| 2 | OFFRE -30% | -30% | HelveticaNeue-CondensedBlack | 132 / 0 | x 60,3 · y 741 |
| 2 | PACK prix = 100 EUR | = 100 € | HelveticaNeue-CondensedBlack | 84 / 0 | x 598,1 · y 822 |
| 3 | INFO DATE | SAMEDI 05 DÉCEMBRE | HelveticaNeue-CondensedBold | 50 / 0 | x 62,9 · y 1032 |
| 3 | INFO HORAIRE | 11H – 18H | HelveticaNeue-CondensedBold | 50 / 0 | x 61,9 · y 1103 |
| 3 | INFO LIEU | TITI PALACIO | HelveticaNeue-CondensedBold | 50 / 0 | x 575,4 · y 1032 |
| 4 | PACK liste produits | CEINTURE + BOXER + MARCEL | HelveticaNeue-CondensedBold | 36 / 0 | x 574,7 · y 711 |
| 4 | OFFRE SUR TOUTE LA SELECTION | SUR TOUTE LA SÉLECTION | HelveticaNeue-Medium | 28 / +20 | x 63,1 · y 793 |
| 4 | INFO ADRESSE L1 / L2 | 17 BOULEVARD MORLAND / 75004 PARIS | HelveticaNeue-Medium | 26 / +20 | x 574,6 / 575,1 · y 1071 / 1103 |
| 4 | PACK etiquette, LE JOUR-J etiquette | PACK / LE JOUR-J | MonumentExtended-Regular | 24 / +80 | x 575 · y 663 / 894 |
| 5 | LIGNE PARTENAIRES | FOR 2 KULTUR® × ATéMiT® × LEG1T® | MonumentExtended-Regular | 22 / +40 | x 63,1 · y 86 |
| — | [LOGO FOR 2 KULTUR À FOURNIR] | (placeholder imposé par le brief) | HelveticaNeue-CondensedBold | 22 / 0, centré | x 229 · y 1230 |

Toute la typographie est en jaune (240,200,30), ferrée à gauche, avec une échelle de 100 %, sans option de capitales (les textes sont saisis dans leur casse exacte, donc « ATéMiT » est saisi tel quel), sans contour ni ombre.

### Calculs du titre de bord à bord (V6)
- Largeur d'encre mesurée à 100 pt : POP-UP 303,9 px (approche gauche 3,7) ; CRÉATEURS 475,1 px (approche gauche 2,3).
- Corps = 952 / largeur d'encre × 100. POP-UP : 313,3 pt (capitale 225,9 px). CRÉATEURS : 200,4 pt (capitale 144,5 px).
- x = 64 − approche gauche × corps / 100. POP-UP : 64 − 11,6 = 52,4 ; CRÉATEURS : 64 − 4,6 = 59,4. Les deux bords droits d'encre calculés tombent à 1016,1.
- Accent (V19) : le haut du É de CRÉATEURS est à 182,4 px au-dessus de la ligne de base, donc à y 363,6. La ligne de base de POP-UP est à y 350 : l'écart vaut **13,6 px**, pour 12 px minimum. La marge est faible, à contrôler en priorité.
- Haut d'encre de POP-UP (dépassement du O) : y 121,9, soit 36 px sous la ligne de base des partenaires.

### Hiérarchie titre / offre (V5)
Capitale de « -30% » : 95,2 px, soit **65,9 %** de la capitale de CRÉATEURS (144,5 px). Le seuil est de 70 %. « = 100 € » a une capitale de 60,6 px.

### Contrôle des largeurs de colonne
- Colonne gauche (≤ 464 px) : -30% 282,6 ; SUR TOUTE LA SÉLECTION 373 ; SAMEDI 05 DÉCEMBRE 446,5 (bord droit vers x 511). C'est pour tenir dans la colonne que la date passe de 56 à 50 pt.
- Colonne droite (x 576 → 1016, 440 px) : CEINTURE + BOXER + MARCEL 433,2 px à 36 pt, bord droit vers x 1009,5. C'est la ligne la plus serrée de la composition. À 40 pt, elle dépasserait (481 px).

## Justification des choix
- **Titre** : condensé Black et justification forcée par le corps de chaque ligne, sans approche ajoutée. C'est le seul « effet » autorisé par la direction (§4.3). L'aplat plein remplace le halftone de la v0, pour une densité de jaune maximale.
- **Offres** : deux colonnes séparées par un filet vertical qui s'arrête aux textes (de la capitale de PACK à la ligne de base de LE JOUR-J), sans toucher les filets horizontaux, pour garder de l'air. « -30% » est la masse forte de gauche. À droite, « = 100 € » reçoit son poids d'un cadre rectangulaire de 2 px (groupe CADRE_PRIX, quatre aplats, extérieur 576,735 → 891,849, environ 24 px de marge intérieure), qui remplace le cadre arrondi de la v0. Les étiquettes PACK et LE JOUR-J sont en Monument Extended 24 avec une approche de +80 : le contraste entre ce très large et le condensé apporte la touche expérimentale, à petite échelle. LE JOUR-J reste dans la colonne du pack (Q8).
- **Infos** : même grille en deux colonnes que les offres, pour que tout s'aligne sur deux axes (x 64 et x 576). La date et le lieu partagent la ligne de base 1032 ; l'horaire et la 2e ligne d'adresse partagent la ligne de base 1103. L'adresse en Medium 26 est nettement en retrait de « TITI PALACIO » : elle passe au niveau Détail. Le pictogramme de lieu est supprimé.
- **Partenaires** : la ligne texte exacte est en tête, ferrée à gauche comme le reste. La bande des logos est en pied, dans l'ordre du texte, avec des **hauteurs visibles égales (72 px)** et des **espacements égaux (171,7 px)** entre les bords visibles, sur toute la largeur utile.
- **Grain** : calque pixel gris 128, bruit gaussien monochrome de 12 %, flou gaussien de 0,4 px, mode Incrustation, opacité 30 %, dans `02_TEXTURE`, au-dessus du fond et sous tout le reste. Estimation : écart-type de luminance d'environ 3 niveaux sur le vert. Ce chiffre reste à mesurer (V11).
- Aucune forme ronde, aucun ornement, aucun texte ajouté en dehors du placeholder.

## Logos (objets dynamiques, `fit: "contain"` uniquement, aucune déformation)
### LEG1T — `brands/leg1t/logos/Layer 1.psd` (canevas 4500 × 5400) — recoloration À VALIDER
- Mesure reprise de la direction (test d'intégration) : avec un canevas placé de 500 × 600, l'emprise visible est de 422 × 179. Fractions : 0,844 de la largeur et 0,2983 de la hauteur. Ratio visible : 2,358.
- Pour une hauteur visible de 72 : canevas à 72 / 0,2983 = 241,4 px de haut, et 241,4 × 4500 / 5400 = 201,1 px de large. Largeur visible : 0,844 × 201,1 = 169,7 px.
- Bord visible droit calé sur la marge (1016), donc centre à x 931,15 ; centre vertical à y 1222. **Box = [830,6, 1101,3, 1031,7, 1342,7]**. La box dépasse volontairement la marge et chevauche le filet H3 et la zone D. Cette partie du canevas est le fond blanc, qui devient noir après Inverser et Produit, et donc invisible en Superposition (SCREEN). Le dessin visible attendu se situe vers x 846 → 1016 et y 1186 → 1258.
- Traitement validé par le test : groupe `LOGO_LEG1T_MONO` en SCREEN, avec l'original, Inverser écrêté et une couleur unie en Produit (MULTIPLY) écrêtée.
- **Changement par rapport au test** : la couleur unie passe à **(238,184,0)** au lieu de (240,200,30), pour compenser l'éclaircissement du mode SCREEN sur le vert (Q2, §4.5). Calcul : c = (cible − fond) / (1 − fond / 255). Rendu attendu sur le fond (24,58,38) : environ **(240,200,38)**, soit un écart de 8 sur B, sous le seuil de 15 du critère V15. Le grain modifie très légèrement le fond.

### ATéMiT — `brands/atemit/logos/unnamed.png` (254 × 168) — recoloration À VALIDER
- Hauteur visible de 72, donc 72 × 254 / 168 = 108,9 px de large. **Échelle de 42,9 %**, sans agrandissement (V13).
- **Box = [565,7, 1186, 674,6, 1258]**, dont le ratio est égal à celui de la source. Couleur unie (240,200,30) en mode Normal, écrêtée sur le logo, dans le groupe `LOGO_ATEMIT` : pas d'Inverser ni de SCREEN, car le PNG est noir sur fond transparent.

### FOR 2 KULTUR — absent
Le groupe `PLACEHOLDER_FOR_2_KULTUR` contient un cadre de filets de 2 px (quatre aplats, x 64 → 394, y 1186 → 1258, de même hauteur que les logos) et le texte « [LOGO FOR 2 KULTUR À FOURNIR] » centré. Le cadre fait 330 px de large parce que le texte doit rester sur une ligne à 22 pt minimum (V8) : il pèse donc plus lourd que les deux logos. C'est provisoire : il sera remplacé par le logo réel, à la même hauteur visible.

## Structure des calques (de bas en haut)
Background (fond uni) · `02_TEXTURE` · `03_TITRE` · `04_OFFRES` (dont `CADRE_PRIX`) · `05_INFOS` · `06_FILETS` · `07_PARTENAIRES` (ligne texte, `PLACEHOLDER_FOR_2_KULTUR`, `LOGO_ATEMIT`, `LOGO_LEG1T_MONO`). Le nommage `06_FILETS` / `07_PARTENAIRES` s'écarte un peu de l'exemple de la direction (§3), qui ne prévoyait pas de groupe pour les filets : il les isole pour qu'ils soient faciles à modifier.

## Points à risque à vérifier au QA
1. **V6 titre** : bords d'encre de POP-UP et de CRÉATEURS à ±6 px de 64 et de 1016. Un crénage Photoshop différent de CoreText peut décaler le bord droit. Si c'est le cas, corriger en v002 avec le corps : Δcorps ≈ corps × écart / 952.
2. **V19 accent** : l'écart prévu entre le É et la ligne de base de POP-UP n'est que de 13,6 px.
3. **CEINTURE + BOXER + MARCEL** : bord droit prévu vers 1009,5, pour une limite à 1016.
4. **Emprise visible du logo LEG1T** : la box suppose un dessin centré dans le canevas, d'après les fractions mesurées sur le test. Vérifier qu'il occupe bien 72 px de haut, et que son bord droit est à ≤ 1016 et son bord haut vers 1186.
5. **V15** : jaune rendu du LEG1T, attendu vers (240,200,38). Jaune rendu de l'ATéMiT, qui comporte des bords anticrénelés.
6. **V11** : écart-type du grain (estimé à environ 3), et netteté des petits corps.
7. **V7** : le ® de la ligne partenaires a son haut d'encre estimé à y ≈ 67, soit 3 px seulement sous la marge.

## Changements par rapport à la version précédente
Aucun : c'est la première version (v001).

---

## v002 — changements

Rédigé le 2026-11-27 à partir de `04-qa-v001.md` et de l'aperçu v001, que j'ai ouvert et regardé. Nouvelle spec : `02-layout-v002.json`. La v001 n'a pas été modifiée. Six opérations sur 47 changent ; toutes les autres sont identiques octet pour octet (comparaison faite par script). Les points du QA relevant d'une « décision fondateur » restent tels quels : recolorations, placeholder, double signature, palette, LE JOUR-J, polices et format.

| Point QA | Calque / opération | Modification | Avant (v001) | Après (v002) |
|---|---|---|---|---|
| V6 (bloquant) : CRÉATEURS finissait à x 1004 | `TITRE L2 CREATEURS` | Corps recalculé sur la largeur réellement rendue par Photoshop : 942 colonnes à 200,4 pt, pour une cible de 952 colonnes (x 64 → 1015), soit 200,4 × 952 / 942 = 202,5 | corps 200,4 ; x 59,4 | corps **202,5** ; x **60,4** |
| V6 / V19 : garder l'écart de l'accent ≥ 12 px | `TITRE L2 CREATEURS` | Ligne de base abaissée pour compenser la montée de l'accent (≈ +1,9 px à 202,5 pt) | y 546 (accent mesuré à 363, écart 13 px) | y **549** (accent prévu vers 364, écart ≈ 14 px) |
| V7 : colonne de pixels à x 63 et x 1016 | `TITRE L1 POP-UP` | Corps réduit et x décalé : encre prévue de x 64 à 1015 | 313,3 ; x 52,4 | **312,6** ; x **53,4** (ligne de base 350 inchangée) |
| V7 : colonne à x 63 | `OFFRE -30%` | Décalage de +1 px | x 60,3 | x **61,3** |
| V7 + A2 : LEG1T 1 px dans la marge et 5 px trop bas | `LOGO LEG1T - original Layer 1.psd` | Box décalée de −1 en x et −5 en y, même taille | [830,6 ; 1101,3 ; 1031,7 ; 1342,7] | **[829,6 ; 1096,3 ; 1030,7 ; 1337,7]** : visible prévu de x 845 à 1015, y 1186 → 1258, centre 1222 |
| A1 : ATéMiT trop léger | `LOGO ATEMIT - original unnamed.png` | Hauteur visible portée à 82 px, soit 82 × 254 / 168 = 124,0 de large. **Échelle de 48,8 %**, donc ≤ 100 % : source de 254 × 168 px à 72 ppi, vérifiée avec `sips`, placée à sa taille native. Centre vertical 1222. Espacements recalculés pour rester égaux entre les bords visibles : (951 − 330 − 124,0 − 169,7) / 2 = **163,65 px**. Écart de hauteur avec LEG1T (72) : 13,9 %, dans les ±15 % de V14 | [565,7 ; 1186 ; 674,6 ; 1258] (109 × 72, 42,9 %) | **[557,65 ; 1181 ; 681,63 ; 1263]** (124 × 82, 48,8 %) |
| V11 (bloquant) : écart-type du grain à 1,72 | `setProps` sur `GRAIN (bruit mono)` | Opacité relevée ; bruit (12 %), flou (0,4 px) et mode Incrustation inchangés | opacité 30 % | opacité **48 %** |
| V9 (mineur) : 1 pixel LEG1T à 13 du segment vert–jaune | — | **Aucune modification**, comme demandé : documentation seulement (voir ci-dessous) | — | — |

**Remarque sur A1.** J'ai pris des espacements strictement égaux entre bords visibles. La box obtenue (centre x 619,64) diffère donc de moins de 0,6 px de celle que proposait le QA ([558,1 ; 1181 ; 682,2 ; 1263], centre 620,15).

**V11 : écart à la direction, à documenter.** La plage du §4.4 prévoit une opacité de 15 à 30 %, mais, à 30 %, le grain ne mesurait que 1,72. Il fallait donc sortir de la plage pour atteindre le seuil V11 (≥ 2). J'ai choisi une seule entorse, sur l'opacité (**48 %**, au-dessus de la plage de 15 à 30 %), plutôt que sur le bruit (8 à 12 %). Le bruit garde ainsi son caractère fin et l'écart ne porte que sur un paramètre. En mode Incrustation sur un fond foncé, l'écart-type varie linéairement avec l'opacité. Estimation : 1,72 × 48 / 30 ≈ **2,75**, au centre de la cible QA de 2,5 à 3,5, à remesurer. Si la direction préfère tenir l'opacité dans sa plage, l'option équivalente est : bruit 19 % à opacité 30 % (estimation ≈ 2,7), qui sort à son tour de la plage du bruit. Le creative-director doit élargir l'une des deux plages ; le fondateur valide.

**V9 : documentation seulement.** Le mode SCREEN du traitement LEG1T ne peut pas rendre un bleu inférieur à celui du fond (B = 38). Le rendu jaune du logo est donc au mieux (240,200,38), avec des pixels isolés jusqu'à 13 du segment vert–jaune (1 pixel sur 1 458 000 en v001). Aucune correction possible sans changer le traitement : c'est la décision fondateur n° 1 (Q2).

**À remesurer au QA v002** : encre de CRÉATEURS et de POP-UP de x 64 à 1015 (±6) ; écart entre l'accent du É et la ligne de base de POP-UP ≥ 12 (prévu ≈ 14) ; écart-type du grain (prévu ≈ 2,75) ; bande des logos avec LEG1T de y 1186 à 1258 et ATéMiT de 1181 à 1263 ; espacements égaux (≈ 164 px).

## v003 — changements (coordinateur, sur demande du QA v002)
| Point QA | Modification | Avant | Après |
|---|---|---|---|
| V7 : anticrénelage du S de CRÉATEURS sur la colonne x = 1016 (17 px, couverture ≤ 51 %) | corps de CRÉATEURS uniquement ; x et y inchangés | 202,5 pt | 202,2 pt |
Aucune autre opération modifiée. C'est la dernière itération automatique autorisée par la boucle (v003).

---

## v004 — nouvelle base v0

Rédigé le 2026-11-27. Spec : `02-layout-v004.json`, entièrement nouvelle et non dérivée de la v003. Elle compte 52 opérations ; le JSON est validé et les noms de calques sont uniques. Elle n'a pas été exécutée.
Sources ouvertes : `01-direction-v2.md` (prime sur 01-direction.md) ; la v0 `brands/_collab-leg1t-atemit/references/affiche-v0-popup-createurs.png`, regardée en entier puis en recadrages titre, ondes, offres et partenaires (scratchpad `.../scratchpad/v004/`) ; les tests `halftone-v0-style` v001 (`halftone_test.png`) et v004 (`t.png`) ; `lib.jsx` (halftoneMask, circles, softSpot, filtre motionBlur).

### Méthode
Les emprises du jaune de la v0 ont été mesurées au pixel : PNG converti en BMP par sips, puis lu par un script Python pur. Les largeurs des polices ont été mesurées avec CoreText, et la présence des glyphes vérifiée fichier par fichier. Passage de la v0 (1087 × 1447) au document 1080 × 1350 : facteur horizontal 0,994, donc tailles et positions en x quasi identiques. La hauteur se compresse en resserrant les espaces entre blocs, et non les corps, avec un facteur d'environ 0,93 sur le titre et les offres. La suppression des filets libère environ 60 px.

### Correspondance bloc par bloc (v0 mesurée → v004)
| Bloc | v0 (px, sur 1087 × 1447) | v004 (px, sur 1080 × 1350) |
|---|---|---|
| Fond | vert (3–8, 51–58, 26–31) aux coins, centre plus clair, trame tissée | recette testée : fond (8,55,27), `softSpot` HALO CENTRE (30,66,22) à 70 %, deux trames bruit 30 avec flou directionnel de 6 px (0° et 90°) en Incrustation à 35 % (groupe `01_FOND`) |
| Partenaires | globe filaire et « FOR 2 KULTUR® » de x 103 à 293 (y 36–200) ; × ; ATéMiT® de x 440 à 643 ; × ; LEG1T® de x 775 à 991 ; capitales ≈ 40 px | groupe `PLACEHOLDER_FOR_2_KULTUR` à la place du globe : aplat jaune à 14 % [88,64,324,192] (pas de contour), texte du placeholder en paragraphe centré sur 2 lignes, « FOR 2 KULTUR® » centré dessus comme dans la v0. Puis × (x 373–398), ATéMiT® (447–678), × (727–752), LEG1T® (800–992), en espacements égaux. Lignes de base à 164 ; le × est centré optiquement sur la hauteur de capitale |
| Titre | 2 lignes centrées et de même corps. POP-UP de x 264 à 833 (570 px), capitale 114 ; CRÉATEURS de x 131 à 961 (831 px, 76 % de la largeur), capitale 108. Trame de trous ronds | `03_TITRE_TRAME` : Futura-Bold 139 pt sur les deux lignes, centré en x 540. Encre prévue : POP-UP ≈ 550 px de large, capitale 104,8 ; CRÉATEURS ≈ 825 px, soit 76 %. Lignes de base 344 et 501. `halftoneMask` radius 10, gray 180, holes true |
| Ondes | 14 anneaux concentriques de rayon 40 à 389 (pas ≈ 26,8), d'épaisseur croissante de 3–4 px au centre à 11 px au bord, coupés dans une bande horizontale de 165 px (x 151–934) | `04_ONDES` : centre (540, 615), rayons 40 / 67–93 / 120–174 / 200–307 / 334–387 avec épaisseurs 4 / 6 / 8 / 10 / 11 px, soit 5 calques `circles` pour reproduire la progression d'épaisseur. Coupe `maskRect` [100,537,980,693], bande de 156 px. Emprise prévue de x 148 à 932 |
| Offres, gauche | « -30% » de x 119 à 571, 186 px de haut, condensé très gras ; légende centrée dessous | Futura-CondensedExtraBold 210 pt, centré en x 343 : encre 112–574, haut 769, ligne de base 934. Légende en Gotham-Bold 28, approche +80, centrée, ligne de base 982 |
| Offres, droite | étiquette PACK pleine et arrondie, italique vert ; liste sur 3 lignes ferrée à x 687 ; « = 100 € » dans un contour arrondi de 326 × 94 ; LE JOUR-J centré | PACK : aplat **rectangulaire** [669,729,823,767] et Gotham-BoldItalic 32 vert. Liste en Gotham-Bold 40, approche +120, encre à x 683, lignes de base 807 / 847 / 887. Prix : **aplat jaune plein** [648,905,972,993], texte « = 100 € » vert en Futura-Bold 64, centré (consigne direction v2). LE JOUR-J en Gotham-Bold 28, approche +80, centré en x 810 |
| Séparateurs | filet vertical entre les offres ; 2 filets horizontaux ; 2 filets verticaux dans les bandeaux | **Tous supprimés**, aucun `rect` fin : les seuls aplats sont le placeholder (236 × 128), PACK (154 × 38) et le prix (324 × 88). La séparation passe par l'espace |
| Date | « SAMEDI / 05 DÉCEMBRE » sur 2 lignes (capitales 33) à x 116 ; 11H – 18H (capitale 46) à droite, centré verticalement | Gotham-Bold 47, approche +110, lignes de base 1116 et 1169. L'accent du É est à environ 9 px sous la ligne de base de SAMEDI, comme dans la v0. HORAIRE en Gotham-Bold 62, approche +60, x 621, ligne de base 1148 |
| Lieu | pictogramme et TITI PALACIO (capitale 31) ; adresse sur 2 lignes (capitale 21) à x 625 | pas de pictogramme ; TITI PALACIO en Gotham-Bold 44, approche +60, aligné sur la date (x 116), ligne de base 1258. Adresse en Gotham-Bold 28, x 621 (même axe que l'horaire), lignes de base 1235 et 1270 |

Marges : tout le contenu tient entre x 88 et 992 et entre y 64 et 1270. Le bas de page dispose de 80 px, contre 150 dans la v0, dont la marge basse était très large.

### Polices et justification (toutes présentes dans `list_fonts`, glyphes vérifiés avec CoreText)
- **Titre : Futura-Bold et non DrukWide-Bold (écart à la direction v2 §2, à arbitrer).** Rapport largeur / capitale mesuré pour CRÉATEURS : 7,7 dans la v0, **7,9 avec Futura-Bold**, 9,0 avec Gotham-Black, 11,2 avec Monument Ultrabold et **12,5 avec DrukWide-Bold**. Avec Druk à 76 % de la largeur, la capitale ne ferait que 66 px au lieu des 107 de la v0. Le titre serait plat, presque deux fois plus bas que dans la v0, ce qui contredit « écrit de cette manière ». Futura-Bold restitue les proportions : capitale 104,8 contre 107, POP-UP 550 px contre 566. La recette de trame est appliquée telle quelle. **Pour revenir à la direction** : `setTextStyle` font DrukWide-Bold, size 88,5 sur les deux lignes (même largeur de 825 px, capitale ≈ 66).
- **Textes d'information : Gotham-Bold** et Gotham-BoldItalic pour PACK. C'est la grotesque géométrique large de la v0 : le rapport mesuré sur « LEG1T® » de la v0 correspond à Gotham-Bold à 56 pt, et la largeur de CEINTURE correspond à 40 pt avec une approche de +120. Montserrat-Bold, cité par la direction, n'existe qu'en police variable italique sur ce poste (aucune version romaine mesurable) : écarté.
- **Gotham n'a ni « × » ni « € »** (vérifié dans les 18 fichiers Gotham installés). D'où : « × » en **Futura-Medium** 56, un trait fin comme celui de la v0 ; « = 100 € » en **Futura-Bold** 64 ; « -30% » en **Futura-CondensedExtraBold** 210, le condensé rond et très gras le plus proche de la v0. Soit 2 familles : Futura et Gotham.
- Placeholder : HelveticaNeue-CondensedBold 22, comme dans les versions précédentes. C'est un texte technique, provisoire.
- Licences commerciales de Gotham et de Futura : à confirmer par le fondateur.

### Écarts volontaires par rapport à la v0, et pourquoi
1. **Aucun trait** (consigne du fondateur) : filets, séparateurs, contour du prix et globe filaire sont supprimés. Le prix et PACK deviennent des aplats pleins à angles droits, car le pont ne sait pas faire d'arrondis.
2. **Pas de fichiers logo** : la v0 compose ATéMiT® et LEG1T® en caractères. Placer les fichiers ajouterait un élément absent de la v0 et doublerait la signature. La bande de logos en pied est supprimée (décision provisoire du coordinateur ; question au fondateur maintenue).
3. **Globe → placeholder** en aplat à 14 %, sans contour, conformément à « ne pas recréer le logo FOR 2 KULTUR ».
4. **Pictogramme de lieu omis** : pas d'asset, et une forme personnalisée n'est pas exécutable.
5. **Écart entre l'accent du É et POP-UP** : 12 px, contre ≈ 3 px dans la v0. L'accent de Futura est plus haut (1,38 capitale, contre ≈ 1,14 dans la v0). J'ai conservé la règle de 12 px du QA précédent, au prix d'un interlignage un peu plus ouvert que dans la v0 (157 contre 125).
6. **Le « ® » de Gotham** a la hauteur d'une capitale, alors que la v0 l'affiche en petit exposant. Le pont ne permet pas de mettre un seul caractère en exposant dans un calque ; à juger au QA (voir le point à risque 3).
7. **Trame** : pas mesuré dans la v0 ≈ 10–11 px, avec des trous de 2–3 px. Avec radius 10, la trame du test v004 a un pas d'environ 20 px. J'applique les valeurs imposées ; si la comparaison les juge trop grosses, essayer radius 6 et gray 180.

### Découpage des textes (à contrôler au QA)
Pour reproduire la mise en ligne de la v0, quatre lignes du brief sont réparties sur plusieurs calques, sans aucun caractère modifié. La concaténation par une espace, dans l'ordre de lecture, redonne exactement le brief (vérifié par script : `true`) :
- `FOR 2 KULTUR®` | `×` | `ATéMiT®` | `×` | `LEG1T®` : tailles différentes dans la v0, et × absent de Gotham ;
- `POP-UP` | `CRÉATEURS` : déjà autorisé ;
- `CEINTURE` | `+ BOXER` | `+ MARCEL` : 3 lignes demandées par la direction v2 §4.4 ;
- `SAMEDI` | `05 DÉCEMBRE` : 2 lignes, comme dans la v0.
Aucun texte n'est ajouté, à part le placeholder. Aucune option de capitales.

### Structure des calques (de bas en haut)
`Background` · `01_FOND` · `02_PARTENAIRES` (dont `PLACEHOLDER_FOR_2_KULTUR`) · `03_TITRE_TRAME` (masque de trame) · `04_ONDES` (masque de bande) · `05_OFFRES` (dont `PACK_ETIQUETTE`, `PACK_LISTE`, `PRIX_BLOC`) · `06_DATE` · `07_LIEU`.

### Points à risque pour le QA v004
1. **Choix de la police du titre** (Futura au lieu de Druk) : à arbitrer par le coordinateur et le fondateur ; le retour à Druk tient en une ligne.
2. **Découpage en segments** de 4 lignes du brief : vérifier la concaténation.
3. **® pleine hauteur** dans Gotham, et **positions mesurées avec CoreText** (le crénage de Photoshop peut décaler de 1 à 2 %).
4. **Paragraphe du placeholder** : la position de la 1re ligne de base dans la box [98,72,314,122] est estimée ; il doit rester sur 2 lignes, dans l'aplat.
5. **Trame du titre** plus grosse que celle de la v0 (pas d'environ 20 px contre 11), et lisibilité à 360 px.
6. **Ondes** : rendu de l'anticrénelage de `stroke` pour les épaisseurs paires et impaires ; bord de la bande à y 537 et 693.
7. **Contraste du texte vert sur les aplats jaunes** (PACK, prix) et du texte jaune sur l'aplat à 14 %.
8. Écart-type du fond : il doit rester dans la plage 5–11 de la v0. La recette est celle du test, à remesurer dans la composition.
9. « Gotham-Bold » figure deux fois dans `list_fonts` (fichiers .otf et .ttf) : vérifier que Photoshop ne signale pas de police manquante ou de substitution.

---

## v005 — logos partenaires, trame fine, distorsion

Rédigé le 2026-11-27. Spec : `02-layout-v005.json`. Elle a été générée par script à partir de la v004, qui reste intacte. Elle compte 64 opérations ; le JSON est validé et les noms de calques sont uniques. Elle n'a pas été exécutée.
Sources lues et regardées : `04-qa-v004.md` ; `exports/_integration-tests/halftone-v0-style/v005/t.png` et `spec.json` ; `assets/derived/for2kultur/for2kultur_extrait-v0_255x215.png` et son README ; la v0 ; `lib.jsx` (toSmartObject, filtre ripple autorisé sur un objet dynamique, donc en filtre dynamique).
Demandes du fondateur : (a) remplacer les mots ATéMiT® et LEG1T® par les vrais logos ; (b) utiliser le logo FOR 2 KULTUR extrait de la v0 ; (c) ajouter un effet distort comme sur la v0.

| Point (source) | Calque / opération | Avant (v004) | Après (v005) | Justification |
|---|---|---|---|---|
| (a) (b) Ligne partenaires, P3 (®) et P4 (placeholder) du QA | `02_PARTENAIRES` | placeholder (aplat à 14 % et texte), textes « FOR 2 KULTUR® », « ATéMiT® », « LEG1T® » en Gotham-Bold, deux × | **3 logos en objets dynamiques** (`placeImage` contain) et deux × en texte (Futura-Medium 56, ligne de base 164,5, centrés optiquement sur y 142,5). Placeholder et textes des marques supprimés | Demande explicite du fondateur : **les mots de la ligne partenaires du brief sont remplacés par les logos**. Seuls les « × » restent en texte, comme dans la v0. P3 et P4 deviennent sans objet |
| (b) FOR 2 KULTUR | `LOGO_FOR_2_KULTUR` / `LOGO FOR 2 KULTUR - extrait v0 (provisoire)` | — | box [88 ; 48,9 ; 310 ; 236,1] (222 × 187,2, ratio du canevas 255 : 215), sans recoloration (déjà jaune) | Encre visible du PNG mesurée : x 12–246 et y 24–189 (235 × 166, presque centrée). La box a le ratio du canevas. Si Photoshop dimensionne sur le canevas, échelle 87 % et visible 205 × 145 ; s'il dimensionne sur l'encre, 94,5 % et visible 222 × 157. Les deux restent ≤ 100 %, et l'écart entre les deux cas est limité à 8,5 %. Centre visible en (199 ; 142,5). Taille proche du globe de la v0 (164 px de haut) tout en laissant ≥ 23 px d'air au-dessus du titre |
| (a) ATéMiT | `LOGO_ATEMIT` | — | box [441 ; 75,35 ; 644 ; 209,65], soit 203 × 134,3 visibles, **échelle 79,9 %**. `solidColor` (245,204,5) en NORMAL, écrêté | Même largeur que le mot ATéMiT® de la v0 (203 px). Source 254 × 168 à 72 ppi, emprise pleine, donc sans ambiguïté. Recoloration **à valider** |
| (a) LEG1T | `LOGO_LEG1T_MONO` (SCREEN, original, Inverser écrêté, couleur unie en Produit écrêtée) | — | dessin visible visé : 216 × 91,6 (largeur du mot LEG1T® de la v0), centré en (883 ; 142,5). Canevas 255,9 × 307,1, box **[753,8 ; −17,5 ; 1009,7 ; 289,6]** | Fractions de l'encre : 0,844 × 0,2983. J'ajoute la correction de centre mesurée au QA v001 (dessin 5 px trop bas pour un canevas de 241 px de haut, soit 2,1 %) : −6,4 px en y et −1,3 px en x. La box déborde du document et du titre, mais cette zone est noire après traitement, donc invisible en SCREEN |
| (a) Jaune LEG1T | `TEINTE JAUNE LEG1T (a valider)` | (238,184,0), cible (240,200,30) | **(245,190,0)**, cible (245,204,5) | c = (cible − fond) / (1 − fond / 255), avec un fond local estimé à (9,56,27) (coins mesurés au QA v004 : 9,0 ; 55,6 ; 27,3). Rendu attendu : environ **(245 ; 204 ; 27)**. **Le bleu ne peut pas descendre sous celui du fond en SCREEN : +22 sur B**, au-delà des ±15 de l'ancien V15. Limite connue du traitement validé, à signaler |
| QA bloquant n° 2 : trame | `halftoneMask` sur `03_TITRE_TRAME` | radius 10, gray 180, angle 45 par défaut | **radius 5, gray 185, angle 0**, holes true | Valeurs QA, validées dans le test v005 |
| QA bloquant n° 1 : accent du É | `TITRE L1 POP-UP` / `TITRE L2 CREATEURS` | lignes de base 344 / 501 (interligne 157 ; accent 10 px sous POP-UP) | **352 / 504 (interligne 152)** | Rendu v004 mesuré : bas d'encre de POP-UP à la ligne de base + 2 px ; haut de l'accent à la ligne de base de CRÉATEURS − 145 px. Interligne 152, soit 1,09 fois le corps, donc **≈ 5 px** entre le bas de POP-UP et le haut de l'accent, comme les 2–6 px de la v0. Dans le test, un interligne de 0,86 × corps collait l'accent au O. Le titre descend de 8 px pour laisser respirer les logos (voir plus bas) |
| (c) Distorsion du titre | `toSmartObject` sur `03_TITRE_TRAME` → **`TITRE (objet dynamique)`**, puis `filter` ripple 40 medium | — | groupe converti après la trame ; ondulation en filtre dynamique | Recette du test v005 (ripple 40). Les textes restent éditables dans l'objet dynamique (double-clic) |
| (c) Distorsion de -30% | `toSmartObject` sur `OFFRE -30%` → **`OFFRE -30% (objet dynamique)`**, puis ripple 25 medium | texte net | bords irréguliers comme dans la v0 | Valeur d'environ 25 demandée par le coordinateur, plus faible que sur le titre : le -30% est plein et sans trame, il montrerait donc davantage la déformation |
| QA mineur P6 : fond | `TEXTURE TRAME H` et `TEXTURE TRAME V` ; nouveau `TEXTURE MARBRURE` | opacité 35 % ; pas de marbrure | **45 %** ; marbrure gris 128, bruit 40, flou gaussien 2,5, **SOFTLIGHT 25 %** (dans `01_FOND`, au-dessus des trames) | Valeurs QA. Cible : écart-type de 5 à 11 sans motif régulier visible |
| Conséquence : rythme vertical | ondes, offres, date, lieu | — | **+3 px** pour tout ce qui suit le titre (ondes cy 618 et masque y 540–696, aplats PACK et prix, lignes de base) | CRÉATEURS descend de 3 px (501 → 504) ; je garde les 36 px de la v004 entre CRÉATEURS et la bande des ondes. Bas du contenu à 1273, pour une limite à 1286 |

**Textes (P8)** : il reste 18 calques texte. La ligne du brief « FOR 2 KULTUR® × ATéMiT® × LEG1T® » n'est plus présente que par ses deux « × ». Les trois noms sont portés par les logos, **à la demande explicite du fondateur**. Les autres découpages de la v004 sont inchangés (titre, liste du pack, date).
**Question au fondateur** : les fichiers logo ATéMiT et LEG1T n'ont pas de « ® ». Le ® d'ATéMiT® et de LEG1T® du brief disparaît donc ; celui de FOR 2 KULTUR® est dans l'extrait. Faut-il ajouter un petit ® en texte près de chaque logo ?

### Points à risque pour le QA v005
1. **Dimensionnement de FOR 2 KULTUR** : on ne sait pas si `placeImage` lit l'emprise de l'encre ou celle du canevas. Hauteur visible attendue : 145 ou 157 px. Mesurer et, au besoin, ajuster la box en v006.
2. **Centre visible du LEG1T** : correction de −6,4 px extrapolée du QA v001. Vérifier qu'il est aligné sur y 142,5 avec ATéMiT et les ×.
3. **Accent du É après ripple 40** : prévu à ≈ 5 px de POP-UP. La distorsion peut déplacer les bords de ±2–4 px : vérifier que l'accent ne fusionne pas avec POP-UP.
4. **Équilibre optique de la ligne** : FOR 2 KULTUR (≈ 150 px de haut), ATéMiT (134 px, pinceau fin) et LEG1T (92 px, plein). L'espacement d'environ 53 px entre bords visibles est calculé pour le cas d'un FOR 2 KULTUR de 222 px de large.
5. **Jaune du LEG1T** : B ≈ 27 au lieu de 5, limite du SCREEN. Teinte de l'ATéMiT à mesurer.
6. **Écart-type du fond** (5–11), et absence de motif en croisillon.
7. **Bords de « -30% »** après ripple 25 : encre prévue de x 112 à 574 ; vérifier qu'elle reste lisible et dans les marges.

## v006 — changements (coordinateur, d'après le QA v005)
| Point QA | Modification | Avant | Après |
|---|---|---|---|
| Bloquant : trame trop serrée (pas de 6,8 px contre 11,5 dans la v0 ; couverture 0,28–0,34 contre 0,40) | `halftoneMask` du titre uniquement | radius 5, gray 185 | radius 8, gray 215 |
Choix du gris 215 fait sur une planche comparative (gris 215, 224 et 230, à côté d'un extrait de la v0) : `exports/_integration-tests/halftone-v0-style/v006/`. C'est le réglage aux trous les plus proches de la v0. Aucune autre opération modifiée. Dernière itération automatique de la boucle.

## v007 → v009 — offres signées (option B du fondateur, 2026-11-27)
- **Contexte** :
  - un commentaire externe pointait la confusion entre les deux offres ;
  - le fondateur précise que le -30% est LEG1T uniquement et le pack ATéMiT uniquement ;
  - FOR 2 KULTUR est l'organisateur.
- **v007** : en-tête « logo FOR 2 KULTUR + PRÉSENTE », sans les « × ». Deux colonnes signées par les logos LEG1T et ATéMiT. Le prix est en grand Futura Condensed avec ondulation. Écartée par le coordinateur : on lisait « -30% = 100 € » sur une ligne.
- **v008** : le prix revient dans son aplat jaune (Futura Bold 64). QA : ITÉRATION NÉCESSAIRE, pour un effet équation résiduel, un logo LEG1T détaché de son offre et des marges.
- **v009** : corrections chiffrées du QA.
  - FOR 2 KULTUR : box [472,55,608,170] ;
  - PRÉSENTE : x à 536 ;
  - ondes : maskRect [100,540,980,660] ;
  - -30% : 160 pt, y 926 ;
  - SUR TOUTE LA SÉLECTION : y 972 ;
  - ATéMiT : box [695,684,885,809].

  Résultat QA : PRÊT POUR VALIDATION FONDATEUR. Limite de trois itérations atteinte.
