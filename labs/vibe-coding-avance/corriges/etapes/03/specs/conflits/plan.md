# Plan · règle des conflits

## Fichiers touchés

- `packages/domain/src/reservations/conflits.ts` : `verifierDemande`, seule fonction modifiée.
- `packages/domain/src/reservations/conflits.test.ts` : les tests unitaires (nouveau), écrits et commités d’abord.
- Rien dans `apps/api` : la route `POST /reservations` appelle déjà `verifierDemande` et renvoie 409 `{ code, message }`.

Pas touchés : `tests/acceptance/`, `time.ts` (on l’utilise, on ne le change pas), aucune dépendance.

## Étapes

1. Tests rouges depuis la spec (un critère = un test), commit.
2. Contrôles simples : durée, passé, places.
3. Horaires : `partiesLocales` sur début et fin, même date, jour ouvré, bornes d’ouverture.
4. Bureau privatif : refus si une réservation confirmée chevauche.
5. Salle partagée : occupation maximale sur l’intervalle demandé (somme aux instants de début), + places demandées ≤ capacité.
6. Revue de diff, `npm run test:atelier3`, `npm run garde`, commit.

## Risques

- Additionner toutes les réservations qui chevauchent (faux : voir le critère « deux réservations de 5 places »).
- Comparer des heures UTC aux horaires d’ouverture locaux.
- Un agent qui modifie le test d’acceptance pour passer au vert : deny sur `tests/acceptance/`.
