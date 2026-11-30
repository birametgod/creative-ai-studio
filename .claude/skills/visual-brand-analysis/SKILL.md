---
name: visual-brand-analysis
description: Analyser l'identité visuelle publiée de LEG1T et ATéMiT (palettes, typographies, compositions, photographie, grading, textures, montage, storytelling, évolution des collections) à partir de sources autorisées, en séparant faits observés et interprétations. À utiliser pour alimenter la mémoire artistique.
---
# Analyse visuelle de marque

## Sources autorisées, par ordre de priorité
1. **Export officiel Instagram** du compte de la marque, déposé par le fondateur dans `assets/instagram-export/<marque>/`. Lecture seule.
2. **Assets locaux** : `assets/`, `brands/<marque>/references/`, `approved-designs/`, campagnes livrées dans `exports/`.
3. **Captures ou fichiers fournis manuellement** par le fondateur.
4. Pages web publiques de la marque hors Instagram (site officiel), éventuellement via Playwright, seulement si le site l'autorise. Respecter robots.txt et les conditions d'utilisation ; pas de connexion, pas de contournement.

**Interdit** : naviguer, faire défiler ou collecter Instagram de façon automatisée (Playwright ou autre). Les conditions d'utilisation d'Instagram interdisent la collecte automatisée sans autorisation. Interdits aussi : se connecter avec les identifiants du fondateur, contourner un mur de connexion ou une limite, utiliser un service tiers de scraping. Si une source manque, le dire et demander l'export.

## Méthode
1. **Inventaire** : liste datée des publications analysées (date, type photo / carrousel / reel, fichier, légende abrégée). Analyser un échantillon couvrant toute la période, au moins 30 publications si elles existent, ou tout le compte s'il est plus petit. Indiquer la taille de l'échantillon.
2. **Observation des images** : ouvrir réellement chaque image avec l'outil Read. Pour les vidéos, extraire des images clés avec ffmpeg dans le scratchpad (par exemple une image toutes les 2 s, plus les changements de plan), relever durée, cadence, format et nombre de plans avec ffprobe, et ne jamais modifier la source.
3. **Mesures** quand c'est possible : couleurs dominantes (échantillonnage sur copies réduites dans le scratchpad), ratio d'image, durée moyenne des plans. Une valeur estimée à l'œil est notée « estimation visuelle ».
4. **Axes d'analyse**, chacun dans une section distincte : identité visuelle globale, palettes chromatiques, typographies, compositions graphiques, traitement photographique, color grading, textures et matières, montage vidéo et storytelling, évolution des collections dans le temps.
5. Pour chaque axe, trois blocs :
   - **Faits observés** : uniquement ce qui est visible ou mesurable, avec la référence de la publication (date ou fichier). Exemple : « 14 publications sur 30 utilisent un fond vert foncé (2025-03 → 2025-11) ».
   - **Interprétations** : lecture artistique, marquée comme telle, avec son niveau de confiance (faible, moyen ou élevé) et les faits qui l'appuient.
   - **Pistes pour la production** : formulées comme PROPOSITIONS, jamais comme règles.
6. **Typographies** : identifier une police uniquement si elle est reconnaissable avec certitude ; sinon décrire sa catégorie (grotesque condensée, mécane, script…), sans nommer de fonte au hasard.
7. **Symboles et motifs** (Adinkra, motifs diola, etc.) : décrire sans attribuer de signification non fournie par la marque.

## Sorties
- `brands/<marque>/brand-analysis.md` : un fichier par marque, avec la date de l'analyse, les sources et l'échantillon en en-tête. Ajouter une nouvelle section datée à chaque mise à jour ; ne pas réécrire l'historique.
- Les nouvelles références visuelles intéressantes sont copiées, jamais déplacées, dans `brands/<marque>/references/<catégorie>/`, et inscrites dans `INDEX.md` avec le statut PROPOSÉE.
- Ne jamais modifier `brand-guidelines.md` ni `validated-rules.md`. Les propositions de règles passent par le skill art-memory, avec la validation du fondateur.
