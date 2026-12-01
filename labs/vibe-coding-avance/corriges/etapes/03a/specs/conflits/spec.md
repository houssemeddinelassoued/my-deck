# Règle des conflits de réservation

Une demande de réservation (espace, membre, début, fin, places) est acceptée ou refusée avec un code.
Les heures sont exprimées en heure locale de l’espace ; les instants sont comparés en UTC.

## Critères

Étant donné une salle partagée de 8 places
et une réservation confirmée 9:00–10:00 de 6 places
quand je réserve 9:30–11:00 pour 4 places
alors la demande est refusée avec le code CAPACITE_DEPASSEE

Étant donné une salle partagée de 8 places
et deux réservations confirmées de 5 places, 9:00–10:00 puis 10:00–11:00
quand je réserve 9:00–11:00 pour 3 places
alors la demande est acceptée (jamais plus de 8 personnes au même moment)

Étant donné un bureau privatif
et une réservation confirmée 9:00–10:00
quand je réserve 10:00–11:00
alors la demande est acceptée

Étant donné un bureau privatif
et une réservation confirmée 9:00–10:00
quand je réserve 9:30–10:30
alors la demande est refusée avec le code CRENEAU_OCCUPE

Étant donné une réservation annulée sur le créneau
quand je réserve ce créneau
alors l’annulation est ignorée

Étant donné une salle ouverte du lundi au vendredi de 8:00 à 20:00
quand je réserve 7:00–9:00, ou 19:00–20:30, ou un samedi
alors la demande est refusée avec le code HORS_HORAIRES

Étant donné une demande qui commence avant maintenant
alors elle est refusée avec le code DANS_LE_PASSE

Étant donné une demande dont la fin n’est pas après le début
alors elle est refusée avec le code DUREE_INVALIDE

Étant donné une demande de 0 place, ou de plus de places que la capacité
alors elle est refusée avec le code PLACES_INVALIDES

## Questions tranchées

- **10:00–11:00 après 9:00–10:00 : conflit ?** Non. Intervalles semi-ouverts [début, fin[.
- **Capacité d’une salle partagée : on additionne tout, ou on regarde le pire moment ?** Le pire moment : la somme des places présentes en même temps.
- **Bureau privatif : les places comptent-elles ?** Non : une réservation privatise l’espace, quel que soit le nombre de personnes (dans la limite de la capacité).
- **Heures locales ou UTC ?** Les horaires d’ouverture sont en heure locale de l’espace (`espace.fuseau`) ; les instants sont stockés et comparés en UTC.
- **Une réservation à cheval sur deux jours ?** Refusée : HORS_HORAIRES.
- **Ordre des contrôles** : durée, passé, horaires, places, puis capacité ou occupation. Le premier refus l’emporte.
- **Le message** explique le refus en français, pour l’interface.
