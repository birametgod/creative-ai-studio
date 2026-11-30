# 01 — Direction artistique · Pop-up Créateurs FOR 2 KULTUR × ATéMiT × LEG1T

Rédigée le 2026-11-27 par le creative-director. Statut : **PROPOSITION, à valider par le fondateur avant toute exécution Photoshop**.
Master visé : 1080 × 1350 px, sRGB, feed 4:5 (format à confirmer, voir Q11).

---

## 0. Sources lues et état de la mémoire

| Source | État |
|---|---|
| `CLAUDE.md`, `brief.md`, `integrations/README.md` | lus |
| Skills creative-direction, brand-identity, art-direction, art-memory, production-loop, creative-review | lus |
| `brands/leg1t/brand-guidelines.md`, `brands/atemit/brand-guidelines.md` | lus (bases « à valider ») |
| `validated-rules.md` (leg1t, atemit, _collab-leg1t-atemit) | **vides** : en-tête du tableau seulement, aucune règle validée |
| `references/INDEX.md` (leg1t, atemit, _collab) | **vides** : aucune référence, ni PROPOSÉE ni APPROUVÉE |
| `feedback-log.md` (leg1t, atemit, _collab) | **vides** : aucun retour consigné |
| `approved-designs/`, `rejected-designs/` (3 dossiers) | vides (README seulement) |
| Affiche v0 du fondateur | **absente du disque** : la critique ci-dessous repose uniquement sur la description factuelle du brief |

**Logos réellement ouverts et regardés (outil Read) :**
- `brands/atemit/logos/logo Atémit blanc + fond noir + couleurs diola + eau + soleil  (2).png` (341 × 468, RVBA). Emblème polychrome : arbre au feuillage olive, tronc et racines bruns, soleil jaune-orangé et eau bleue dans un ovale, logotype ATéMiT au pinceau en blanc, silhouette noire et contour beige. Couleurs dominantes mesurées : noir, blanc, beige (193,174,149), olive (124,118,85), brun (158,122,89).
- `brands/atemit/logos/unnamed.png` (254 × 168, RVBA). Logotype ATéMiT au pinceau, noir pur (0,0,0) sur transparent ; l'emprise du tracé occupe toute la largeur de l'image (bbox 254 × 168).
- `exports/_integration-tests/photoshop-logo-mono/v001/leg1t_mono_on_green.png` (1080 × 700). Logo LEG1T : ellipse en globe filaire, lettres pleines, « EST. 2022 » dessous ; un « 1 » remplacé par une silhouette de statue. Mesures faites sur ce PNG :
  - fond (24,58,38) ; jaune réellement rendu (241,212,64), et non le (240,200,30) spécifié dans `spec.json`. Le mode Superposition du groupe éclaircit la teinte ;
  - emprise visible : 422 × 179 px, alors que le canevas placé fait 500 × 600 px. Le dessin occupe environ 84 % de la largeur et 30 % de la hauteur du canevas du PSD (fond blanc intégré), soit un ratio visible d'environ 2,36:1.

Aucune référence visuelle n'a été utilisée : il n'y en a aucune de déposée. Aucun choix ci-dessous ne s'appuie sur une référence externe.

---

## 1. Intention (une phrase)

Un flyer typographique en bichromie vert et jaune qui se lit en trois secondes (POP-UP CRÉATEURS, samedi 05 décembre, Titi Palacio) : il garde la franchise street de la v0, mais la remplace par une grille stricte, des aplats nets, du vide et les logos originaux.

---

## 2. Critique factuelle de la v0 (d'après la description du brief)

**Ce qui fonctionne, à conserver :**
- la bichromie vert très foncé et jaune vif, très contrastée (≈ 7,8:1 avec les valeurs proposées au §4), forte en feed et cohérente avec un pop-up d'hiver ;
- le grain de fond, qui donne une matière analogique conforme à la base LEG1T (« grain analogique ») ;
- le titre en capitales grasses sur toute la largeur : point focal clair ;
- la séparation des deux offres en deux colonnes, qui correspond à la logique du message (deux offres distinctes) ;
- les informations pratiques regroupées en bas, dans des bandeaux.

