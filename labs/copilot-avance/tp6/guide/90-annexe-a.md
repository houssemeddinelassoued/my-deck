# Annexe A · Les trois skills à créer

### pipeline-ci (phase 1)

```markdown
---
name: pipeline-ci
description: Écrire ou modifier un workflow GitHub Actions
  de SalleLibre (CI, livraison). À utiliser dès qu’on demande
  un pipeline, un job, une porte de qualité ou un déploiement.
---
# Pipeline CI de SalleLibre
1. Permissions minimales : contents: read pour le workflow ;
   un job qui a besoin de plus le déclare lui-même.
2. Actions officielles, dernière version majeure vérifiée
   (ou épinglées par SHA). Jamais pull_request_target.
3. Installation reproductible : npm ci, cache npm, Node 22.
4. Portes bloquantes, dans l’ordre : typecheck, tests avec
   couverture ≥ [___] %, npm audit --audit-level=high --omit=dev.
5. Livraison : job séparé, seulement sur [___],
   needs la vérification, environnement recette.
6. timeout-minutes sur chaque job, concurrency par ref.
7. Aucun secret en clair, jamais d’echo d’un secret.
8. ARRÊTE-TOI : montre le YAML et les 4 vérifications
   avant d’écrire le fichier.
```

### redaction-issue (phase 2)

```markdown
---
name: redaction-issue
description: Transformer une idée de fonctionnalité de SalleLibre
  en Issue GitHub prête pour des agents. À utiliser pour
  « rédige l’Issue », « écris le ticket », « la user story ».
---
# Rédiger une Issue
1. Lis PLAN.md, copilot-instructions.md et le code concerné.
2. Écris issue.md : titre court ; contexte (2 lignes) ;
   user story ; critères d’acceptation numérotés,
   Étant donné / Quand / Alors, chacun vérifiable par une
   requête HTTP : au moins un nominal, un [___], un [___] ;
   Hors périmètre ; Questions (« ? », jamais tranchées par toi).
3. ARRÊTE-TOI : je relis issue.md.
4. Après mon accord : gh issue create --title "…"
   --body-file issue.md --label feature, puis le numéro.
```

<!-- col -->

### description-pr (phase 5)

```markdown
---
name: description-pr
description: Rédiger la description d’une pull request de
  SalleLibre à partir de l’Issue, des commits et des tests.
  À utiliser pour « décris la PR », « prépare la PR ».
---
# Décrire une PR
1. Lis l’Issue (gh issue view <n>), git log main..HEAD
   et git diff main --stat.
2. Écris pr.md :
   - « Closes #<n> » en première ligne ;
   - Ce qui change : une ligne par lot ;
   - Critère → test : [___] ;
   - Preuves : tests ajoutés, couverture, rapport d’audit ;
   - À relire en premier : [___] ;
   - Risques restants et Issues de suivi ;
   - « Assisté par des agents Copilot, pattern [___] ».
3. N’invente aucun chiffre : chaque preuve vient d’une
   commande lancée dans cette session.
4. ARRÊTE-TOI : je relis pr.md avant gh pr create.
```

### Ce qui fait une bonne skill

- La **description** dit quand l’utiliser, avec les mots que vous taperez : c’est elle qui déclenche le chargement.
- Le corps est une **procédure numérotée**, pas un cours.
- Un **ARRÊTE-TOI** avant toute action visible des autres (Issue, PR, push).
- Vérifiez dans chaque réponse la liste **Références** : la skill y figure, sinon reformulez avec les mots de la description.
- Les trous `[___]` sont vos décisions : ne les laissez pas à l’agent.

### Les skills déjà là

| Skill | Utilisée par | Quand |
|---|---|---|
| `matrice-de-tests` | Testeur | tests de chaque lot |
| `refactoring-sur` | Refactoreur | lot de nettoyage, si besoin |
