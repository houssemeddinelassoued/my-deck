# Liste d’attente · lots 1 à 3a

## Contexte
Une salle occupée oblige à surveiller les annulations. Les décisions sont prises : section « Feature · Liste d’attente » de PLAN.md et matrice validée de src/tests/CASES.md (Q1 à Q12). Cette Issue livre les lots 1 à 3a.

## User story
En tant que membre, je m’inscris sur un créneau occupé ; si la réservation est annulée, je deviens titulaire.

## Critères d’acceptation
1. **Nominal** — `selectPromotions` parcourt les entrées dans l’ordre d’inscription et promeut toute entrée dont le créneau est entièrement libre ; une entrée promue occupe le créneau pour les suivantes (Q3).
2. **Bornes** — Début égal à `now` → promue ; début passé → purgée sans promotion (Q4) ; intervalles `[début, fin[`.
3. **Nominal HTTP** — `POST /api/waitlist` sur un créneau occupé → `201` ; `GET /api/waitlist/mine` → seulement mes entrées ; `DELETE /api/waitlist/{id}` → `204`.
4. **Négatif** — Créneau libre → `409` (Q1) ; propriétaire d’une réservation sur le créneau → `409` (Q5) ; doublon chevauchant → `409` (Q6).
5. **Sécurité** — 21ᵉ entrée d’un utilisateur → `409` (Q7) ; retrait de l’entrée d’autrui par un membre → `403`.

## Hors périmètre (Issue de suivi)
- Lot 3b, promotion à l’annulation sous le verrou de salle ; lot 4, documentation OpenAPI complète.

## Questions
- Aucune : Q1 à Q12 sont tranchées.