**Ce qui affaiblit le message :**
1. **Logos absents.** ATéMiT et LEG1T sont composés en caractères typographiques, pas avec leurs logos originaux : l'identité des marques n'est pas portée et le critère n° 3 du brief ne peut pas être rempli.
2. **Trame halftone sur le titre.** Elle réduit la densité du jaune sur l'élément principal et fragilise la lecture, surtout sur mobile, où la trame est réduite et ré-échantillonnée.
3. **Trop d'ornements concurrents.** Globe filaire, ondes concentriques, cadre arrondi, pictogramme, deux bandeaux encadrés de filets : au moins cinq systèmes graphiques se disputent l'attention. La base LEG1T demande d'« éviter les effets décoratifs gratuits, les compositions trop chargées ».
4. **Le « -30% » « très grand » concurrence le titre.** Le critère n° 2 du brief demande précisément l'inverse.
5. **Le motif d'ondes entre le titre et les offres** occupe l'espace qui devrait servir de respiration. Sa signification n'est pas documentée (voir Q6).
6. **Le globe filaire placé à côté de « FOR 2 KULTUR® »** risque d'être confondu avec le logo LEG1T, qui est lui-même une ellipse en globe filaire (voir Q5).
7. **Hiérarchie verticale peu marquée** en bas : date et lieu sont dans deux bandeaux de même poids, alors que la date et le nom du lieu priment sur l'adresse.

---

## 3. Contraintes immuables

