Closes #1

## Ce qui change
- Lot 1 · `domain/icalendar.ts` : `escapeText`, `fold` (75 octets), `toICalendar`, fonctions pures.
- Lot 2 · `GET /api/bookings/mine.ics` (`BookingService.exportMine`), documenté dans `openapi.yaml`.

## Critère → test
| Critère | Test |
|---|---|
| 1 · 200 text/calendar, un VEVENT complet | `S : 200 text/calendar, seulement mes réservations, objet hostile neutralisé` |
| 2 · calendrier vide valide | `calendrier vide valide` |
| 3 · 401 sans jeton | `S : 401 sans jeton` |
| 4 · objet hostile échappé | `échappe \ ; , et les retours à la ligne` + test HTTP du critère 1 |
| 5 · seulement mes réservations | test HTTP du critère 1 (`not.toContain('Bob')`) |

## Preuves
- `npm test` : 132 tests verts (dont 11 nouveaux), `npm run typecheck` vert.
- Couverture : 96,7 % des lignes, 96,5 % des branches (seuil 90 %).
- Auditeur : 1 bloquant trouvé au lot 1 (injection de `ATTENDEE:` par un retour à la ligne dans l’objet), fermé par un test d’exploitation.

## À relire en premier
1. `src/tests/corrige/corrige.test.ts` 2. `src/domain/icalendar.ts`

## Risques restants
- Les noms de salle très longs sont pliés : à vérifier dans un agenda réel (Issue de suivi).

Assisté par des agents Copilot, pattern C · boucle courte.
