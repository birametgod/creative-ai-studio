# 01 — Direction artistique · Slide 1 (flyer) · LEG1T Black Friday & Noël

Rédigé le 2026-11-27 par le creative-director. Statut : **proposition, à valider par le fondateur**. Aucune mise en page ni aucun fichier n'a été produit.
Portée : uniquement la slide 1 (flyer), en 1080 × 1350 px (4:5), avec un PSD éditable et un PNG. Les slides 2 à N (vidéo VHS avec le logo, vidéos portées) ne sont pas couvertes ici, sauf pour les points de raccord.

## Sources lues
- `CLAUDE.md`, `projects/2026-12-leg1t-blackfriday-noel/brief.md`.
- Skills : art-memory, creative-direction, brand-identity, art-direction, production-loop.
- Mémoire LEG1T (`brands/leg1t/`) :
  - `brand-guidelines.md` : base encore à valider ;
  - `validated-rules.md` : **vide**, aucune règle validée ;
  - `feedback-log.md` : **vide** ;
  - `references/INDEX.md` : **aucune référence**, et les six sous-dossiers sont vides ;
  - `approved-designs/` et `rejected-designs/` : **vides** ;
  - `brand-analysis.md` : **aucune analyse**, car l'export Instagram n'a pas été déposé.
- Mémoire de la collaboration (`brands/_collab-leg1t-atemit/`) : `feedback-log.md`, `validated-rules.md` (vide), `references/INDEX.md`, la note et l'aperçu `approved-designs/2026-11-27_popup-createurs_v009/`.
- Images réellement ouvertes avec Read :
  - `popup-createurs_1080x1350_v009_preview.png` (APPROUVÉ, collaboration) ;
  - `references/affiche-v0-popup-createurs.png` (APPROUVÉE comme base du pop-up, collaboration) ;
  - les vignettes de la première image de `assets/leg1t/videos/IMG_9767.MOV` et `IMG_9768.mov`, générées en local avec `qlmanage` dans le scratchpad. Rien n'a été envoyé à l'extérieur et les originaux n'ont pas été modifiés.
- Moyens : `.claude/agents/graphic-designer.md`, `integrations/README.md`, `integrations/photoshop/jsx/lib.jsx` (applyOps), notes de mise en page du pop-up (`projects/2026-12-popup-createurs/02-layout-notes.md`).

**Aucune référence LEG1T n'est disponible.** La seule référence visuelle est un design de **collaboration** (pop-up v009). Il est utilisé pour en tirer des *procédés techniques éprouvés* (trame, distorsion, grain, logo mono, absence de traits), pas une identité LEG1T.

## 0. Constats préalables
### Critique factuelle de la référence approuvée (pop-up v009)
Ce qui fonctionne et qu'on peut transposer :
- une seule couleur d'encre sur un fond uni texturé, donc une lecture immédiate ;
- un bloc typographique dominant, en capitales grasses de bord à bord ;
- un titre en trame avec distorsion légère, qui apporte une matière analogique sans ornement ;
- aucun trait séparateur, ce que le fondateur a confirmé ;
- un logo LEG1T en monochrome par le traitement non destructif.

Ce qui affaiblirait le message s'il était repris tel quel :
- la densité d'information (huit blocs) : le flyer n'a que cinq textes et un logo, il doit respirer davantage ;
- le vert et le jaune signent l'événement collectif du 5 décembre (FOR 2 KULTUR, ATéMiT, LEG1T). Les reprendre identiques ferait lire ce post comme une nouvelle annonce du pop-up ;
- les ondes concentriques (`circles`) sont un motif propre au pop-up. Sans objet ici, ce serait un effet décoratif gratuit, ce que la charte proscrit.

### Écart entre la mission et les rushs observés (à faire confirmer)
Les deux vidéos présentes dans `assets/leg1t/videos/` ont été filmées sous une verrière en intérieur (sol rouge, structure verte), et non au coucher de soleil au Sénégal. Sur leur première image, le t-shirt noir porte un symbole **ocre / doré**, pas rouge et orange. Il y a aussi une bande imprimée multicolore en bas du vêtement. Je n'ai vu qu'une image par vidéo : le t-shirt rouge et orange et les images du film « Consciousness » ne sont pas encore dans le dossier. **La couleur d'accent doit donc être prélevée sur l'asset réel retenu, pas supposée** (voir Q2).

## 1. Intention
Annoncer en un coup d'œil « -30 % sur tout LEG1T jusqu'au 31 décembre » avec une affiche sombre et granuleuse, qui ouvre naturellement sur la vidéo VHS suivante.

