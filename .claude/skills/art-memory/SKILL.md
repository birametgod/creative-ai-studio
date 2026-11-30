---
name: art-memory
description: Lire et alimenter la mémoire artistique LEG1T / ATéMiT (références, designs approuvés/rejetés, retours du fondateur, règles validées). À utiliser avant toute production et à chaque retour du fondateur.
---
# Mémoire artistique

## Avant de produire
Lire, pour chaque marque concernée (et `brands/_collab-leg1t-atemit/` pour une collaboration) :
1. `brand-guidelines.md`, la base, encore à valider ;
2. `validated-rules.md`, les règles validées : elles priment sur toute préférence d'agent ;
3. `references/INDEX.md` et les fichiers des références APPROUVÉES utiles au brief. Les ouvrir et les regarder réellement, ne pas se fier au seul nom ;
4. `approved-designs/` et `rejected-designs/`, notes et aperçus des projets proches ;
5. `feedback-log.md` : uniquement les retours du même projet, ou ceux au statut RÈGLE VALIDÉE.
6. `brand-analysis.md` : analyse de ce que la marque publie réellement (agent brand-analyst). Seuls les « Faits observés » sont fiables ; les interprétations et les pistes ne sont que des propositions. Elles ne priment jamais sur les points 1 et 2.

Si une catégorie de références est vide, l'écrire explicitement dans la direction artistique. Ne jamais prétendre s'inspirer d'une référence inexistante.

## Quand le fondateur fait un retour
1. Consigner le retour **verbatim** dans `feedback-log.md` de la ou des marques concernées : date, projet, version, interprétation.
2. Portée par défaut : **PONCTUEL**. Il s'applique à ce projet seulement.
3. Si le retour semble généralisable, le marquer **PROPOSITION DE RÈGLE** et poser la question au fondateur dans la réponse : « Faut-il en faire une règle permanente pour <marque> ? ». Ne rien écrire dans `validated-rules.md` sans un oui explicite.
4. Après validation : ajouter la règle `R-NNN` dans `validated-rules.md`, puis mettre à jour le statut dans le journal.
5. Approbation ou rejet d'un design : sur instruction du fondateur, copier l'aperçu dans `approved-designs/` ou `rejected-designs/AAAA-MM-JJ_<projet>_vNNN/`, avec un `note.md`. Ne jamais déplacer ni modifier le PSD source dans `exports/`.

## Interdits
- Transformer une préférence ponctuelle en règle sans validation.
- Modifier `brand-guidelines.md` sans demande explicite.
- Ajouter une référence trouvée en ligne sans indiquer sa source et sans le statut PROPOSÉE.
