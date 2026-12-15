# Étape 3 · L’écran : de la maquette au code

| 8 min | Copilot seul, sans nouveau serveur | `public/index.html`, `public/app.js`, `src/app.ts`, `src/server.ts` |

## Objectif

Transformer la maquette Stitch en un **vrai écran**, servi par Express et branché sur l’API de SalleLibre. Aucun nouveau serveur MCP : décochez ceux de Stitch dans Configure Tools.

## Point de départ

`design/stitch/trouver-une-salle.html` commité, l’Issue #n et `openapi.yaml` pour les routes.

## Étapes

1. Configure Tools : **décochez** les outils `stitch`. Gardez `github` (l’agent relira l’Issue).
2. Prompt **P6** (annexe B) : l’agent crée `public/index.html` et `public/app.js` à partir de la maquette, sans framework ni dépendance, et sert `public/` avec `express.static` dans `createApp`.
3. Prompt **P7** : en mode démonstration (`DEMO=1`), `src/server.ts` crée trois salles au démarrage, avec l’administrateur amorcé par `ADMIN_NAME` et `ADMIN_PASSWORD`.
4. Lancez le serveur dans un terminal dédié (commande en annexe B, bloc **T1**). Ouvrez `http://localhost:3000` : l’écran s’affiche.
5. `npm test` et `npm run typecheck` : tout est vert. Commit `feat(ui) : écran Trouver une salle libre (#n)`.

## Indices

1. `express.static` se place **avant** le gestionnaire 404 de `createApp`, sinon tout renvoie « Route introuvable ».
2. La recherche appelle `GET /api/rooms/available?start=…&end=…&minCapacity=…` avec des dates ISO 8601 **avec fuseau** : `new Date(…).toISOString()` fait l’affaire.
3. Le jeton de `POST /api/auth/login` part dans l’en-tête `Authorization: Bearer …` de chaque appel ; gardez-le en mémoire, pas dans `localStorage`.
4. La maquette Stitch charge souvent Tailwind et des polices depuis un CDN : acceptable pour le TP, à noter dans la PR comme dette.

## Livrable

- L’écran sur `http://localhost:3000` : connexion, recherche, liste des salles libres, réservation
- `npm test` et `npm run typecheck` verts, aucun test modifié
- Aucun secret dans le code : `JWT_SECRET` et le mot de passe admin restent dans le terminal
- Un commit lié à l’Issue

## Pièges à observer

- Un mot de passe de démonstration écrit en dur dans `server.ts` : refusez, il vient de l’environnement.
- L’agent ajoute React, Vite ou un bundler « pour faire propre » : hors sujet, un HTML et un JS suffisent.
- Le HTML de Stitch copié tel quel, sans `id`, sans `label` : vous verrez à l’étape 4 ce que l’agent en pense.

## Coincé ?

- Plus que 3 minutes ? Réduisez à la recherche seule (sans réservation) : l’étape 4 a encore de quoi tester.
- Le serveur refuse de démarrer : `JWT_SECRET est requis (16 caractères minimum)`. Relisez le bloc T1.
