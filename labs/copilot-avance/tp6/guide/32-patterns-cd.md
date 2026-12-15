# Patterns · C Boucle courte, D Délégation au cloud

### C · Boucle courte (évaluateur et optimiseur)

```
Issue #n → Testeur : un test par critère (ROUGES)
                     ─► ARRÊT 1 · vous : les tests
┌► Livreur : code
│  évaluation : npm test + Auditeur + critères
└─ ✗ et tour < 3 : nouveau tour, avec le retour
✓, ou tour = 3 ─► ARRÊT 2 · vous : le diff ou la décision
```

**Quand** : une petite fonctionnalité aux critères vérifiables (S · Export iCal : un format normé, des cas limites précis).

**Indices pour écrire le Déroulé**

1. Le premier arrêt porte sur les **tests**, pas sur un plan : ce sont eux qui jugeront chaque tour.
2. L’évaluation est écrite comme une liste : tests verts, aucun bloquant de l’Auditeur, chaque critère cité avec son test.
3. Chaque réponse affiche le tour : « Tour 2/3 ».
4. Au troisième tour sans succès, le Livreur s’arrête et résume ce qui bloque : c’est une décision humaine.

**Coût** : 1 + 2 par tour. Trois tours : 7 sous-agents au plus.

**Risque** : la boucle qui « réussit » en affaiblissant un test. Interdisez-le en toutes lettres.

<!-- col -->

### D · Délégation au cloud (asynchrone)

```
Issue #n (critères) ─► Assignees › Copilot  → PR brouillon
   pendant ce temps : votre PR « outillage » (skills, livreur)
PR cloud → CI (à autoriser) → Livreur local : éventail de revue
   → vos commentaires « @copilot … » → Copilot corrige
   ─► vous : revue humaine, fusion, recette
```

**Quand** : une tâche bien spécifiée, que vous laissez tourner pendant que vous faites autre chose. Demande l’agent cloud dans votre offre.

**En phase 1**, avant le ruleset, poussez sur `main` :

```yaml
# .github/workflows/copilot-setup-steps.yml
name: Copilot Setup Steps
on: workflow_dispatch
jobs:
  copilot-setup-steps:        # nom imposé
    runs-on: ubuntu-latest
    permissions: { contents: read }
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 22, cache: npm }
      - run: npm ci
```

**Indices**

1. Ajoutez une consigne en assignant : « tests d’abord, un commit par lot, respecte PLAN.md ».
2. Votre Livreur n’a pas `edit` : il lit `gh pr diff <m>`, lance l’éventail et vous propose les commentaires.
3. La CI d’une PR créée par Copilot attend votre clic : **Approve and run workflows**.

**Risque** : moins de points d’arrêt. L’Issue et la revue portent tout le contrôle.
