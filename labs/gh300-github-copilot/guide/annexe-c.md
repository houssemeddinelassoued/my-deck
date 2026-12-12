# Annexe C · Les textes à copier

## Lab 2 · .github/copilot-instructions.md

```
# Covoit : consignes pour Copilot

- Code en JavaScript moderne (modules ES, async/await), sans dépendance externe.
- Tests avec node:test et node:assert/strict, dans le dossier test/.
- Commentaires et messages d'erreur en français.
- Toute nouvelle route HTTP a un test.
- Ne jamais écrire de secret dans le code : lire process.env.
```

## Lab 2 · .github/prompts/nouvelle-route.prompt.md

```
---
description: Ajouter une route HTTP à Covoit, avec son test
agent: agent
---
Ajoute la route ${input:route:GET /trajets/:id/places} dans src/server.js.

- Respecte le style des routes existantes (fonction json()).
- Renvoie 404 avec { erreur } si le trajet n'existe pas.
- Ajoute un test d'intégration dans test/server.test.js.
- Lance npm test et corrige jusqu'à ce que tout soit vert.
```

<!-- col -->

## Lab 3 · Le prompt en 5 ingrédients

```
Contexte : projet Node.js sans dépendance, tests avec node:test.
Objectif : écris validerPlaque(plaque) dans src/validation.js,
pour les plaques françaises au format AA-123-AA.
Contraintes : majuscules uniquement, lettres I, O et U interdites,
tirets obligatoires, renvoie un booléen.
Exemples : valides AB-123-CD, ZZ-999-ZZ ;
invalides AB123CD, AI-123-CD, ab-123-cd.
Format : la fonction exportée et 4 tests, sans explication.
```

## Lab 3 · Les 3 trajets d’exemple (few-shot)

```
{ "id": "D1", "conducteur": "leo", "depart": "Tours", "arrivee": "Orléans",
  "date": "2027-02-01", "heureDepart": "07:30", "heureArrivee": "08:40",
  "placesTotal": 3, "placesLibres": 2, "prixTotal": 18,
  "passagers": [{ "passager": "mia", "places": 1 }] }
{ "id": "D2", "conducteur": "eva", "depart": "Metz", "arrivee": "Nancy",
  "date": "2027-02-01", "heureDepart": "08:00", "heureArrivee": "08:45",
  "placesTotal": 2, "placesLibres": 0, "prixTotal": 10,
  "passagers": [{ "passager": "tom", "places": 2 }] }      // complet
{ "id": "D3", "conducteur": "sam", "depart": "Pau", "arrivee": "Tarbes",
  "date": "2027-02-02", "heureDepart": "17:15", "heureArrivee": "18:00",
  "placesTotal": 4, "placesLibres": 4, "prixTotal": 0,
  "passagers": [] }                                        // gratuit
```