## 2. Contraintes immuables
- **Textes**, copiés exactement depuis le brief, sans ajout, sans reformulation ni changement de casse :
  - `-30%`
  - `BLACK FRIDAY & NOËL`
  - `SUR TOUS NOS PRODUITS`
  - `JUSQU'AU 31 DÉCEMBRE`
  - `DM @shoplegitstoree`
  
  Le handle s'écrit `shoplegitstoree` (avec « legit » et deux « e ») : ne pas le « corriger » en LEG1T. Il est confirmé par le fondateur et par l'URL du compte. L'apostrophe droite `'` du brief est conservée ; l'apostrophe typographique `’` est une question ouverte (Q5).
- **Logo** : `brands/leg1t/logos/Layer 1.psd`, en lecture seule (SHA-256 `91f6b927…a822`, à revérifier après exécution). Il est placé en objet dynamique avec `placeImage` et `fit: "contain"`, sans déformation. Seul traitement autorisé : le traitement mono éprouvé, c'est-à-dire un groupe en SCREEN qui contient l'original, un Invert écrêté et un solidColor en MULTIPLY écrêté. Pas de recréation, pas de contour, pas d'effet sur le logo.
- **Aucun trait séparateur** : pas de filet horizontal ou vertical, ni de cadre en `rect`. Les blocs se séparent par l'espace et le changement de corps.
- **Aucun symbole Adinkra** sur le flyer : aucun asset vectoriel exact n'est fourni, et on ne doit pas en inventer la signification. Il apparaît dans les vidéos portées, c'est leur rôle.
- **Aucun texte ajouté**, ni claim, ni prix, ni « offre limitée », etc. Tout placeholder est marqué `[À FOURNIR]`.
- **Format** : 1080 × 1350 px, sRGB, 72 ppi ; un PSD calqué avec des textes éditables, plus un PNG ; livrés dans `exports/2026-12-leg1t-blackfriday-noel/v001/`, sans jamais écraser une version.
- **Projet LEG1T seul** : ni ATéMiT, ni FOR 2 KULTUR, ni aucun élément propre au pop-up (ondes, mentions partenaires).

## 3. Libertés créatives
- Choix de la piste A ou B, puis de la teinte exacte dans les bornes de la section 5.
- Placement et taille du logo, dans les limites de la section 4.
- Alignement (axe central ou ferré à gauche) et répartition verticale.
- Dosage du grain et de la distorsion, dans les bornes des critères de validation.
- Choix des polices parmi celles qui sont installées, à condition que les glyphes `Ë`, `É`, `%`, `&`, `@` et `'` soient présents (à vérifier avec `list_fonts` et un test).

## 4. Hiérarchie de l'information
| Niveau | Élément | Rôle | Poids visuel |
|---|---|---|---|
| 1 | `-30%` | Le message, lisible en vignette | Masse dominante, environ 70 à 85 % de la largeur utile ; seul élément en couleur d'accent (piste A) |
| 2 | `BLACK FRIDAY & NOËL` | Le contexte | Une ligne, capitale entre 22 et 35 % de celle du -30% |
| 3 | `SUR TOUS NOS PRODUITS` · `JUSQU'AU 31 DÉCEMBRE` | Conditions de l'offre | Deux lignes de même style, de corps inférieur au niveau 2 |
| 4 | `DM @shoplegitstoree` | Passage à l'action | Petit mais isolé, en pied, avec un espace dédié |
| Signature | Logo LEG1T | Attribution | Discret, hauteur visible de 70 à 110 px : la slide 2 montrera le logo en grand, il n'est donc pas nécessaire de le doubler ici |

Ordre de lecture proposé, de haut en bas : logo, `BLACK FRIDAY & NOËL`, `-30%`, `SUR TOUS NOS PRODUITS` / `JUSQU'AU 31 DÉCEMBRE`, `DM @shoplegitstoree`. Le niveau 2 est placé *au-dessus* du -30% comme un surtitre : l'ordre de lecture n'a pas besoin de suivre l'ordre d'importance, puisque c'est la taille qui fait la hiérarchie. Le graphic-designer peut aussi placer le logo en pied, avec le DM, s'il le justifie.

