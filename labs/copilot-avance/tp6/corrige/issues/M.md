# Taux d’occupation d’une salle (admin)

## Contexte
Les admins décident d’ouvrir ou non une nouvelle salle sans chiffre. SalleLibre calcule l’occupation d’une salle sur ses heures ouvrées.

## User story
En tant qu’admin, je connais le taux d’occupation d’une salle sur une période, pour décider d’en ouvrir une autre.

## Critères d’acceptation
1. **Nominal** — Étant donné une réservation de 2 h le lundi 7 décembre 2026, quand l’admin appelle `GET /api/rooms/{id}/occupancy?from=2026-12-07&to=2026-12-11`, alors la réponse est `200` `{ roomId, from, to, openMinutes: 3300, bookedMinutes: 120, rate: 0.0364 }` (lundi–vendredi, 8h–19h UTC).
2. **Bornes** — Seules les minutes réservées pendant les heures ouvrées comptent ; `from` et `to` sont inclus.
3. **Négatif** — Membre → `403` ; salle inconnue → `404` ; `from` après `to`, période de plus de 31 jours ou date invalide → `400`.
4. **Sécurité** — La réponse ne contient ni propriétaire ni objet de réservation.

## Hors périmètre
- Occupation de toutes les salles en une requête, export CSV, jours fériés.

## Questions
- ? Fuseau horaire des heures ouvrées (proposé : UTC, comme le reste de l’API).
