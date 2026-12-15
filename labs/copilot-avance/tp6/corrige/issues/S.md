# Export iCal de mes réservations

## Contexte
Les membres recopient leurs réservations à la main dans leur agenda. SalleLibre doit les exporter au format iCalendar (RFC 5545), sans dépendance.

## User story
En tant que membre, je télécharge mes réservations à venir au format iCalendar pour les voir dans mon agenda.

## Critères d’acceptation
1. **Nominal** — Étant donné une réservation à venir d’Alice, quand Alice appelle `GET /api/bookings/mine.ics`, alors la réponse est `200`, `Content-Type: text/calendar; charset=utf-8`, avec un `VEVENT` contenant `UID`, `DTSTART` et `DTEND` en UTC, `SUMMARY` = l’objet, `LOCATION` = le nom de la salle.
2. **Vide** — Étant donné aucune réservation à venir, alors la réponse est un `VCALENDAR` valide sans `VEVENT`.
3. **Négatif** — Sans jeton, la réponse est `401`.
4. **Sécurité** — Étant donné un objet contenant un retour à la ligne, `;` ou `,`, alors la valeur est échappée et aucune propriété ne peut être injectée (pas de ligne `ATTENDEE:` créée par l’objet).
5. **Sécurité** — Les réservations de Bob n’apparaissent jamais dans l’export d’Alice.

## Hors périmètre
- Abonnement par URL publique (webcal://), fuseaux horaires autres qu’UTC, réservations passées.

## Questions
- ? Inclure les réservations passées des 30 derniers jours (proposé : non).
