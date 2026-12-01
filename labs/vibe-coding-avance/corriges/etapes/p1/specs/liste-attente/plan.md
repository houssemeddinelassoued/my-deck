# Plan · liste d’attente

## Fichiers

- `packages/domain/src/liste-attente.ts` (nouveau) : types `Inscription`, `verifierInscription`, `occupation`, `position`, `rafraichir`, `confirmer`. Pur : l’heure courante est un paramètre.
- `packages/domain/src/liste-attente.test.ts` (nouveau) : tests unitaires, écrits d’abord.
- `apps/api/src/magasin.ts` : un tableau `inscriptions`.
- `apps/api/src/attente.ts` (nouveau) : `rafraichirEtNotifier(ctx)`, appelé après chaque annulation et avant chaque lecture.
- `apps/api/src/routes/liste-attente.ts` (nouveau) : les cinq routes ; `routes/index.ts` : une ligne.
- `apps/api/src/routes/reservations.ts` : l’occupation inclut les places tenues ; l’annulation déclenche les promotions.
- `apps/web/src/` : bouton « Liste d’attente » sur un créneau complet.

## Étapes

1. Spec et questions (fait). 2. Tests rouges du domaine, commit. 3. Domaine au vert, commit.
4. Routes API, `npm run test:projet`. 5. Interface. 6. E2E via Playwright MCP, relecteur, PR.

## Risques

- Promouvoir sans tenir la place : une réservation directe la prendrait.
- Oublier l’expiration (aucune tâche planifiée) : la constater à chaque accès.
- Comparer des heures locales : toujours via `time.ts`.
