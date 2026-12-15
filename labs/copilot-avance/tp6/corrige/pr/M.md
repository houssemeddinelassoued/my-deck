Closes #1

## Ce qui change
- Lot 1 · `domain/occupancy.ts` : `openWindows`, `occupancy`, `spanDays`, fonctions pures.
- Lot 2 · `RoomService.occupancy` : période, salle, calcul.
- Lot 3 · `GET /api/rooms/{id}/occupancy` (admin), schéma zod `occupancyQuerySchema`, `openapi.yaml`.

## Critère → test
| Critère | Test |
|---|---|
| 1 · 200 avec 3300 / 120 / 0,0364 | `lundi 7 – vendredi 11 décembre : 5 jours × 660 min` + `M : 200 pour l’admin…` |
| 2 · heures ouvrées seulement | `ne compte que les heures ouvrées` |
| 3 · 403, 404, 400 | `M : 403 membre, 404 salle inconnue, 400 période inversée, trop longue ou date invalide` |
| 4 · ni propriétaire ni objet | `M : 200 pour l’admin, sans propriétaire ni objet` |

## Preuves
- `npm test` : 132 tests verts, `npm run typecheck` vert, couverture 96,7 % / 96,5 %.
- Éventail d’entrée : l’Auditeur a signalé la période illimitée (plafond 31 jours) ; l’éventail de sortie, la date impossible `2026-02-30` acceptée par `Date.parse` (refine ajouté).

## À relire en premier
1. Les tests 2. `src/domain/occupancy.ts` 3. le schéma zod.

## Risques restants
- Heures ouvrées en UTC : à confirmer avec le métier (Issue de suivi).

Assisté par des agents Copilot, pattern B · éventail puis synthèse.
