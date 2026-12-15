# Phase 6 · La revue humaine finale, la fusion, la recette

| 5 min | PR verte, commentaires résolus | votre revue écrite, la PR fusionnée, l’Issue fermée, le déploiement `recette` approuvé |

## Objectif

La dernière décision est **humaine** : vous relisez, vous signez votre revue, vous fusionnez, et vous ouvrez vous-même la porte de la recette.

## Point de départ

- La PR verte, la checklist de revue (annexe C), l’Issue #n ouverte à côté.

## Étapes

1. **Files changed** : filtrez sur `src/tests/` d’abord, puis le code, puis la documentation.
2. Pour chaque critère de l’Issue, retrouvez son test. Il en manque un : pas de fusion.
3. Parcourez la checklist de l’annexe C. Laissez au moins un commentaire de ligne (question ou demande).
4. **Review changes › Comment** : « Relu : … Vérifié : … Risque restant : … ». Vous ne pouvez pas approuver votre propre PR : c’est voulu, et c’est le sujet de la restitution.
5. **Squash and merge**, message `feat(#n) : …`. Vérifiez que l’Issue s’est fermée.
6. **Actions** : le run sur `main` attend votre approbation pour `recette`. **Review deployments › Approve and deploy**. L’artefact apparaît en bas du run.

## Indices

1. Plus de 400 lignes modifiées ? Demandez-vous ce qui aurait dû être une autre PR : notez-le dans votre revue.
2. Une ligne que vous ne savez pas expliquer : posez la question en commentaire au lieu de fusionner.
3. La trace complète, pour la restitution : onglet **Conversation** de la PR, puis **Deployments** du dépôt.

## Livrable

- Une revue écrite dans la PR, au moins un commentaire de ligne
- PR fusionnée en squash, Issue #n fermée
- Déploiement `recette` approuvé par vous, artefact présent
- Votre refus argumenté prêt pour la restitution

## Pièges à observer

- Fusionner parce que tout est vert : la CI prouve ce qu’on lui demande, rien de plus.
- « Prevent self-review » coché sur `recette` : vous ne pourrez pas approuver seul. Décochez-le pour le TP.
- Fusion en « Create a merge commit » : l’historique garde les commits intermédiaires des agents.

## Bonus

- Ajoutez au ruleset **Require conversation resolution before merging** : un commentaire non traité bloque la fusion.
- Ajoutez un job CodeQL au workflow, avec `security-events: write` sur ce job seulement.

## Coincé ?

- Fusion bloquée ? Le message dit quelle règle manque : statut, conversation, ou branche à mettre à jour (**Update branch**).