## 5. Les deux pistes
### Piste A — « Bande noire » : noir, blanc cassé et un seul accent (**RECOMMANDÉE**)
- **Palette**, valeurs de départ à affiner au QA :
  - fond noir chaud, environ (16,15,14), pas un noir pur : un vrai noir 0,0,0 écrase le grain et paraît numérique ;
  - typographie et logo en blanc cassé, environ (236,230,218) ;
  - **accent unique, réservé au `-30%`** : une teinte prélevée sur le produit réel. Valeur provisoire : un orange-rouge d'environ (222,84,34), **à remplacer par la valeur échantillonnée** sur la photo ou la vidéo du t-shirt retenu. Les rushs actuels suggèrent plutôt un ocre doré (Q2).
- **Pourquoi** :
  1. Le flyer s'enchaîne sans rupture avec la suite : slide VHS sombre, t-shirts noirs, accents chauds du produit et du coucher de soleil. Le carrousel se lit comme une seule séquence.
  2. L'accent vient du produit : il n'introduit pas une couleur étrangère à la collection.
  3. Le noir est cohérent avec « Black Friday » sans recourir au cliché.
  4. C'est la piste la plus sobre, conforme à « contraste, rendu éditorial, éviter les compositions chargées ».
- **Risque** : un noir et blanc avec un accent rouge peut ressembler à n'importe quelle promotion. D'où l'importance de la matière (grain, distorsion) et de la teinte du produit, plutôt qu'un rouge générique.

### Piste B — Déclinaison vert et jaune du pop-up
- **Palette** : un vert nettement plus profond que le pop-up, environ (14,36,24), presque noir ; le jaune du pop-up (240,200,30) réservé au `-30%` ; le reste en blanc cassé (236,230,218), pour ne pas reproduire l'affiche du 5 décembre.
- **A-t-elle un sens pour LEG1T seul ? Vérification** :
  - La charte dit explicitement : « Le vert profond et jaune du pop-up est une palette de campagne, pas une charte universelle ».
  - Aucune règle validée, aucune référence ni aucune analyse du compte ne montrent que LEG1T utilise le vert et le jaune hors du pop-up.
  - Les éléments connus de la collection (t-shirts noirs, imprimé chaud, couchers de soleil dorés) ne contiennent pas de vert, d'après le brief et les rushs vus.
  - Toute lecture symbolique de ces couleurs serait une **interprétation non validée** : elle ne doit pas servir d'argument.
  - **Conclusion : la piste B n'a de sens que si le fondateur veut relier explicitement ce post au pop-up** (même public, même -30 %), comme une « saison » de campagne. Sinon, elle crée deux ruptures : avec la suite du carrousel, et avec l'offre elle-même, que le public risque de confondre avec celle du pop-up, limitée au jour J.
- **Avantage** : une continuité de reconnaissance immédiate pour ceux qui ont vu l'affiche du pop-up.

### Recommandation
**Piste A.** Elle sert le carrousel entier : elle prépare la VHS, elle s'accorde aux vidéos portées, et elle ne repose sur aucune hypothèse non validée. La piste B est à garder seulement si le fondateur répond oui à Q1.

## 6. Partis pris, communs aux deux pistes
### Composition
- Marges de 64 px sur les quatre côtés, largeur utile de 952 px. Tout texte et le logo restent dans x 64 → 1016 : la grille du profil Instagram recadre les posts 4:5 sur les côtés.
- **Un axe central** pour tous les blocs. Justification : peu d'éléments, un chiffre dominant, une lecture en colonne sur mobile. Le centrage tient la masse sans traits ni cadres.
- Le `-30%` se place dans le tiers central (sa ligne de base vers y 700 à 850, indicatif). Le blanc entre les niveaux 3 et 4 est au moins égal à la capitale du niveau 3 : c'est cet espace, et non un trait, qui sépare les blocs.
- Pas de photo sur le flyer. Justification : les vidéos portées arrivent dès la slide 3. Mettre une photo de produit ici retarderait le message et doublerait la suite.

### Typographie
- `-30%` : une linéale très grasse et large, Druk Wide (graisse la plus forte installée) ou Futura CondensedExtraBold si la largeur l'exige. Le graphic-designer choisit en mesurant les deux et vérifie que `%` existe. Justification : un chiffre court doit occuper la largeur, et une forme large porte la masse mieux qu'un condensé (le condensé était le choix du pop-up : se différencier évite la confusion).
- `BLACK FRIDAY & NOËL` : Monument Extended ou Druk Wide en graisse moyenne, avec une approche de +40 à +80. **Vérifier la présence du glyphe Ë** ; s'il manque, changer de police plutôt que de simuler le tréma.
- Niveaux 3 et 4 : Helvetica Neue (Medium ou Bold) ou Gotham, avec une approche de +20 à +40. Justification : lisibilité aux petits corps sur mobile ; la touche expérimentale reste au niveau 1.
- Deux familles au plus, en plus de l'éventuel Futura de repli. Pas d'italique, de contour ni d'ombre portée.
- Textes saisis dans la casse exacte du brief : pas d'option « Capitales » qui transformerait `@shoplegitstoree`.

