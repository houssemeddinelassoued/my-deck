# Copilot dans l’IDE

| Lab 1 | Module 3 · Les fonctionnalités de Copilot | 25 min | Matin · vers 11 h 40 | Prise en main guidée | Tous profils | `src/trajets.js` · `test/` |

## Objectif

Écrire, modifier, expliquer et corriger du code de Covoit avec les **suggestions inline**, les **suggestions de modification (NES)** et **Copilot Chat**.

## Point de départ

Le dossier `covoit-copilot` ouvert dans VS Code. `npm test` affiche 1 échec et 2 tests ignorés : c’est normal.

## Étapes

1. Ouvrez `src/trajets.js`. Placez le curseur à la fin du dernier commentaire (« Durée du trajet en minutes… ») et appuyez sur <kbd>Entrée</kbd>. Lisez la suggestion grisée : <kbd>Alt</kbd>+<kbd>]</kbd> en affiche une autre, <kbd>Tab</kbd> l’accepte. Elle doit commencer par `export function dureeEnMinutes(depart, arrivee)`.
2. Relancez `npm test` : les tests de `dureeEnMinutes` ne sont plus ignorés.
3. Dans `reserverPlace`, renommez à la main le paramètre `nb` en `nombre` dans la signature. Suivez les **suggestions NES** qui proposent les autres modifications : <kbd>Tab</kbd> pour aller à la suivante, <kbd>Tab</kbd> pour l’appliquer.
4. Sélectionnez la fonction `rechercherTrajets`, <kbd>Ctrl</kbd>+<kbd>I</kbd>, puis `/explain`. Lisez l’explication du filtre sur les accents.
5. `npm test` : le test « prixParPassager renvoie le prix total… » échoue. Dans le Chat : `/fix` avec `#terminalLastCommand` (ou collez la sortie du test). **Relisez** le correctif, appliquez-le, relancez `npm test`.
6. Mode **Ask** : « Où est calculé le prix d’un trajet ? » avec `#codebase`. Vérifiez la réponse dans le code.

## Coup de pouce (dans l’ordre)

1. Aucune suggestion grisée ? Regardez l’icône Copilot de la barre d’état : connecté, pas en pause ?
2. La suggestion est vague ? Précisez le commentaire : « renvoie un nombre entier de minutes ».
3. `/fix` veut modifier le **test** ? Refusez : c’est le code qui est faux. Demandez « corrige prixParPassager, pas le test ».

## Livrable

- `dureeEnMinutes` est exportée et relue
- `prixParPassager` gère « aucune place occupée »
- `npm test` : aucun échec

## Astuces

- <kbd>Ctrl</kbd>+<kbd>→</kbd> accepte la suggestion **mot par mot** : pratique quand seul le début est bon.
- Gardez ouverts les fichiers utiles (`src/trajets.js`, le test) : ce sont les « onglets voisins » qui nourrissent l’inline.

## Pièges à éviter

- Accepter sans lire : la première suggestion de `dureeEnMinutes` oublie souvent les trajets qui passent minuit.
- Utiliser <kbd>F2</kbd> pour renommer : ça marche, mais vous ne verrez pas NES à l’œuvre.

## Bonus

- Faites passer le test « trajet qui passe minuit » (T7 : 23 h 20 → 0 h 25).
- `/doc` sur `rechercherTrajets` : relisez la JSDoc générée.

## Coincé ?

`npm test` ne trouve aucun test ? Vous n’êtes pas dans le bon dossier : `cd covoit-copilot`, puis relancez.

# Personnaliser, déléguer à l’agent, passer au terminal

| Lab 2 | Module 3 · Les fonctionnalités de Copilot | 25 min | Matin · vers 12 h 35 | Configuration + agent | Tous profils | `.github/` · `src/server.js` · `scripts/` |

## Objectif

Donner des consignes au dépôt, réutiliser une demande avec un **fichier de prompt**, laisser le **mode Agent** ajouter une route, puis piloter **Copilot CLI** depuis le terminal.

## Point de départ

Le dépôt Covoit, tests verts (ou presque : le lab 2 ne dépend pas du lab 1). Les textes à copier sont dans l’**annexe C**.

## Étapes

