# Covoit · dépôt d’entraînement GitHub Copilot (GH-300)

**Covoit** est la petite application de covoiturage interne d’une entreprise fictive : on cherche un trajet, on réserve des places, le prix est partagé entre les passagers. C’est une API Node.js **sans aucune dépendance**, conçue pour s’entraîner avec GitHub Copilot et préparer la certification Microsoft **GH-300 (GitHub Copilot)**.

> ⚠ Ce dépôt contient des **bugs et des failles de sécurité volontaires** (labs 1 et 4). Ne réutilisez pas ce code en production.

## Démarrer

1. Cliquez **Use this template** › **Create a new repository** (ou téléchargez le zip), puis ouvrez le dossier dans VS Code.
2. Prérequis : **Node.js 22 ou plus**, l’extension **GitHub Copilot**, un compte GitHub. **Copilot Free** suffit.
3. Lancez les tests :

```bash
npm test
```

État attendu au départ : **10 tests passent, 1 échoue, 2 sont ignorés**. C’est normal : le test rouge se corrige au lab 1, les tests ignorés s’activent quand vous écrivez `dureeEnMinutes`.

```bash
npm start   # l’API écoute sur http://localhost:3000
```

## Les quatre labs

| Lab | Sujet | Fichiers |
|---|---|---|
| 1 | Copilot dans l’IDE : inline, NES, `/explain`, `/fix`, `#codebase` | `src/trajets.js` |
| 2 | Instructions du dépôt, fichier de prompt, mode Agent, Copilot CLI | `.github/`, `src/server.js`, `scripts/` |
| 3 | Prompts : du vague au précis, few-shot, données de test | `src/validation.js`, `data/` |
| 4 | Cas limites, failles de sécurité, modernisation de code legacy | `test/`, `src/server.js`, `src/legacy/` |

Les consignes détaillées (étapes, coups de pouce, pièges, bonus) sont dans le **guide des labs** remis pendant la formation.

## Structure

```
data/trajets.json          8 trajets de démonstration
src/trajets.js             les règles : recherche, réservation, prix
src/server.js              l’API HTTP (failles volontaires)
src/validation.js          à écrire au lab 3
src/legacy/notifications.js  code historique à rappels (callbacks)
test/                      node:test + node:assert/strict
```

## Licence

MIT. Données et personnes entièrement fictives.
