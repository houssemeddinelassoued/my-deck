# Fonctionnalités · S, M ou L : une seule

### S · Export iCal de mes réservations

*En tant que membre, je télécharge mes réservations à venir au format iCalendar pour les voir dans mon agenda.*

1. `GET /api/bookings/mine.ics` → `200`, `Content-Type: text/calendar; charset=utf-8`, un `VEVENT` par réservation à venir : `UID`, `DTSTART` et `DTEND` en UTC, `SUMMARY` = objet, `LOCATION` = nom de la salle.
2. Sans jeton → `401`. Aucune réservation → un `VCALENDAR` valide, sans `VEVENT`.
3. **Sécurité** : un objet contenant un retour à la ligne, `;` ou `,` est échappé (RFC 5545) ; seules **mes** réservations sortent.

**Lots suggérés** : 1 · `domain/icalendar.ts`, fonction pure · 2 · route, test HTTP, OpenAPI.

**Ce que l’Auditeur devrait trouver** : l’injection d’une propriété (`ATTENDEE`, `URL`…) par un retour à la ligne dans l’objet.

**Pattern conseillé** : C. Aucune dépendance : le format tient en quelques lignes.

### M · Taux d’occupation d’une salle (admin)

*En tant qu’admin, je connais le taux d’occupation d’une salle sur une période, pour décider d’en ouvrir une autre.*

1. `GET /api/rooms/{id}/occupancy?from=2026-12-07&to=2026-12-11` → `200` `{ roomId, from, to, openMinutes, bookedMinutes, rate }`, sur les heures ouvrées (lundi–vendredi, 8h–19h).
2. Membre → `403`. Salle inconnue → `404`. `from` après `to`, ou plus de 31 jours → `400`.
3. **Sécurité** : la réponse ne contient ni propriétaire ni objet de réservation.

**Lots suggérés** : 1 · `domain/occupancy.ts` (pur) · 2 · `RoomService.occupancy` · 3 · route, schéma zod, OpenAPI.

**Ce que l’Auditeur devrait trouver** : une période illimitée (calcul coûteux), un contrôle de rôle oublié.

**Pattern conseillé** : B.

<!-- col -->

### L · Liste d’attente

*En tant que membre, je m’inscris sur un créneau occupé ; si la réservation est annulée, je deviens titulaire.*

Les décisions sont **déjà prises** : section « Feature · Liste d’attente » de `PLAN.md` et matrice validée dans `src/tests/CASES.md` (Q1 à Q12). Votre Issue les reprend, elle ne les rediscute pas.

1. `POST /api/waitlist` sur un créneau occupé → `201` ; sur un créneau libre → `409` (il faut réserver).
2. Annulation d’une réservation → les entrées de la salle sont promues dans l’ordre d’inscription, si leur créneau est entièrement libre.
3. `GET /api/waitlist/mine` → seulement mes entrées. `DELETE /api/waitlist/{id}` d’autrui → `403` (l’admin peut).
4. **Sécurité** : 20 entrées au plus par utilisateur (`409` au-delà) ; aucune promotion quand un membre tente d’annuler la réservation d’autrui.

**Lots décidés** : 1 · domaine (`selectPromotions`, pure, FIFO, gloutonne) · 2 · stockage · 3a · inscription, retrait, liste · 3b · promotion à l’annulation · 4 · HTTP et OpenAPI.

**En 17 minutes** : visez les lots 1 à 3a. Les lots 3b et 4 deviennent une Issue de suivi : c’est une décision de livraison, pas un échec.

**Ce que l’Auditeur devrait trouver** : une annulation concurrente qui promeut deux fois (`cancel` doit rester sous le verrou de salle), l’inscription illimitée.

**Pattern conseillé** : A.

### Pour toutes

- Routes sous `/api`, erreurs `AppError`, entrées validées par zod, `openapi.yaml` à jour.
- Aucun test existant modifié : les 121 restent verts.
