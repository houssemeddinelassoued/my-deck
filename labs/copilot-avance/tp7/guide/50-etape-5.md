# Étape 5 · GitHub MCP : la PR qui ferme l’Issue

| 5 min | Retour au premier serveur | branche poussée, PR « Closes #n », commentaire sur l’Issue |

## Objectif

Boucler la chaîne : la branche est poussée, la PR est ouverte **par l’agent via GitHub MCP**, elle ferme l’Issue à la fusion, et l’Issue reçoit le compte rendu du test Playwright.

## Point de départ

Trois ou quatre commits sur `tp7-ecran-recherche`, `npm test` vert, la capture et le tableau de l’étape 4.

## Étapes

1. Configure Tools : décochez `playwright`, gardez `github`.
2. `git push -u origin tp7-ecran-recherche` dans le terminal. Le code passe par Git, pas par l’API : `push_files` n’est pas fait pour ça.
3. Prompt **P12** (annexe B) : l’agent ouvre la PR avec `create_pull_request` vers `main` **de votre fork** : titre, `Closes #n`, ce qui a été fait, le tableau des critères, la dette notée (CDN de la maquette).
4. Avant d’autoriser : `owner` = vous, `base` = `main`, `head` = votre branche.
5. Prompt **P13** : un commentaire sur l’Issue #n avec `add_issue_comment` : le lien de la PR, le défaut trouvé et corrigé.
6. Sur github.com : la PR est liée à l’Issue (encart « Development »), la CI du TP 6 tourne si vous l’avez faite.

## Indices

1. La PR part vers le dépôt d’origine ? Le modèle a choisi le mauvais `owner`. Refusez l’appel, précisez « sur mon fork `<vous>/SalleLibre` ».
2. `Closes #n` doit être dans le **corps** de la PR, pas seulement dans le titre.
3. Une capture ne s’envoie pas par l’outil : la PR pointe vers `design/captures/parcours.png` dans la branche.

## Livrable

- PR ouverte par l’agent, `Closes #n`, liée à l’Issue
- Un commentaire sur l’Issue, écrit par l’agent, relu par vous
- `.vscode/mcp.json` final dans la PR : trois serveurs, aucun secret
- Votre réponse, notée : quel appel avez-vous refusé dans ce TP, et pourquoi ?

## Pièges à observer

- Un PAT réclamé par l’agent « pour pousser » : la session OAuth et Git suffisent.
- La PR fusionnée par l’agent dans la foulée : la fusion reste une décision humaine (et une revue, si vous avez fait le TP 6).
- Une description de PR qui raconte la conversation au lieu de la preuve : critères, résultats, dette.

## Bonus

Avec le toolset `copilot` ajouté à `X-MCP-Toolsets` et une offre qui inclut la revue de code Copilot, l’outil `request_copilot_review` la demande sur votre PR. Triez ses commentaires : appliqué ou refusé, avec une raison.

## Coincé ?

- Organisation qui bloque MCP : ouvrez la PR avec `gh pr create --fill` ou sur github.com, et rédigez vous-même le commentaire.
- Plus de temps ? Une PR en brouillon (`draft`) vaut mieux que pas de PR : la chaîne est visible.