1. Créez `.github/copilot-instructions.md` avec les **5 règles** de l’annexe C.
2. Créez `.github/prompts/nouvelle-route.prompt.md` avec le modèle de l’annexe C.
3. Chat en mode **Agent** : tapez `/nouvelle-route`, puis `GET /trajets/:id/places` (la route renvoie `id`, `placesLibres`, `placesTotal`). Observez : les fichiers lus, le plan, les modifications.
4. L’agent demande à lancer `npm test` : **lisez la commande**, puis approuvez. Relisez le diff de `src/server.js` et du test : gardez, ou annulez ce qui ne vous plaît pas.
5. Terminal : `npm install -g @github/copilot`, puis `copilot` dans le dossier Covoit. Faites confiance au dossier, `/login` si demandé.
6. Demandez : « Écris scripts/export-csv.js qui exporte data/trajets.json en CSV dans export/trajets.csv, puis lance-le. » Approuvez chaque outil après l’avoir lu.
7. Quittez la session, puis essayez le mode programmatique : `copilot -p "Résume les scripts npm de ce projet en 3 lignes"`.

## Coup de pouce (dans l’ordre)

1. `/nouvelle-route` n’apparaît pas ? Le fichier doit être dans `.github/prompts/` et finir par `.prompt.md`. Rechargez la fenêtre.
2. L’agent ne respecte pas vos règles ? Vérifiez que le fichier d’instructions est bien à `.github/copilot-instructions.md`.
3. `copilot` introuvable après l’installation ? Fermez et rouvrez le terminal.

## Livrable

- Deux fichiers dans `.github/`
- La route `GET /trajets/:id/places` et son test, verts
- `scripts/export-csv.js` créé avec Copilot CLI

## Astuces

- Avant l’agent, essayez le mode **Plan** avec la même demande : relisez le plan, corrigez-le, puis exécutez.
- Dans Copilot CLI, `/model` montre les modèles disponibles pour votre offre, `/help` toutes les commandes.

## Pièges à éviter

- Approuver une commande sans la lire, surtout « Oui pour toute la session ».
- PowerShell refuse `copilot.ps1` (« l’exécution de scripts est désactivée ») : lancez `copilot.cmd`, ou `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.
- Copilot Free : le quota du mode Agent est limité. S’il est atteint, suivez l’étape 3 sur l’écran d’un volontaire et passez au CLI.

## Bonus

- Créez un agent personnalisé `.github/agents/relecteur.agent.md` : un rôle de relecteur de sécurité, en lecture seule.
- Dans Copilot CLI, demandez « Quels tests manquent pour src/server.js ? ».

## Coincé ?

Le proxy d’entreprise bloque npm ? `npm config set proxy http://…` (adresse du proxy de votre entreprise), ou faites l’étape 5 plus tard, chez vous.

# Prompts : du vague au précis

| Lab 3 | Module 4 · Prompt engineering et contexte | 20 min | Après-midi · vers 14 h 20 | Prompt à améliorer | Tous profils | `src/validation.js` · `data/trajets-demo.json` |

## Objectif

Mesurer la différence entre un prompt vague et un prompt **structuré**, puis générer des **données de test** avec le **few-shot**.

## Point de départ

`src/validation.js` ne contient qu’un commentaire. Le modèle de prompt en 5 ingrédients et les 3 trajets d’exemple sont dans l’**annexe C**.

## Étapes

1. Chat, mode **Ask** : « valide une plaque ». Notez ce qui manque dans la réponse : format, lettres interdites, type de retour, tests ?
2. Recommencez avec le **prompt en 5 ingrédients** de l’annexe C (contexte, objectif, contraintes, exemples, format). Comparez les deux réponses.
3. Placez `validerPlaque` dans `src/validation.js`, puis faites de même pour `validerEmail` avec votre propre prompt structuré.
4. Demandez les tests dans `test/validation.test.js`, avec des cas **invalides**. `npm test`.
5. **Few-shot** : collez les 3 trajets d’exemple (dont un complet et un gratuit) et demandez-en 10 au même format dans `data/trajets-demo.json`.
6. Vérifiez le JSON : champs, dates ISO, `placesLibres ≤ placesTotal`, cas limites présents. Corrigez par un prompt court.

## Coup de pouce (dans l’ordre)