**Textes.** Uniquement les 13 lignes du brief, caractère pour caractère, sans ajout, suppression ni reformulation :
```
FOR 2 KULTUR® × ATéMiT® × LEG1T®
POP-UP CRÉATEURS
-30%
SUR TOUTE LA SÉLECTION
PACK
CEINTURE + BOXER + MARCEL
= 100 €
LE JOUR-J
SAMEDI 05 DÉCEMBRE
11H – 18H
TITI PALACIO
17 BOULEVARD MORLAND
75004 PARIS
```
- « POP-UP CRÉATEURS » peut être coupé en deux lignes, comme dans la v0 ; c'est le seul retour à la ligne nouveau autorisé.
- **« ATéMiT » : interdiction absolue des options Capitales / Toutes capitales (fauxAllCaps, smallCaps) sur le calque qui le contient**, sinon Photoshop afficherait « ATÉMIT ». Le contenu saisi doit être en casse exacte.
- Caractères à préserver : « × » (signe multiplication), « ® », « É », « – » (tiret demi-cadratin dans « 11H – 18H »), « - » (trait d'union dans « -30% », « POP-UP », « JOUR-J »), « € » et l'espace avant « € ». Aucune substitution par une police de secours.
- Seul texte ajouté autorisé : le placeholder « [LOGO FOR 2 KULTUR À FOURNIR] », imposé par le brief.

**Logos.**
- Originaux uniquement, placés en objets dynamiques incorporés, sans aucune déformation (échelle proportionnelle verrouillée). Rien de redessiné, rien de vectorisé à partir de l'image.
- LEG1T : `brands/leg1t/logos/Layer 1.psd`, avec le traitement monochrome non destructif du test `photoshop-logo-mono/v001` (Inverser écrêté + couleur unie jaune en Produit + groupe en Superposition). **Proposition à valider (Q2).**
- ATéMiT : `unnamed.png` (logotype au pinceau), recoloré en jaune par une couleur unie écrêtée, réversible. **Proposition à valider (Q3).** Largeur affichée ≤ 254 px, donc aucun agrandissement au-delà de 100 %.
- FOR 2 KULTUR : un emplacement rectangulaire nommé « [LOGO FOR 2 KULTUR À FOURNIR] ». Ne pas reprendre le globe filaire de la v0.
- Empreintes SHA-256 des trois originaux identiques à celles du brief après l'export.

**Palette de campagne (bichromie stricte).** Deux couleurs seulement, en plus des variations dues au grain :
- vert fond : **#183A26 (24,58,38)**, valeur du test d'intégration et proposition faute de valeur extraite de la v0 (Q1) ;
- jaune : **#F0C81E (240,200,30)** pour le texte et les filets, même réserve.
- Aucune autre teinte, aucun dégradé, aucun blanc ni noir visibles. L'emblème ATéMiT polychrome n'est donc **pas** utilisé en v001 (Q3).

**Technique.** PSD 1080 × 1350, sRGB, textes éditables, calques nommés et groupés (par exemple `01_FOND`, `02_TEXTURE`, `03_TITRE`, `04_OFFRES`, `05_INFOS`, `06_PARTENAIRES`). N'utiliser que les capacités exécutables listées : pas de forme ronde, d'arc, de halftone ni de contour arrondi.

---

## 4. Direction retenue pour la v001 : « Affiche-grille »

Une seule direction. C'est une affiche typographique sur grille stricte, où l'énergie vient de l'échelle et de la densité du titre, pas des ornements.

### 4.1 Hiérarchie de l'information (du plus fort au plus faible)
1. **POP-UP / CRÉATEURS** : point focal, en justification forcée sur la largeur utile.
2. **Offres** : « -30% » à gauche et « = 100 € » à droite, nettement plus petits que le titre.
3. **Quand / où** : « SAMEDI 05 DÉCEMBRE » + « 11H – 18H », et « TITI PALACIO ».
4. **Détails** : « SUR TOUTE LA SÉLECTION », « PACK », « CEINTURE + BOXER + MARCEL », « LE JOUR-J », adresse.
5. **Signature partenaires** : ligne texte en tête et bande de logos en pied, de poids égal entre les trois partenaires.

### 4.2 Composition (zones indicatives ; le graphic-designer fixe les valeurs exactes)
- **Marges de sécurité : 64 px** sur les quatre côtés. Rien d'autre que le fond et le grain dans cette bande. Cela couvre aussi le recadrage 3:4 de la grille de profil Instagram (environ 34 px par côté).
- **Grille** : 6 colonnes, gouttière 24 px, largeur utile 952 px. Tout est aligné à gauche sur la marge, sauf la justification forcée du titre et la colonne droite des offres.
- Répartition verticale indicative :
  | Zone | y approx. | Contenu |
  |---|---|---|
  | A | 64–100 | ligne partenaires (texte exact) |
  | B | 130–560 | titre sur 2 lignes, de bord à bord |
  | filet | ≈ 600 | filet horizontal 2 px, pleine largeur utile |
  | C | 630–940 | offres en 2 colonnes, filet vertical 2 px entre elles |
  | filet | ≈ 970 | filet horizontal 2 px |
  | D | 995–1170 | date + horaire / lieu + adresse |
  | filet | ≈ 1195 | filet horizontal 2 px |
  | E | 1210–1286 | bande logos : [placeholder FOR 2 KULTUR] · ATéMiT · LEG1T |
- *Justification* : quatre bandes séparées par trois filets. On garde ainsi l'ossature de la v0 (titre / offres / infos), dont le fondateur reconnaîtra la logique, mais on retire les ondes, le globe et les doubles bandeaux. L'air vient de la suppression des ornements, pas d'un rétrécissement des textes.
- Bloc offres : colonne gauche ≈ 3 colonnes de grille pour « -30% » et « SUR TOUTE LA SÉLECTION » ; colonne droite ≈ 3 colonnes pour « PACK », la liste, « = 100 € » et « LE JOUR-J ». « LE JOUR-J » reste dans la colonne droite, comme dans la v0, tant que sa portée n'est pas confirmée (Q8).
- « = 100 € » : le cadre arrondi de la v0 est remplacé par un **cadre rectangulaire en filets de 2 px** (quatre aplats). *Justification* : les formes arrondies ne sont pas exécutables, et un aplat jaune inversé créerait une deuxième masse lumineuse concurrente du titre. Liberté : un aplat inversé peut être testé seulement si le QA mesure qu'il ne concurrence pas le titre.
- Le pictogramme de lieu de la v0 est supprimé : il n'y a pas d'asset original et il serait rond (Q7).
- Bande logos : les trois emplacements ont la même hauteur optique et sont espacés régulièrement sur la largeur utile, dans l'ordre du texte (FOR 2 KULTUR, ATéMiT, LEG1T). Le placeholder est un cadre en filets de 2 px contenant le texte placeholder.
- **Calcul d'emprise du logo LEG1T sur le dessin visible, pas sur le canevas** : le dessin n'occupe qu'environ 84 % × 30 % du canevas 4500 × 5400. Pour une hauteur visible de 70 px, il faut placer le canevas à environ 233 px de haut (largeur visible ≈ 165 px). Le graphic-designer documente ce calcul.

### 4.3 Typographie : 1 famille principale + 1 secondaire
- **Principale : Helvetica Neue**, avec trois graisses de la même famille :
  - `HelveticaNeue-CondensedBlack` : titre, « -30% », « = 100 € » ;
  - `HelveticaNeue-CondensedBold` : date, horaire, « TITI PALACIO », liste produits ;
  - `HelveticaNeue-Medium` : adresse, « SUR TOUTE LA SÉLECTION ».
  - *Justification* : un condensé très gras donne au titre de la hauteur, donc de l'impact, tout en laissant de l'air latéral ; un même dessin, du titre à l'adresse, donne la tenue « maîtrisée » demandée ; glyphes É, €, ×, ®, – disponibles dans les polices système (à vérifier au rendu par le QA).
- **Secondaire : Monument Extended** (`MonumentExtended-Regular`), réservée aux petites étiquettes : ligne partenaires, « PACK », « LE JOUR-J ». Corps compris entre 22 et 30 px, approche +40 à +80.
  - *Justification* : le contraste entre un condensé et un très large, à petite échelle, apporte la touche « typographie expérimentale mais lisible » de la base LEG1T sans toucher à la lisibilité des informations clés.
- Interdits : Monument Extended Ultrabold ou Druk Wide sur le titre (« CRÉATEURS » deviendrait trop bas sur 952 px) ; plus de deux familles ; contours, ombres ou déformations sur le texte ; échelle horizontale ou verticale ≠ 100 %.
- Titre : interlignage serré, mais **au moins 12 px entre le haut de l'accent de « É » et la ligne de base de « POP-UP »**. Les deux lignes peuvent avoir des corps différents pour être justifiées sur toute la largeur (POP-UP plus grand que CRÉATEURS) : c'est le seul « effet » du titre.
- Licences commerciales : à confirmer par le fondateur (Q9).

### 4.4 Texture
- Un calque pixel de grain monochrome (gris moyen + bruit gaussien monochromatique d'environ 8–12 % + flou de 0,3–0,5 px), en mode Incrustation ou Lumière tamisée, opacité 15–30 %, **placé au-dessus du fond et sous tous les textes et logos**.
- *Justification* : la matière analogique de la v0 et de la base LEG1T est conservée, sans dégrader les petits corps (adresse) ni les bords des logos. Le grain remplace à lui seul le halftone et les ondes comme élément de matière.
- Aucune autre texture, ni vignettage, ni ombre portée (sauf si le QA démontre un besoin de lisibilité, ce qui ne devrait pas arriver avec un contraste de 7,8:1).

### 4.5 Couleur et lumière
- Aplats plats, aucune lumière simulée.
- Écart de jaune du logo LEG1T : le traitement testé rend (241,212,64) au lieu de (240,200,30). Pour la v001, **ajuster la couleur unie du traitement LEG1T** afin que le rendu final s'approche du jaune texte ; sinon, documenter l'écart. Même vérification pour ATéMiT.

---

## 5. Libertés créatives (graphic-designer)
- Valeurs exactes de y, corps et approches, à condition de respecter les critères du §8.
- Rapport de corps entre « POP-UP » et « CRÉATEURS ».
- Ferrage de la ligne partenaires (gauche ou centré).
- Paramètres du grain dans les plages indiquées.
- Hauteur de la bande logos entre 60 et 90 px visibles.
- Position verticale de « LE JOUR-J » dans la colonne droite.

## 6. À éviter
- Toute imitation du halftone, des ondes concentriques, du globe filaire ou du cadre arrondi par des moyens détournés (filets en escalier, motifs simulés).
- Toute recréation ou approximation du logo FOR 2 KULTUR.
- L'emblème ATéMiT polychrome dans cette version.
- Les ornements ajoutés : étoiles, flèches, stickers, pictogrammes, symboles Adinkra ou autres motifs culturels non fournis (aucune symbolique inventée).
- Tout texte non listé, y compris « Paris », « entrée libre », hashtag ou URL.
- Un « -30% » aussi grand que le titre, ou plus grand.
- Agrandir `unnamed.png` au-delà de 100 % ; déformer un logo ; lui appliquer ombre ou contour.
- Le rendu « affiche générée » : symétrie molle, dégradés, lueurs, centrage systématique.

---

## 7. Références utilisées
**Aucune.** Les trois `references/INDEX.md` sont vides et aucune image de référence n'est déposée. La v0 n'est pas sur disque : seule sa description écrite a été utilisée. Aucun choix ne doit être présenté comme inspiré d'une référence.

---

## 8. Critères de validation mesurables (pour le quality-reviewer)

| # | Critère | Méthode / seuil |
|---|---|---|
| V1 | Dimensions et profil | PSD et PNG en 1080 × 1350, sRGB (`inspect_psd`, `sips`) |
| V2 | Textes exacts | les 13 lignes du §3 sont présentes, identiques au caractère près (contenu des calques texte via `inspect_psd`), sans aucun texte en plus à part le placeholder ; « ATéMiT » s'affiche avec é et i en minuscules sur le PNG ; aucune option Toutes capitales active sur ce calque |
| V3 | Glyphes | É, ×, ®, –, € rendus dans la police prévue, sans glyphe manquant ni police de secours (recadrage à 100 %) |
| V4 | Lecture en 3 s | sur l'aperçu réduit à 360 px de large, « POP-UP CRÉATEURS », « SAMEDI 05 DÉCEMBRE », « 11H – 18H » et « TITI PALACIO » restent lisibles |
| V5 | Hiérarchie titre / offre | hauteur de capitale de « -30% » ≤ 70 % de la plus petite hauteur de capitale du titre |
| V6 | Titre de bord à bord | les deux lignes du titre commencent et finissent à ±6 px des marges de 64 px |
| V7 | Marges | aucun texte ni logo à moins de 64 px d'un bord |
| V8 | Corps minimaux | aucun texte sous 22 px de corps ; date, horaire et « TITI PALACIO » ≥ 40 px |
| V9 | Bichromie | sur le PNG, hors grain, uniquement le vert et le jaune (± 12 par canal) ; aucun pixel d'une autre teinte sur les logos |
| V10 | Contraste | rapport jaune/vert ≥ 7:1, mesuré sur des échantillons du PNG |
| V11 | Grain | écart-type de luminance d'un recadrage de 200 × 200 px de fond vide compris entre 2 et 8 niveaux ; bords des textes nets à 100 % |
| V12 | Logos intacts | objets dynamiques présents ; ratio largeur/hauteur affiché = ratio source (± 0,5 %) ; empreintes SHA-256 des trois originaux inchangées par rapport au brief |
| V13 | Résolution ATéMiT | échelle de l'objet `unnamed.png` ≤ 100 % (largeur affichée ≤ 254 px) |
| V14 | Équilibre des logos | hauteurs visibles des trois emplacements à ± 15 % les unes des autres ; espacements égaux à ± 8 px |
| V15 | Cohérence du jaune des logos | écart entre le jaune rendu des logos et le jaune texte ≤ 15 par canal, ou écart documenté et signalé |
| V16 | Placeholder | cadre nommé et texte « [LOGO FOR 2 KULTUR À FOURNIR] » présents ; aucun dessin de logo FOR 2 KULTUR |
| V17 | Retenue | uniquement des aplats rectangulaires et 3 filets horizontaux + 1 vertical + le cadre de prix + le cadre placeholder ; aucune forme ronde ou simulée |
| V18 | Structure | calques nommés et groupés ; textes éditables (pas de texte pixellisé) |
| V19 | Accent « É » | ≥ 12 px entre l'accent et la ligne du dessus (recadrage) |
| V20 | Non-écrasement | export dans `exports/2026-12-popup-createurs/v001/` ; aucun fichier existant modifié |

Un PASS QA ne vaut pas validation : la décision finale appartient au fondateur.

---

## 9. Alternative possible (non retenue, à ne pas exécuter sans accord)
**« Offre-titre »** : « -30% » devient le point focal plein cadre et « POP-UP CRÉATEURS » passe en bandeau sous la ligne partenaires. À envisager seulement si le fondateur estime que l'offre doit primer sur l'événement, ce qui contredit le critère n° 2 actuel du brief.

---

## 10. Questions ouvertes au fondateur (décisions artistiques majeures)
1. **Palette** : valeurs exactes du vert et du jaune de la v0 ? Par défaut, #183A26 / #F0C81E (valeurs du test d'intégration).
2. **Logo LEG1T en jaune monochrome** (Inverser + teinte + Superposition) : validez-vous cette recoloration ? Faut-il caler son jaune sur celui des textes (écart mesuré : 241,212,64 contre 240,200,30) ?
3. **ATéMiT** : validez-vous le logotype au pinceau recoloré en jaune, ou préférez-vous l'emblème en couleurs (arbre, soleil, eau) comme exception à la bichromie ? Existe-t-il une version du logotype en haute définition ou vectorielle (l'actuelle fait 254 × 168 px) ?
4. **Ligne partenaires** : faut-il garder à la fois la ligne texte exacte en tête et la bande de logos en pied (choix v001, qui respecte le texte transcrit), ou remplacer la ligne texte par les logos (ce qui supprime une ligne du texte imposé) ?
5. **Globe filaire de la v0** : est-ce le logo FOR 2 KULTUR ? Merci de fournir le fichier original (vectoriel, ou PNG transparent d'au moins 600 px de large).
6. **Ondes concentriques** : ont-elles une signification à conserver ? Elles sont retirées en v001 (non exécutables et concurrentes). Si elles comptent, fournir le fichier v0 ou un asset à placer.
7. **Pictogramme de lieu** : sa suppression vous convient-elle ?
8. **« LE JOUR-J »** : s'applique-t-il seulement au pack ou aux deux offres ? En v001, il reste dans la colonne du pack, comme en v0.
9. **Licences** : confirmez-vous l'usage commercial de Helvetica Neue et de Monument Extended ?
10. **Fichier v0** : pouvez-vous le déposer dans `assets/` pour une comparaison visuelle réelle ?
11. **Format** : confirmez-vous le master 1080 × 1350 (les déclinaisons A5 et story viendront après validation) ?

Tant que Q2 et Q3 sont sans réponse, la v001 peut être produite comme maquette de proposition, recolorations clairement signalées « à valider ». Elle ne peut pas être diffusée.
