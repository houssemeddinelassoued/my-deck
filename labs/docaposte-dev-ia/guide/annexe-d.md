# Annexe D · Contexte et coût : les bons réflexes

## Savoir ce qui part au modèle

- Ouvrez la **Chat Debug View** (démo 7.1) : le prompt système (vos instructions), le **contexte** joint, les **réponses d’outils**, les **tokens**.
- Les instructions ciblées n’apparaissent que si l’agent touche les fichiers concernés.
- Le premier poste de tokens vient souvent des **sorties d’outils**, pas des instructions.
- Survolez le **pied de la réponse** : les tokens, dont ceux en cache (le cache de prompt).

## Choisir le bon niveau d’assistance

Du moins cher au plus cher : un outil de l’éditeur (renommer avec `F2`) → complétion ou suggestion d’édition → chat inline → **session agent** (Plan, puis Agent).

On ne monte d’un cran que si le précédent ne suffit pas.

## Garder le contexte petit

1. **Une tâche = une session.** Nouvelle session avec `Ctrl+N`.
2. Deux ou trois **fichiers nommés avec `#`** : pas tout le projet.
3. Une règle de test **concise** dans `tests.instructions.md`.
4. Un skill **réduit aux lignes utiles**.
5. `/compact` au bon moment, **avant** le compactage automatique.
6. `/fork` pour explorer une variante sans polluer la session.

<!-- col -->

## Alléger la facture

Depuis le 1er juin 2026, Copilot facture les **tokens**.

| Levier | Comment |
|---|---|
| Modèle par rôle | raisonnement pour **planifier**, économique ou Auto pour **exécuter** ; l’agent fige son choix |
| Outils | désactivez ceux dont la tâche n’a pas besoin (**Configure Tools**) |
| Boucles | faites **écrire un script**, puis exécutez-le, plutôt que de boucler dans le chat |
| Cache | ne **modifiez pas** les instructions ni le modèle en cours de session : cela casse le cache |
| Mesure | comparez le coût de tâches **réussies**, pas le prix au token |

## Règle de comparaison

À qualité égale seulement : mêmes tests au vert, même critère de fin.

## Ce qui coûte le plus, en pratique

- Une session agent qui dure toute la journée.
- Des sorties d’outils volumineuses (logs, listes de fichiers, verrous de dépendances).
- Un contexte rempli de fichiers « au cas où ».
- Un modèle de raisonnement utilisé pour une tâche mécanique.
