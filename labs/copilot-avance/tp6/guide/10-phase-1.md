# Phase 1 · Les rails : CI/CD et branche protégée

| 8 min | Avant tout code | `.github/skills/pipeline-ci/SKILL.md`, `.github/workflows/ci.yml`, ruleset `main`, environnement `recette` |

## Objectif

Poser la voie de livraison **avant** la fonctionnalité : une CI qui prouve, une branche `main` qu’on ne touche plus qu’en PR, une recette qu’un humain ouvre.

## Point de départ

Votre fork à jour (`git switch main && git pull`, `gh repo set-default` fait). Squelette de la skill en annexe A, YAML à trous en annexe B, tous deux collés dans le Chat.

## Étapes

1. Créez `.github/skills/pipeline-ci/SKILL.md` à partir du squelette.
2. Rôle **Agent** : « Écris `.github/workflows/ci.yml` : `verifier` sur chaque PR et chaque push sur main, `livrer` sur main seulement, environnement `recette`. » `pipeline-ci` doit figurer dans les **Références**.
3. Relisez avec les quatre vérifications du module 6 (permissions, versions, `npm ci`, portes), puis lancez en local la commande de couverture : verte à 90, rouge à 99.
4. Pattern D seulement : ajoutez `.github/workflows/copilot-setup-steps.yml` (fiche D).
5. Commit `ci : vérifier et livrer` sur `main`, push. **Actions** : `verifier` vert ; `livrer` passe une première fois sans approbation (l’environnement `recette` est créé à la volée, sans règle).
6. **Settings › Environments › recette** : Required reviewers = vous.
7. **Settings › Rules › Rulesets** : un ruleset sur la branche par défaut, réglé comme l’annexe B (PR, statut `verifier`, revue Copilot si proposée), **Active**.

## Indices

1. Le job `livrer` ne doit jamais tourner sur une PR : une condition `if:` sur l’évènement **et** sur la branche, plus `needs: verifier`.
2. `permissions: contents: read` au niveau du workflow suffit aux deux jobs : `upload-artifact` ne demande rien de plus.
3. Les portes exactes (couverture, audit) sont dans l’annexe B. Pas de `npm pack` : le `package.json` n’a pas de version, l’artefact part avec `upload-artifact`.

## Livrable

- `ci.yml` poussé, `verifier` vert dans Actions
- `recette` créé, vous en relecteur requis
- Ruleset actif : PR et statut `verifier` requis
- La skill `pipeline-ci` citée dans les Références

## Pièges à observer

- `pull_request_target` proposé par l’agent : il exécute le code d’une PR externe avec les droits du dépôt. Refusez.
- Des actions en `@v3` ou `@v4` : les versions de la date d’entraînement. Au 15 décembre 2026 : `checkout` et `setup-node` en v7, `upload-artifact` en v7.
- `verifier` introuvable dans le ruleset : un statut n’apparaît qu’après un premier run.
- Un fork n’exécute aucun workflow tant que vous ne les avez pas activés.

## Coincé ?

- Le YAML de l’annexe B est presque complet : remplissez ses trois trous.
- Plus que 2 minutes ? Activez le ruleset sans l’environnement : vous créerez `recette` en phase 6.
