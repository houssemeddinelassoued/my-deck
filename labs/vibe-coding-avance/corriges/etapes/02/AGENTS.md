# Escale

Monorepo TypeScript (npm workspaces) : `packages/domain` (règles métier pures), `apps/api` (API Node, port 4310), `apps/web` (React + Vite, port 5173).

## Commandes

- Tests : `npm test` · un paquet : `npm test -w packages/domain` · un atelier : `npm run test:atelierN`
- Types : `npm run check` (doit passer avant de dire « fini »)
- Lancer : `npm run dev` · contrat intact : `npm run garde`

## Règles

- Le temps passe par `packages/domain/src/time.ts` : instants ISO UTC, heures locales via `partiesLocales` / `versInstant`. Jamais `new Date()` ni `Date.now()` ailleurs dans le domaine ou l’API ; l’heure courante vient de `ctx.maintenant()`.
- Chaque espace a son fuseau (`espace.fuseau`) : horaires et créneaux sont en heure locale de l’espace.
- Erreurs API : `{ code, message }`, code en MAJUSCULES (`ESPACE_INCONNU`, `DATE_INVALIDE`…). Entrées validées par zod.
- Argent en centimes (entiers), jamais de flottants.
- Une nouvelle route : un fichier dans `apps/api/src/routes/`, une ligne dans `routes/index.ts`.
- Pas de nouvelle dépendance sans me demander.

## Interdits

- Ne jamais modifier `tests/acceptance/`, `vitest.config.ts`, `playwright.config.ts` : c’est le contrat. On corrige le code.
- Ne pas ouvrir `reprises/`.
- Pas de `git push`.

## Fini =

Tests de l’atelier verts + `npm run check` + `npm run garde` + un résumé du diff (fichiers touchés, pourquoi).
