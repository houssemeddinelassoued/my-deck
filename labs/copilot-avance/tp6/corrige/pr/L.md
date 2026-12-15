Closes #1

## Ce qui change
- Lot 1 · `domain/waitlist.ts` : `WaitlistEntry`, `selectPromotions` (FIFO, gloutonne, purge du passé).
- Lot 2 · `WaitlistRepository` en mémoire (ordre d’inscription).
- Lot 3a · inscription, retrait, liste : `POST /api/waitlist`, `GET /api/waitlist/mine`, `DELETE /api/waitlist/{id}`.

## Critère → test
| Critère | Test |
|---|---|
| 1 · FIFO gloutonne | `FIFO gloutonne : la première promue occupe le créneau` |
| 2 · bornes now / passé | `promotion seulement si tout le créneau est libre ; passé → purgée ; début = now → promue` |
| 3 à 5 · HTTP | tests du lot 3a, un par décision Q1, Q5, Q6, Q7 |

## Preuves
- `npm test` vert, `npm run typecheck` vert, couverture ≥ 90 %.
- Auditeur : inscription illimitée signalée au lot 3a, fermée par le plafond de 20 entrées (Q7).

## À relire en premier
1. Les tests du domaine 2. `selectPromotions` 3. les routes.

## Risques restants
- Lots 3b (promotion sous le verrou de salle) et 4 (OpenAPI) : Issue de suivi.

Assisté par des agents Copilot, pattern A · relais par lots.
