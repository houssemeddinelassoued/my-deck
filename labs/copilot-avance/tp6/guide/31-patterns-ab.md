# Patterns · A Relais par lots, B Éventail puis synthèse

### A · Relais par lots (séquentiel)

```
Issue #n → Architecte : lots ─► ARRÊT 1 · vous : le plan
  lot k : Testeur (ROUGE) → Livreur (vert) → Auditeur
          faille bloquante ─► retour au Testeur
          commit feat(#n)
→ Documentaliste ─► ARRÊT 2 · vous : le diff
```

**Quand** : une fonctionnalité longue et bien découpable (L · Liste d’attente : cinq lots déjà décidés dans `PLAN.md`).

**Indices pour écrire le Déroulé**

1. L’Architecte rend des lots de 1 à 3 fichiers, chacun avec le critère de l’Issue qu’il couvre.
2. Le Testeur utilise la skill `matrice-de-tests` ; demandez-lui de **prouver** le rouge (sortie de `npm test`).
3. Le Livreur écrit le code minimal et ne touche à aucun test.
4. Le retour au Testeur après une faille : un test d’exploitation rouge d’abord, puis le correctif.

**Coût** : environ 2 + 3 × nombre de lots sous-agents. Cinq lots : 17 appels.

**Risque** : lent, et le contexte du Livreur grossit à chaque lot. Demandez un résumé d’une ligne par lot.

<!-- col -->

### B · Éventail puis synthèse (parallèle)

```
            ┌ Architecte : lots
Issue #n ───┼ Testeur : matrice de cas     → synthèse
            └ Auditeur : menaces             ─► ARRÊT 1
Livreur : code lot par lot (tests du Testeur)
            ┌ Auditeur : le diff
diff ───────┼ Testeur : critère → test ?   → synthèse
            └ Documentaliste : OpenAPI       ─► ARRÊT 2
```

**Quand** : une fonctionnalité à risques, où plusieurs regards indépendants comptent (M · Taux d’occupation : droits admin, fuite de données, bornes de période).

**Indices pour écrire le Déroulé**

1. Écrivez « **en parallèle** » et nommez les trois sous-agents dans la même phrase.
2. Chaque sous-agent reçoit l’Issue seule, pas le rapport des autres : c’est ce qui rend les regards indépendants.
3. La synthèse classe les retours : bloquant, à faire dans ce lot, Issue de suivi. Les contradictions remontent à vous.
4. Le second éventail relit `git diff main`, pas le code entier.

**Coût** : 6 sous-agents + 2 par lot. Trois fois plus cher qu’un relais sur une petite feature.

**Risque** : une synthèse qui lisse les désaccords. Demandez-lui de citer chaque désaccord tel quel.
