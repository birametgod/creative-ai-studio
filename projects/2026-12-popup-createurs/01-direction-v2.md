# Direction v2 — « la v0 comme base » (addendum, prime sur 01-direction.md en cas de conflit)

## Retour du fondateur sur la v003 (2026-11-27, verbatim)
« c'est nice mais c'est pas encore ce que je veux, déjà il faut enlever les traits et faut que le pop up createurs soit écrit de cette manière [v0] et je préfère le background de cette photo, inspire toi vraiment de cette photo comme base »

Référence APPROUVÉE : `brands/_collab-leg1t-atemit/references/affiche-v0-popup-createurs.png` (1087 × 1447). Ouvrir l'image avant toute décision.

## Consignes (non négociables pour la v004)
1. **Aucun trait** : ni filets horizontaux, ni séparateur vertical, ni cadre en contour. La séparation entre les blocs passe uniquement par l'espace et la hiérarchie. Les aplats pleins (étiquette PACK, bloc prix) sont permis.
2. **Titre « POP-UP / CRÉATEURS » à la manière de la v0** : capitales larges et très grasses, jaune percé d'une trame de trous ronds réguliers, centrées, sur deux lignes.
   Recette testée (`exports/_integration-tests/halftone-v0-style/v004`) : police `DrukWide-Bold`, couleur (245,204,5), textes dans un groupe, puis l'opération `halftoneMask` sur ce groupe avec `radius` 10, `gray` 180 et `holes` à true. Le texte reste éditable.
3. **Fond de la v0** : vert profond légèrement chaud, centre un peu plus clair, fine texture tissée. Mesures relevées sur la v0 : coins autour de (3–8, 51–58, 26–31), centre autour de (19–26, 60–62, 19–21), écart-type de luminance 5 à 11 dans les zones vides.
   Recette testée (`halftone-v0-style/v001`) : fond (8,55,27) ; `softSpot` « HALO CENTRE » (rect [140,250,940,1100], feather 250, couleur (30,66,22), opacité 70) ; deux calques de texture gris 128 avec bruit 30 et `motionBlur` 6 px, à 0° et à 90°, en mode OVERLAY à 35 %.
4. **Structure de la v0 reprise**, de haut en bas :
   1. ligne des partenaires ;
   2. titre en trame ;
   3. ondes concentriques ;
   4. bloc offres sur deux colonnes, sans séparateur : à gauche « -30% » très grand avec « SUR TOUTE LA SÉLECTION » ; à droite l'étiquette PACK, la liste des produits sur trois lignes comme dans la v0, « = 100 € » et « LE JOUR-J » ;
   5. date et horaire ;
   6. lieu et adresse.

   Proportions et rythme proches de la v0, en plus aéré grâce à l'absence de filets.
5. **Ondes** : opération `circles` (cercles concentriques), plus `maskRect` qui les coupe dans une bande horizontale, comme dans la v0 (test v001).
6. **Palette** : fond vert texturé et jaune (245,204,5), mesuré sur la v0.
7. **Textes** : exactement ceux du brief.

## Décisions provisoires du coordinateur (à confirmer par le fondateur)
- **Ligne partenaires** : la v0 compose « ATéMiT® » et « LEG1T® » en caractères, pas avec les fichiers logo. Pour coller à la v0, garder cette ligne de texte, avec le placeholder du logo FOR 2 KULTUR en tête comme le globe de la v0, et **supprimer la bande de logos du pied**, absente de la v0. Question au fondateur : remplacer ces mots par les fichiers logo ?
- **Pictogramme de lieu** de la v0 : impossible à dessiner proprement avec le pont actuel (pas de forme personnalisée). Il est omis en v004 ; à fournir en fichier si souhaité.
- **« = 100 € »** : la v0 l'encadre d'un contour arrondi, ce qui est un trait. Le remplacer par un aplat jaune plein avec le texte en vert, cohérent avec l'étiquette PACK et sans trait.
- **Polices secondaires** : la v0 utilise une grotesque géométrique large et grasse pour les textes d'information. Choisir dans les polices installées, par exemple MonumentExtended-Ultrabold ou -Regular, Futura-Bold, Montserrat-Bold, et justifier le choix.

## Critères pour le QA
- Comparaison visuelle explicite avec la v0, côte à côte : structure, titre, fond.
- Zéro trait : aucun filet ni contour détecté.
- Titre en trame lisible à 360 px de large, texte éditable.
- Écart-type du fond comparable à celui de la v0 (5–11 dans les zones vides).
- Textes identiques au brief, originaux intacts, aucune régression de structure du PSD.
