# Étape 1 · GitHub MCP : l’Issue de l’écran

| 10 min | Premier serveur, distant | `.vscode/mcp.json` (serveur `github`), Issue #n sur votre fork |

## Objectif

Brancher le serveur **GitHub MCP** distant, le prouver en **lecture seule**, puis lui faire créer l’Issue qui décrit le premier écran de SalleLibre, avec des critères d’acceptation testables.

## Point de départ

Votre fork à jour, la branche `tp7-ecran-recherche`, VS Code ouvert sur le dépôt, le Chat en mode **Agent**.

## Étapes

1. Créez `.vscode/mcp.json` avec le bloc **1a** de l’annexe A : serveur `github` en `http`, en-tête `X-MCP-Readonly: true`.
2. Cliquez **Start** au-dessus du serveur. VS Code demande de vous authentifier auprès de GitHub : acceptez, avec le compte qui possède le fork.
3. **Lister** : Chat › Configure Tools › section `github`. Notez le nombre d’outils. Cherchez `issue_write` : il n’existe pas, c’est voulu.
4. **Lire** : prompt **P1** (annexe B). Dépliez chaque appel d’outil : quels arguments, quel dépôt ?
5. Passez au bloc **1b** : supprimez la ligne `X-MCP-Readonly`, gardez `X-MCP-Toolsets`. **Restart**. Recomptez les outils.
6. **Écrire** : prompt **P2**. Avant d’autoriser `issue_write`, lisez `owner`, `repo`, `title` et le corps proposé. Corrigez au besoin dans le Chat, puis autorisez.
7. Ouvrez l’Issue sur github.com : bon dépôt, critères lisibles. Notez son numéro.

## Indices

1. Rien ne démarre : `MCP: Show Output`, choisissez `github`. Un « 401 » ou une boucle d’authentification : `Accounts` (en bas à gauche) › GitHub › déconnectez, puis Restart.
2. Si l’agent répond sans appeler d’outil, nommez-le : « utilise l’outil GitHub `list_issues` ». Vérifiez aussi qu’il est coché dans Configure Tools.
3. L’Issue part sur le dépôt d’origine ? Le modèle a deviné `owner`. Donnez-le dans le prompt : votre identifiant GitHub, pas `houssemeddinelassoued`.
4. Un bon critère se teste dans un navigateur : « après une recherche sans résultat, le message “Aucune salle libre” s’affiche ». Pas « l’écran est ergonomique ».

## Livrable

- `.vscode/mcp.json` avec le serveur `github`, sans jeton
- Trois appels en lecture observés, arguments lus
- Issue #n « Écran Trouver une salle libre » : 4 critères testables au moins, dont un sur l’accessibilité
- Le numéro #n noté pour les étapes 2 et 5

## Pièges à observer

- Un PAT collé en clair dans `mcp.json` « parce que c’est plus rapide » : refusez, OAuth suffit.
- `X-MCP-Toolsets` absent : les toolsets par défaut s’appliquent. Ici, quatre suffisent : `context,repos,issues,pull_requests`.
- « Toujours autoriser » cliqué par réflexe sur `issue_write` : l’agent pourra ensuite créer des Issues sans vous demander.
- L’agent invente des routes : l’Issue doit citer celles d’`openapi.yaml` (`/api/auth/login`, `/api/rooms/available`, `/api/bookings`).

## Bonus

Déclarez un second serveur `github-lecture` (URL `https://api.githubcopilot.com/mcp/readonly`) pour les questions courantes, et ne démarrez `github` que pour écrire.

## Coincé ?

- Organisation qui bloque MCP : créez l’Issue à la main sur github.com, et passez à l’étape 2. Vous ferez la lecture et la PR par l’interface web.
- Plus que 2 minutes ? Acceptez trois critères : un d’affichage, un d’erreur, un d’accessibilité.
