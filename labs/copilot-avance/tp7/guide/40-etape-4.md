# Étape 4 · Playwright MCP : l’agent teste l’écran

| 12 min | Troisième serveur, local | `.vscode/mcp.json` (serveur `playwright`), `design/captures/parcours.png` |

## Objectif

Brancher **Playwright MCP** et faire parcourir l’écran à l’agent, comme un utilisateur : il vérifie les critères de l’Issue, trouve au moins un défaut, vous le corrigez, il revérifie.

## Point de départ

Le serveur SalleLibre tourne sur `http://localhost:3000` (étape 3), l’Issue #n et ses critères.

## Étapes

1. Ajoutez le bloc **4** de l’annexe A : serveur `playwright` en `stdio`, `npx @playwright/mcp@latest --isolated`. **Start** : le premier lancement télécharge le paquet.
2. **Lister** : Configure Tools › `playwright` (outils utiles en annexe C). Décochez `stitch`.
3. **Lire** : prompt **P8**. L’agent ouvre la page et décrit l’**arbre d’accessibilité** (`browser_snapshot`). Regardez le navigateur travailler.
4. Prompt **P9** : parcours selon les critères de l’Issue #n, console et réseau compris. Il rend un tableau : critère, OK ou KO, preuve.
5. Choisissez **un** défaut KO. Faites-le corriger (prompt **P10**), puis faites **rejouer** le parcours par l’agent.
6. Capture finale dans `design/captures/parcours.png`. Commit `fix(ui) : … (#n)`.

## Indices

1. L’agent voit la page par **rôles et noms** : un champ sans `label` est un `textbox` sans nom, pour lui comme pour un lecteur d’écran.
2. Défauts fréquents : libellés en `placeholder` seulement, un `409` (créneau pris) qui n’affiche rien, une erreur de console.
3. L’agent clique au hasard ? Demandez un `browser_snapshot` avant chaque action, et des cibles par référence.
4. Chaque action renvoie aussi le **code Playwright** équivalent (`page.getByRole(…)`). Gardez-le : c’est la matière du bonus.

## Livrable

- Serveur `playwright` démarré, profil isolé
- Le tableau des critères de l’Issue : OK, KO, preuve
- Un défaut trouvé par l’agent, corrigé, revérifié dans le navigateur
- `design/captures/parcours.png`, `npm test` vert

## Pièges à observer

- Sans `--isolated`, le navigateur garde un profil sur disque entre deux sessions : cookies, jeton, état d’hier.
- L’agent « corrige » le défaut en modifiant le critère de l’Issue au lieu de l’écran : refusez.
- `browser_evaluate` ou `browser_run_code_unsafe` proposés pour contourner un clic : refusez, un utilisateur ne le peut pas.

## Bonus

Prompt **P11** : le parcours figé dans `tests/e2e/trouver-une-salle.spec.ts`. Demande `@playwright/test` (dépendance de développement) et `npx playwright install chromium`.

## Coincé ?

- `npx` bloqué par un proxy : `MCP: Show Output` le dit. Parcourez l’écran vous-même, critère par critère, et notez-le pour la restitution.
- Le navigateur ne trouve pas `localhost:3000` : le terminal du serveur s’est arrêté. Relancez le bloc T1.