### Texture et raccord VHS (avec les seules opérations disponibles)
- **Grain global**, piste A comme B : calque pixel gris 128, `filter noise` monochrome, `gaussianBlur` de 0,3 à 0,5 px, en mode Incrustation, au-dessus du fond et sous la typographie (comme le pop-up). Dosage plus présent que dans le pop-up pour préparer la VHS, sans nuire à la lisibilité des petits corps.
- **`-30%`** : passer le texte en objet dynamique (`toSmartObject`) et lui appliquer un `ripple` faible, une petite ondulation de « tracking » de bande. C'est la distorsion déjà approuvée sur le titre du pop-up, appliquée ici au seul élément dominant. Le texte reste éditable par double-clic.
- **Option « bavure VHS », une seule, à doser au QA** : une copie du `-30%` en objet dynamique, avec un `motionBlur` horizontal (angle 0) et une opacité de 20 à 35 %, décalée de 4 à 10 px en x, dans la couleur d'accent ou le blanc cassé. Elle évoque la traînée horizontale du signal analogique.
- **Trame (`halftoneMask`)** : non retenue par défaut dans la piste A, pour garder la densité maximale du chiffre et distinguer le post du pop-up. Dans la piste B, elle est possible sur le `-30%`, pour reprendre le code du pop-up. Voir Q4.
- `softSpot` : facultatif, un seul, très diffus, en dessous de 10 % de différence de luminance, pour casser l'aplat du fond comme une lumière de tube. À supprimer si on le remarque comme un effet.
- Interdit : les scanlines faites de `rect` (elles se liraient comme des traits) et les `circles`.

### Logo
- Le traitement mono éprouvé donne un logo **blanc cassé**, dans la couleur des niveaux 2 à 4 ; il ne prend jamais l'accent. Sur un fond quasi noir, la formule de compensation du mode SCREEN donne une valeur solidColor quasi égale à la cible. Le graphic-designer la calcule et la note.
- La boîte de placement est calculée à partir de l'emprise visible mesurée (fractions 0,844 × 0,2983 du canevas, relevées sur le test d'intégration) pour obtenir une hauteur visible de 70 à 110 px.

