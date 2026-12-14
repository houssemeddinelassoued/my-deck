# Annexe B · Écrire un bon prompt

## Les cinq ingrédients

| Ingrédient | Question | Exemple FrigoMalin |
|---|---|---|
| **Rôle** | qui parle ? | l’agent `architect`, ou « TypeScript senior » |
| **Contexte ciblé** | où regarder ? | `#PRODUCT.md`, `#docs/adr/0001-stockage.md` |
| **Tâche bornée** | quoi, et seulement quoi ? | « ne rédige que cet ADR » |
| **Contraintes et format** | quelles règles, quelle forme ? | « dans `src/domain`, fonction pure » |
| **Critère de fin** | à quoi voit-on que c’est fini ? | « termine par `npm test` au vert » |

Le critère de fin est le plus oublié. Sans lui, c’est l’agent qui décide quand il a fini.

## Six techniques qui changent tout

1. **Les questions d’abord** quand le besoin est flou.
2. **Le plan avant le code** pour toute tâche multi-fichiers.
3. **Les exemples** (few-shot) pour imposer un format ou un style.
4. **Les tests d’abord** pour fixer le comportement avant le code.
5. **Le rétro-prompt** : vous avez le résultat voulu, retrouvez la consigne.
6. **Un critère de fin vérifiable**, toujours.

## À éviter

« Fais-le bien » · « corrige tout » · « voici tout le projet » · « écris du code propre ».

<!-- col -->

## Gabarits à adapter

```
Clarifier
Je veux [objectif]. Avant d’écrire, pose-moi au plus 5
questions sur ce qui est ambigu. Attends mes réponses.
```

```
Planifier (rôle Plan)
À partir de #[fichiers], propose un plan en 3 à 5 lots
de 1 à 3 fichiers, tests d’abord, sans écrire de code.
```

```
Un lot (rôle Agent)
Lot 1 seulement. Écris les tests, puis le code. Lance
npm test et npm run lint. Arrête-toi quand ils passent.
```

```
Tests d’abord
Écris uniquement les tests de [fonction] : règles [..],
cas limites [..]. N’écris pas l’implémentation. Lance
les tests et montre-moi qu’ils échouent.
```

```
Rétro-prompt
Voici le résultat attendu : [résultat]. Écris le prompt
qui le produit du premier coup, avec les 5 ingrédients.
```

```
Relire
Relis ton diff : oublis, cas limites, écarts au plan
et aux ADR. Liste-les, ne corrige rien.
```
