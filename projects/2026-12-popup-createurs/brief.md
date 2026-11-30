# Brief — Pop-up Créateurs FOR 2 KULTUR × ATéMiT × LEG1T

- **Marques** : LEG1T, ATéMiT, partenaire FOR 2 KULTUR
- **Projet / objectif** : flyer promotionnel du pop-up ; améliorer l'affiche « v0 » réalisée par le fondateur.
- **Audience / message** : clientèle streetwear et mode créateur à Paris ; venir au pop-up le jour J, avec deux offres.
- **Support et dimensions** : master numérique 1080 × 1350 px, feed 4:5, en sRGB. *Format retenu par défaut, à confirmer.* Une version impression (A5 CMYK avec fond perdu) ou story (1080 × 1920) sera une déclinaison séparée, après validation.
- **Assets originaux disponibles** :
  - `brands/leg1t/logos/Layer 1.psd` : logo LEG1T noir avec fond blanc intégré, 4500 × 5400. Sur fond foncé, utiliser le traitement monochrome non destructif testé dans `exports/_integration-tests/photoshop-logo-mono/v001/`. Ce traitement est une PROPOSITION À VALIDER.
  - `brands/atemit/logos/logo Atémit blanc + fond noir + couleurs diola + eau + soleil  (2).png` : emblème ATéMiT en couleur (arbre, soleil, eau), sur fond transparent, 341 × 468.
  - `brands/atemit/logos/unnamed.png` : logotype ATéMiT au pinceau, noir sur fond transparent. Basse définition : 254 × 168.
  - **Manquant : logo FOR 2 KULTUR.** Ne pas le recréer. Placer un emplacement nommé « [LOGO FOR 2 KULTUR À FOURNIR] ».
  - Aucune photo produit, aucune référence visuelle déposée.

## Textes exacts (transcrits de l'affiche v0 du fondateur ; ne rien ajouter ni reformuler)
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
L'orthographe « ATéMiT » est imposée : A, T et M majuscules ; é et i minuscules.

## Affiche v0 du fondateur (description factuelle ; le fichier n'est pas encore dans le projet)
- Fond vert très foncé avec texture granuleuse (papier ou bruit), texte et graphismes en jaune vif uniquement : bichromie vert et jaune.
- En haut, une ligne de partenaires : globe filaire « FOR 2 KULTUR® » × « ATéMiT® » × « LEG1T® ». Ces deux derniers sont composés en caractères typographiques sans empattement, pas avec les logos originaux.
- Titre « POP-UP / CRÉATEURS » sur deux lignes, en lettres capitales grasses traitées en trame de points (halftone). Il occupe toute la largeur.
- Sous le titre, un motif d'ondes concentriques (cercles et arcs) en filets jaunes.
- Bloc offres en deux colonnes séparées par un filet vertical : à gauche « -30% » très grand, avec « SUR TOUTE LA SÉLECTION » ; à droite, l'étiquette « PACK », la liste des trois produits, « = 100 € » dans un cadre arrondi, puis « LE JOUR-J ».
- Bas de l'affiche : deux bandeaux séparés par des filets horizontaux, l'un pour la date et l'horaire, l'autre pour le pictogramme de lieu, « TITI PALACIO » et l'adresse.
- Le fondateur juge l'affiche « à améliorer » ; il n'a pas précisé quels points.

## Contraintes
- La palette vert foncé et jaune du pop-up est une palette de campagne, pas une charte permanente (voir `brands/leg1t/brand-guidelines.md`).
- Logos : utiliser uniquement les fichiers originaux, en objets dynamiques. Aucun logo redessiné ; aucune modification de forme ni de proportions. Toute recoloration est non destructive et à valider.
- Aucune image générée par IA utilisée comme affiche aplatie. Aucun claim, prix ou crédit inventé.
- Textes éditables, calques nommés et groupés.
- Polices : uniquement celles installées et listées par `list_fonts`. Les licences commerciales sont à confirmer par le fondateur.

## Livrables attendus
PSD éditable, aperçu PNG, rapport QA, justification artistique, limites techniques.

## Critères de validation (proposés)
1. Lecture en trois secondes : quoi (pop-up créateurs), quand (samedi 05 décembre, 11h–18h), où (Titi Palacio).
2. Offres lisibles sans hésitation, et sans concurrence visuelle avec le titre.
3. Logos originaux intacts et bien hiérarchisés entre les trois partenaires.
4. Composition plus aérée et plus maîtrisée que la v0, sans perdre l'énergie street.
5. Textes strictement identiques à la liste ci-dessus.

## Empreintes SHA-256 des originaux (relevées le 2026-11-27, à revérifier après chaque version)
```
643c9c0d4f3ff77a007676384d84a4f60b9741fbc16e11ddce52d8ab622a6357  brands/atemit/logos/logo Atémit blanc + fond noir + couleurs diola + eau + soleil  (2).png
7f8e5b16fed2e2566fc7eca4578c07eb4a9e4566ca02e3207c16d92ca4bb9be7  brands/atemit/logos/unnamed.png
91f6b927176a5e3139d45eaf3aada0ad040b43ed33ebb86cb4f8c26987eda822  brands/leg1t/logos/Layer 1.psd
```

## Correction du fondateur (2026-11-27) — attribution des offres
- **-30% sur toute la sélection** : LEG1T uniquement.
- **Pack ceinture + boxer + marcel = 100 €** : ATéMiT uniquement.
- Conséquence : toutes les versions v001 à v006 présentent ces offres sans attribution. Elles laissent croire que le -30% vaut pour tout le pop-up, ce qui est trompeur. Elles ne sont pas diffusables en l'état.