## 7. À éviter
- Les clichés de Noël : sapins, flocons, bonnets, paillettes, rouge et vert de Noël, guirlandes lumineuses.
- Les clichés de Black Friday : étoiles d'explosion, étiquettes de prix, bandeaux « SALE », jaune et rouge criards, chiffres en 3D ou métalliques.
- Tout trait, filet, cadre ou soulignement.
- Plus d'une couleur d'accent, ou l'accent posé ailleurs que sur le `-30%`.
- Une distorsion qui gêne la lecture du `-30%` en vignette.
- Reprendre les ondes, la composition en deux colonnes ou le fond texturé vert de la v0 du pop-up (ce dernier appartient à l'affiche de la collaboration).
- Dessiner ou suggérer un symbole Adinkra, un motif « africain » générique ou un drapeau.
- Le rendu plastique : dégradés lisses, lueurs (glow), ombres portées, biseaux.

## 8. Références utilisées
| Référence | Statut | Usage |
|---|---|---|
| Pop-up v009 (`brands/_collab-leg1t-atemit/approved-designs/2026-11-27_popup-createurs_v009/`) | APPROUVÉ, **collaboration**, pas LEG1T seul | Procédés seulement : grain, distorsion du titre, logo mono, absence de traits, typographie dominante. Pas sa palette dans la piste A, ni ses ondes ou sa grille |
| Affiche v0 du pop-up | APPROUVÉE comme base **du pop-up** | Rien de repris, sinon par la v009 |
| Références LEG1T (`brands/leg1t/references/`) | **Aucune** | — |
| Designs approuvés ou rejetés LEG1T | **Aucun** | — |
| Analyse du compte LEG1T | **Aucune** (export non déposé) | — |
| Rushs `IMG_9767.MOV` et `IMG_9768.mov` (une image chacun) | Assets du projet, pas des références de style | Constat de couleur produit (ocre doré sur noir) pour l'accent ; à confirmer |

## 9. Critères de validation pour le quality-reviewer
Chaque point se vérifie sur le PNG, ouvert avec Read, et dans le PSD avec `inspect_psd`. Tout point qui ne peut pas être observé est NON VÉRIFIABLE.

| # | Critère | Mesure / seuil |
|---|---|---|
| V1 | Textes exacts | Les 5 calques texte reproduisent les chaînes du §2 au caractère près (casse, espaces, `&`, `Ë`, `É`, `'`, `@`). Aucun autre calque texte, hors placeholder `[À FOURNIR]` |
| V2 | Dominance du -30% | Capitale du `-30%` ≥ 2,8 × celle de `BLACK FRIDAY & NOËL` ; largeur d'encre du `-30%` comprise entre 0,70 et 0,90 × 952 px |
| V3 | Hiérarchie 2 > 3 > 4 | Capitale niveau 2 > niveau 3 ≥ niveau 4 ; les deux lignes du niveau 3 ont un style identique |
| V4 | Marges | Toute encre (texte et logo visible) dans x 64 → 1016 et y 64 → 1286, avec une tolérance de 2 px |
| V5 | Aucun trait | Aucun calque `rect` hormis un fond éventuel ; aucun filet, cadre ou soulignement visible sur le PNG |
| V6 | Palette | Piste A : 3 teintes au plus (fond, blanc cassé, accent), hors grain. Accent présent **seulement** sur le `-30%` et son éventuelle bavure |
| V7 | Lisibilité en vignette | PNG réduit à 270 × 338 px dans le scratchpad : `-30%` et `BLACK FRIDAY & NOËL` lisibles. PNG réduit à 540 × 675 px : `DM @shoplegitstoree` lisible |
| V8 | Contraste | Blanc cassé sur fond : ratio ≥ 12:1. Accent sur fond : ratio ≥ 4,5:1 |
| V9 | Corps minimum | Niveau 4 ≥ 30 pt et capitale ≥ 21 px |
| V10 | Grain | Écart-type de luminance mesuré sur une zone de fond de 200 × 200 px sans texte, entre 4 et 10 niveaux (sur 255) |
| V11 | Distorsion | Ripple présent comme filtre dynamique sur un objet dynamique qui contient le texte `-30%` (toujours éditable) ; bords du chiffre ondulés de 6 px au plus |
| V12 | Logo | Objet dynamique pointant sur `Layer 1.psd`, groupe en SCREEN avec Invert et solidColor écrêtés, aucune déformation (ratio conservé à 0,5 % près), hauteur visible de 70 à 110 px, rendu blanc cassé ±12 par canal. Empreinte SHA-256 de l'original inchangée |
| V13 | Interdits | Pas de symbole Adinkra, d'ondes, d'ombre portée, de contour ni de glow ; aucune mention d'ATéMiT ou de FOR 2 KULTUR |
| V14 | Structure | Calques nommés, groupes ordonnés (fond, texture, typographie, logo) ; PSD et PNG dans `exports/2026-12-leg1t-blackfriday-noel/v001/` ; pas d'écrasement |
| V15 | Raccord carrousel | **NON VÉRIFIABLE** tant que la slide 2 n'existe pas. À contrôler côte à côte dès qu'un aperçu VHS est disponible : même famille de noir, de grain et de blanc cassé |

## 10. Questions ouvertes pour le fondateur
1. **Piste** : A (noir, blanc cassé, un accent produit), recommandée, ou B (vert et jaune, en lien explicite avec le pop-up) ?
2. **Couleur d'accent** : sur les rushs actuels, le symbole du t-shirt paraît **ocre doré**. La mission parle de rouge et d'orange. Quel vêtement, ou quelle image du film « Consciousness », faut-il utiliser pour prélever la teinte ? Peux-tu fournir une photo nette du t-shirt ?
3. **Textes** : les 5 textes du brief sont-ils définitifs ? Le `-30%` est gardé tel quel, sans espace avant le signe % : la forme française « -30 % », avec une espace insécable, n'est qu'une option **à valider**, pas appliquée.
4. **Trame** : souhaites-tu retrouver la trame de points du pop-up sur le `-30%` (code commun avec le pop-up), ou un chiffre plein (plus net, plus distinct) ?
5. **Apostrophe** : faut-il garder `JUSQU'AU` avec l'apostrophe droite du brief, ou passer à l'apostrophe typographique `JUSQU’AU` ?
6. **Logo** : en haut (signature d'ouverture) ou en pied avec le DM ? La recommandation est en haut, et petit.
7. **Proposition de règle** (art-memory) : le retour « pas de traits séparateurs » est consigné comme PONCTUEL pour le pop-up et appliqué ici à la demande du coordinateur. Faut-il en faire une règle permanente pour LEG1T ?
