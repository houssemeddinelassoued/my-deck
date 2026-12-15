# Annexe B · Le workflow à trous et les réglages GitHub

### .github/workflows/ci.yml (trois trous)

```yaml
name: ci
on:
  pull_request:
  push:
    branches: [main]
permissions:
  contents: [___]                   # trou 1
concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true
jobs:
  verifier:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run typecheck
      - run: >-
          npx vitest run --coverage
          --coverage.include=src --coverage.exclude=src/tests
          --coverage.thresholds.lines=90
          --coverage.thresholds.branches=90
      - run: npm audit --audit-level=high --omit=dev
  livrer:
    needs: verifier
    if: [___]                       # trou 2 : push sur main
    runs-on: ubuntu-latest
    timeout-minutes: 10
    environment: [___]              # trou 3
    steps:
      - uses: actions/checkout@v7
      - uses: actions/upload-artifact@v7
        with:
          name: sallelibre-${{ github.sha }}
          path: |
            src
            !src/tests
            openapi.yaml
            package.json
            package-lock.json
          retention-days: 7
```

Versions vérifiées le 15 décembre 2026. Ici, « livrer » publie un artefact : en entreprise, ce job déploierait l’API en recette.

<!-- col -->

### Les quatre vérifications (module 6)

| # | Question | Dans ce YAML |
|---|---|---|
| 1 | Permissions minimales ? | `contents: read`, rien d’autre |
| 2 | Versions à jour, sources sûres ? | actions officielles, v7 |
| 3 | Installation reproductible ? | `npm ci` et le lockfile |
| 4 | Portes bloquantes ? | typecheck, couverture, audit |

### Le ruleset de main

| Règle | Réglage |
|---|---|
| Cible | Default branch |
| Require a pull request before merging | oui, 0 approbation |
| Require status checks to pass | `verifier` |
| Block force pushes | oui |
| Automatically request Copilot code review | si votre offre le propose |
| Require conversation resolution | bonus de la phase 6 |
| Enforcement status | **Active** |

### L’environnement recette

- **Settings › Environments › recette** (créé au premier run de `livrer`).
- **Required reviewers** : vous. « Prevent self-review » : décoché pour le TP, coché en entreprise.
- Dépôt public : disponible avec toutes les offres. Dépôt privé : selon l’offre GitHub.

### Sur un fork

- **Settings › General › Features › Issues** : coché.
- Onglet **Actions** : activer les workflows.
- `gh repo set-default <vous>/SalleLibre`.

### Pattern D

- `copilot-setup-steps.yml` sur `main` **avant** d’assigner l’Issue (fiche D).
- Une PR ouverte par Copilot n’exécute sa CI qu’après **Approve and run workflows**.
