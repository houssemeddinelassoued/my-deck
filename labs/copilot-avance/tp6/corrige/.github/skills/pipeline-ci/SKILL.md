---
name: pipeline-ci
description: Écrire ou modifier un workflow GitHub Actions de SalleLibre (CI, livraison). À utiliser dès qu’on demande un pipeline, un job, une porte de qualité ou un déploiement.
---
# Pipeline CI de SalleLibre

1. Permissions minimales : `contents: read` pour le workflow ; un job qui a besoin de plus le déclare lui-même.
2. Actions officielles, dernière version majeure vérifiée (ou épinglées par SHA). Jamais `pull_request_target`.
3. Installation reproductible : `npm ci`, cache npm, Node 22.
4. Portes bloquantes, dans l’ordre : `npm run typecheck`, tests avec couverture ≥ 90 % (lignes et branches), `npm audit --audit-level=high --omit=dev`.
5. Livraison : job séparé, seulement sur un push sur `main` (`github.event_name == 'push' && github.ref == 'refs/heads/main'`), `needs` la vérification, environnement `recette`.
6. `timeout-minutes` sur chaque job, `concurrency` par ref.
7. Aucun secret en clair, jamais d’`echo` d’un secret.
8. ARRÊTE-TOI : montre le YAML et les 4 vérifications avant d’écrire le fichier.
