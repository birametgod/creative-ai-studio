# 04 — Contrôle qualité · Slide 1 (flyer) v001 · variante A (B abandonnée)

Rédigé le 2026-11-27 par le quality-reviewer, de façon indépendante. Aucun livrable n'a été modifié. Le statut PASS QA ne vaut pas approbation : la validation finale appartient au fondateur.

## Sources lues
- `CLAUDE.md`, `brief.md`, `01-direction.md` (critères V1 à V15), `02-layout-notes.md`, `02-layout-v001-A.json`, `03-execution-flyer-v001-A.json`.
- `brands/leg1t/references/INDEX.md` et la planche `composition/keepitlocal-carrousel_planche.jpg` (ouverte avec Read).
- Skills : creative-review, anti-ai-aesthetic, brand-identity, production-loop.

## Contrôles réellement effectués
| Contrôle | Moyen |
|---|---|
| Aperçus 1080 × 1350 | `slide01_flyer_1080x1350_A.png` ouvert avec Read |
| Vignettes | Copies réduites dans le scratchpad à 360 × 450 et à 270 × 338 (`sips -z`), ouvertes avec Read |
| Détails à 100 % | Recadrages de copies dans le scratchpad (`sips --cropToHeightWidth`) : logo (x 410→670, y 50→190, agrandi 3×), bord gauche du -30% (x 100→460, y 490→690), conditions et DM (x 280→800, y 1065→1275). Tous ouverts avec Read |
| Original du logo | Copie PNG de `Layer 1.psd` (sips) dans le scratchpad, ouverte avec Read pour comparaison |
| Mesures de pixels | Décodeur PNG Node écrit dans le scratchpad : encre (seuil de luminance de 40 au-dessus du fond), écart-type du grain, couleurs dominantes, hauteurs de capitale, contrastes WCAG |
| Structure PSD | `node integrations/photoshop/ps-run.mjs inspect_psd` sur le PSD A (ok: true). Contenu des textes relu octet par octet (`od -c`) |
| Intégrité | `shasum -a 256 brands/leg1t/logos/*` |
| Raccord slide 2 | Une seule vignette QuickLook de `slide02_vhs-logo_A.mp4`, générée en local (`qlmanage`) |

## Intégrité des originaux
```
91f6b927176a5e3139d45eaf3aada0ad040b43ed33ebb86cb4f8c26987eda822  brands/leg1t/logos/Layer 1.psd
```
Identique à l'empreinte du brief. **PASS.**

## Écarts déjà connus, signalés sans être comptés comme défauts
1. **Ondes `SIGNAL_ONDES`** réintroduites à la demande du coordinateur, d'après la référence keepitlocal, contre §6, §7 et V13 de la direction. Elles sont en x 124→955, y 702→831.
2. **En A, l'accent couvre aussi les fantômes et le signal**, contre V6. Mesure : dominante du signal (232,150,52), comme le -30%.
3. **Apostrophe typographique** : le calque contient `JUSQU’AU` (octets `342 200 231`, U+2019). Accepté provisoirement, à présenter au fondateur (Q5).

---

## Variante A — noir chaud, blanc cassé, accent orangé