1. Les plaques françaises : deux lettres, trois chiffres, deux lettres, séparés par des tirets. Les lettres I, O et U sont interdites.
2. Demandez « explique ta regex morceau par morceau » : vous verrez vite ce qu’elle laisse passer.
3. Les 10 trajets se ressemblent tous ? Ajoutez dans le prompt : « varie les villes, inclus 2 trajets complets et 1 gratuit ».

## Livrable

- Les deux versions du prompt « plaque » comparées
- `validerPlaque` et `validerEmail` testées, cas invalides compris
- 10 trajets au bon format, cas limites inclus

## Astuces

- Le format de sortie compte : « une fonction exportée et 4 tests, sans explication » évite les longs discours.
- Pour la regex : `/explain` sur votre sélection, puis testez vous-même 3 plaques invalides.

## Pièges à éviter

- Une regex d’e-mail « parfaite » de 300 caractères : visez simple et testé.
- Accepter des dates au mauvais format dans les données générées.

## Bonus

- Demandez à Copilot une regex qui accepte aussi l’ancien format « 123 AB 45 », puis testez-la.
- Faites générer 5 adresses e-mail limites (accents, `+`, sous-domaines) et décidez lesquelles accepter.

## Coincé ?

Le Chat ne répond plus (quota Free) ? Écrivez le commentaire de la fonction dans `src/validation.js` et laissez l’inline la proposer.

# Tests, failles et code legacy

| Lab 4 | Module 5 · Productivité, tests et sécurité | 30 min | Après-midi · vers 15 h 00 | Revue et correction | Tous profils | `test/` · `src/server.js` · `src/legacy/` |

## Objectif

Couvrir `reserverPlace` par des tests de **cas limites**, corriger les **failles** de `src/server.js`, puis **moderniser** le module legacy.

## Point de départ

Tests verts après les labs 1 à 3. `src/server.js` contient des failles **volontaires** : ne le réutilisez jamais tel quel.

## Étapes

1. Sélectionnez `reserverPlace`, `/tests`. Puis : « Liste les cas limites de reserverPlace, et écris une assertion pour chacun » dans `test/reserver.test.js`.
2. `npm test`. Un cas échoue ? Corrigez **la fonction**, pas le test (sauf si le test est faux : relisez-le).
3. Ouvrez `src/server.js` : « Fais une revue de sécurité de ce fichier, classe les problèmes par gravité. » Comparez avec votre propre lecture.
4. Corrigez les failles **une par une** avec Copilot : le secret, `/recherche`, `/export`, `requeteParVille`. Relancez `npm test` après chacune.
5. Vérifiez à la main : `npm start`, puis ouvrez `http://localhost:3000/recherche?q=<b>test</b>`. Le texte doit s’afficher tel quel, pas en gras.
6. `src/legacy/notifications.js` : modernisez en `async/await`. Le test existant utilise un rappel : décidez de garder un adaptateur ou de mettre le test à jour, **en connaissance de cause**.

## Coup de pouce (dans l’ordre)

1. Les cas limites oubliés : 0 place, nombre négatif ou décimal, trajet déjà parti, même passager deux fois, passager vide.
2. Le secret : `process.env.CLE_CARTES`. La traversée de chemin : liste blanche, ou `path.basename` puis vérification du dossier final.
3. La lenteur de `GET /reservations` : un `find` dans une boucle. Une `Map` des trajets par identifiant règle le problème.

## Livrable

- Au moins 5 cas limites testés, tous verts
- 3 failles corrigées, correctifs relus
- Le module legacy en `async/await`, tests verts

## Astuces

- Demandez un correctif **minimal** : « corrige uniquement la faille XSS, sans autre changement ».
- Après chaque correctif, demandez « quel test prouve que la faille est corrigée ? ».

## Pièges à éviter

- Échapper les données **à l’entrée** au lieu de la **sortie** HTML.
- Oublier les chemins encodés : `..%2F` est aussi une traversée.
- Laisser l’ancien secret dans l’historique Git : en vrai, on le **révoque**.

## Bonus

- Un test d’intégration pour `POST /reservations` qui réussit (statut 201).
- Dans VS Code, sélectionnez `src/server.js` et demandez une **revue de code** Copilot (« Review selection »).

## Coincé ?

Le port 3000 est occupé ? `PORT=3001 npm start` (PowerShell : `$env:PORT=3001; npm start`).
