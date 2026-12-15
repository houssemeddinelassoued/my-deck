# Mode d’emploi

## Le TP en une page

SalleLibre est une API **sans écran**. Vous allez lui donner son premier écran, « Trouver une salle libre », en branchant à Copilot trois serveurs **MCP**, **un par un** : GitHub pour l’Issue et la PR, Google Stitch pour la maquette, Playwright pour tester l’écran dans un vrai navigateur. Cinq étapes, 45 minutes, puis la restitution. Chaque étape donne des **indices ordonnés** (lisez-les dans l’ordre, seulement si besoin) et ses critères de fin. Pas de corrigé : c’est votre intégration.

| Étape | Serveur | Min | Livrable | Point d’étape |
|---|---|---|---|---|
| 1 · L’Issue | GitHub | 10 | Issue #n, critères testables | à 10 min : « Issue créée ? » |
| 2 · La maquette | Stitch | 10 | `design/` : HTML + capture | à 20 min : « maquette rangée ? » |
| 3 · L’écran | (Copilot seul) | 8 | `public/`, `npm test` vert | à 30 min : « l’écran s’affiche ? » |
| 4 · Le test | Playwright | 12 | parcours, un défaut corrigé | à 40 min : « un défaut trouvé ? » |
| 5 · La PR | GitHub | 5 | PR « Closes #n », compte rendu | |

## La méthode, à chaque serveur : quatre preuves

1. **Brancher** : le serveur démarre (« Running » dans `MCP: List Servers`).
2. **Lister** : ses outils apparaissent dans **Configure Tools** ; décochez ceux dont l’étape n’a pas besoin.
3. **Lire** : un premier appel sans risque répond (lister, lire, naviguer).
4. **Écrire** : un appel qui modifie quelque chose, **approuvé** après lecture des arguments, puis vérifié sur le site.

Une preuve manque ? Ne branchez pas le serveur suivant : ouvrez `MCP: Show Output` (annexe D).

## Règles du jeu

- **Individuel**. Mode **Agent** dans le Chat. Vous approuvez chaque appel d’outil qui écrit : jamais « Toujours autoriser » pour `issue_write`, `create_pull_request` ou `edit_screens`.
- **Aucun secret dans le dépôt** : ni clé Stitch, ni jeton GitHub, ni `JWT_SECRET`. La clé Stitch passe par un `input` masqué (annexe A).
- Aucun test supprimé, sauté ou affaibli : `npm test` reste vert à chaque commit.
- **En retard ?** Réduisez l’écran (recherche seule, sans réservation), jamais la chaîne : l’Issue doit être fermée par la PR.
- Bloqué plus de 5 minutes ? Dites-le au micro : partage d’écran de 2 minutes.

<!-- page: Avant de commencer -->

## Avant le TP (5 minutes, idéalement la veille)

- Votre fork de `github.com/houssemeddinelassoued/SalleLibre` cloné et à jour (avec ou sans le TP 6), `npm ci` puis `npm test` : tout est vert.
- Sur le fork : **Settings › General › Features › Issues** coché.
- **VS Code à jour** (serveurs distants et OAuth), extension GitHub Copilot Chat connectée. Node 22 et `npx` disponibles.
- Compte professionnel (Copilot Business ou Enterprise) : la stratégie **« MCP servers in Copilot »** doit être activée par votre organisation. Sinon, voir annexe D.
- Un **compte Google** pour Stitch (`stitch.withgoogle.com`), connecté une fois dans le navigateur. Pas de compte ? L’étape 2 a une alternative.
- Une branche de travail : `git switch -c tp7-ecran-recherche`.

## Les fichiers en fin de TP

```
.vscode/mcp.json              étapes 1, 2, 4 · trois serveurs, aucun secret
design/stitch/
├── trouver-une-salle.html    étape 2 · le HTML de Stitch, tel quel
└── trouver-une-salle.png     étape 2 · la capture de Stitch
public/
├── index.html                étape 3 · l’écran, adapté de la maquette
└── app.js                    étape 3 · appels à /api (login, recherche, réservation)
src/app.ts                    étape 3 · express.static('public')
src/server.ts                 étape 3 · DEMO=1 : trois salles de démonstration
design/captures/parcours.png  étape 4 · la capture prise par Playwright
tests/e2e/                    bonus de l’étape 4
```