| Critère | Statut | Preuve observée | Correction demandée |
|---|---|---|---|
| **Brief** (offre, textes, format) | PASS | 1080 × 1350, 72 ppi, sRGB IEC61966-2.1 pour le PSD et le PNG. Les cinq messages du brief sont présents, sans ajout | — |
| **Textes (V1)**, au caractère près | PASS (apostrophe : écart connu) | Lecture de `inspect_psd` : `BLACK FRIDAY & NOËL` (Ë précomposé, `303 213`), `SUR TOUS NOS PRODUITS`, `JUSQU’AU 31 DÉCEMBRE` (É précomposé), `DM @shoplegitstoree` (handle correct, deux « e » finaux, en minuscules). Le `-30%` est vu sur le PNG et figure dans la spec (trait d'union ASCII, sans espace). Il n'y a aucun autre calque texte | — |
| `-30%` dans les objets dynamiques | NON VÉRIFIABLE | `inspect_psd` ne lit pas l'intérieur des objets dynamiques. Seul le journal d'exécution indique « texte → objet dynamique » | Ouvrir à la main `N1 -30% (objet dynamique)` et contrôler le calque texte, ou étendre `inspect_psd` à la lecture des objets dynamiques |
| **Direction** | PASS, sous réserve des écarts connus | Axe central, pas de photo, pas de cliché de Noël ou de Black Friday, pas d'Adinkra, aucune mention ATéMiT ou FOR 2 KULTUR. L'accent (232,150,52) est la valeur **provisoire** du coordinateur : il n'a pas été prélevé sur un produit (Q2 ouverte) | Faire valider la teinte par le fondateur ou la prélever sur le t-shirt retenu (Q2) |
| **Fidélité du logo (V12)** | PASS (lien NON VÉRIFIABLE) | Comparaison du recadrage 3× avec l'original : ellipse, globe, L-E-G, silhouette du monument, T et « EST. 2022 » identiques, en inversion seulement. Visible en x 445→634, y 80→159, soit 80 px de haut (fourchette 70 à 110). Boîte de 224 × 268 (arrondi) pour un canevas de 4500:5400, soit un écart de ratio de 0,3 % (≤ 0,5 %). Pixel le plus clair (239,233,223), dominante dans la plage (232-239, 224-231, 216-223), donc blanc cassé à ±12. Structure : groupe en SCREEN, objet dynamique, Inverser écrêté, couleur unie en MULTIPLY écrêtée. Empreinte inchangée. Le chemin source de l'objet dynamique n'est pas exposé par `inspect_psd` : seul son nom l'indique | Pour lever la réserve, vérifier le contenu de l'objet dynamique (Propriétés > Ouvrir le contenu) |
| **Hiérarchie (V2, V3)** | PASS | Capitale du -30% ≈ 157 px (« 3 » : 162 px avec le dépassement) ; capitale du N2 = 37 px, soit un rapport de 4,2 (≥ 2,8). N2/N1 = 23,6 % (fourchette 22 à 35 %). Largeur d'encre du -30% : 125→955, soit 831 px = 0,87 × 952 (fourchette 0,70 à 0,90). N2 37 > N3 27-28 ≥ N4 22. Les deux lignes N3 ont un style identique (HelveticaNeue-Bold 36 pt) | — |
| Poids du bloc d'ondes | À CORRIGER — mineur | En vignette de 270 px, le bloc d'ondes, en accent plein à 100 %, est la deuxième masse orange (24 226 px d'encre, soit 32 % de celle du -30%, pour une luminance moyenne d'encre de 147 contre 158). Il attire l'œil juste sous le chiffre et forme une bande horizontale entre le -30% et le fantôme bas | Facultatif, à arbitrer : passer le groupe `SIGNAL_ONDES` à une opacité de 55 à 65 %, ou en blanc cassé (236,230,218) à 50 % (c'est l'alternative déjà prévue dans les notes, écart 2) |
| **Fantômes** (concurrence avec le -30%) | PASS | Opacité de 40 %, encre en x 118→963. Contraste WCAG de la dominante du fantôme sur le fond : 1,8:1 (maximum 2,7:1), contre 8,0:1 pour le -30% net. Luminance moyenne de l'encre : 64 pour les fantômes, 158 pour le -30%. À 360 et à 270 px, les fantômes se lisent comme des échos en lignes de balayage : le -30% central est le seul chiffre plein et net | — |
| **Lisibilité à 360 px (V7)** | PASS | À 360 × 450, tout est lisible : N2, -30%, les deux lignes N3 et `DM @shoplegitstoree`. À 270 × 338 : le -30% et `BLACK FRIDAY & NOËL` sont lisibles, le DM l'est encore. « EST. 2022 » ne se lit plus, ce qui est acceptable pour une signature | — |
| **Contraste (V8)** | PASS | Blanc cassé sur fond mesuré (18,17,16) : 15,2:1 (≥ 12). Accent sur fond : 8,0:1 (≥ 4,5) | — |
| **Corps minimum (V9)** | PASS | DM en 31 pt (journal), capitale du « D » mesurée à 22 px (≥ 21) | — |
| **Marges et alignements (V4)** | PASS | Encre totale en x 124→956, y 80→1261, avec 0 pixel d'encre hors de x 62→1018 et y 62→1288. Centrage : N2 127→954 (centre 540,5), -30% 125→955 (540), conditions 291→790 et 300→779 (540,5 et 539,5), DM 379→702 (540,5), logo 445→634 (539,5). Écarts verticaux : 76 (logo→N2), 39, 28, 30, 32 (pile), 55 (pile→N3), 23 (entre les lignes N3), 79 (N3→DM) | — |
| **Aucun trait (V5)** | PASS | Aucun calque `rect`. Sur le PNG, aucun filet, cadre ni soulignement. Les seuls éléments linéaires sont les ondes (écart connu) et les lignes de balayage internes aux fantômes, qui font partie du procédé | — |
| **Grain (V10)** | PASS | Écart-type de luminance sur 200 × 200 px de fond : 7,48 (x 0→200, y 0→200) et 7,28 (x 880→1080, y 1150→1350) ; 7,33 à 7,54 sur les bandes latérales. Fourchette 4 à 10 | — |
| **Distorsion (V11)** | PASS (amplitude) / NON VÉRIFIABLE (filtre dynamique) | Recadrage à 100 % : les courbes du « 3 » ondulent légèrement. Le bord gauche et le bord haut du trait d'union ne dévient pas (0 px sur 39 lignes), donc l'amplitude est bien inférieure à 6 px. La présence du ripple comme filtre dynamique n'est attestée que par le journal | Contrôler dans Photoshop le filtre dynamique « Ondulation » sous `N1 -30% (objet dynamique)` |
| **Rendu artificiel** (anti-ai-aesthetic) | PASS, avec une observation | Pas de dégradé, de lueur, d'ombre, de biseau ni de 3D. Le grain est réparti de façon homogène sous la typographie : les aplats d'encre restent parfaitement lisses, et les ondes sont des vecteurs nets. L'ensemble est plus « propre » que la référence, où le grain et la distorsion touchent aussi les lettres. C'est conforme à §6 (grain sous la typographie) : ce n'est pas un défaut | — |
| **Structure PSD (V14)** | PASS, avec une remarque mineure | Groupes `02_TEXTURE`, `03_TYPOGRAPHIE` et `04_LOGO › LOGO_LEG1T_MONO`. Calques nommés selon leur rôle, tous visibles, aucun calque vide ou masqué. Quatre textes éditables, trois objets dynamiques -30%. Le masque du groupe `SIGNAL_ONDES` n'est pas rapporté par `inspect_psd` (calque de 124,351→956,1183), mais le PNG montre l'écrêtage à y 702→831. Le fond est un `Background` hors groupe : la direction demandait un ordre « fond, texture, typographie, logo » | Mineur : placer `Background` dans un groupe `01_FOND`. Rien d'autre |
| **Interdits (V13)** | PASS (ondes : écart connu) | Pas d'Adinkra, d'ombre, de contour ni de glow. Aucune mention de partenaire | — |
| **Raccord carrousel (V15)** | NON VÉRIFIABLE | Une seule image QuickLook de `slide02_vhs-logo_A.mp4` : eau dorée au coucher de soleil, logo blanc cassé. Le noir et l'orangé du flyer A s'y accordent, mais une image fixe ne permet pas de juger le raccord | Contrôle côte à côte sur la vidéo complète |

### Verdict A : **PRÊT POUR VALIDATION FONDATEUR**
Il n'y a aucun point bloquant. Réserves à présenter au fondateur :
- les trois écarts connus (ondes, accent étendu, apostrophe) ;
- la teinte d'accent provisoire (Q2) ;
- le poids du bloc d'ondes, mineur, avec un réglage d'opacité proposé ;
- trois points NON VÉRIFIABLES dans le PSD : le texte dans les objets dynamiques, le filtre dynamique ripple et le lien source du logo ;
- V15.

---

## Variante B — abandonnée par le fondateur
Décision du fondateur, transmise par le coordinateur le 2026-11-27 : **seul le carrousel A est conservé**. Le contrôle de la variante B est arrêté. Elle ne fait l'objet d'aucun verdict dans ce rapport, et aucune correction n'est demandée sur elle. Les fichiers `carrousel-B/` restent en place, sans modification.

---

## Observation hors périmètre (non jugée)
Sur la vignette de la slide 2 (A), un texte « -30% · JUSQU'AU 31 DÉCEMBRE » apparaît sous le logo. C'est une combinaison de textes du brief qui ne figure pas dans la structure du carrousel, laquelle ne prévoit qu'un logo sur fond VHS. Je le signale au coordinateur pour le QA de la slide 2. L'apostrophe utilisée n'est pas lisible sur la vignette.

## Fichiers inspectés
- `exports/2026-12-leg1t-blackfriday-noel/v001/carrousel-A/slide01_flyer_1080x1350_A.psd` et `.png`

Les recadrages et les mesures se trouvent uniquement dans le scratchpad de session, et rien n'a été écrit dans `exports/`.
