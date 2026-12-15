# Annexe C · gh, revue humaine et restitution

### Les commandes gh du TP

| Besoin | Commande |
|---|---|
| Viser votre fork | `gh repo set-default <vous>/SalleLibre` |
| Créer un label | `gh label create ai-assisted --color 7442E0` |
| Créer l’Issue | `gh issue create --title "…" --body-file issue.md --label feature` |
| Lire l’Issue | `gh issue view <n>` |
| Ouvrir la PR | `gh pr create --base main --title "…" --body-file pr.md --label ai-assisted` |
| Suivre la CI | `gh pr checks --watch` |
| Lire un échec | `gh run view --log-failed` |
| Relire le diff | `gh pr diff <m>` · `git diff main --stat` |
| Récupérer une PR | `gh pr checkout <m>` |
| Commenter | `gh pr comment <m> --body-file revue.md` |
| Issue de suivi | `gh issue create --title "Suivi #n : …"` |

### Dans le Chat

- **Rôle** : Livreur (liste des rôles). **Session** : Copilot. Permissions : manuelles.
- Chaque sous-agent apparaît **replié**, avec son nom : dépliez-le pour voir ce qu’il a lu et rendu.
- **Références** sous chaque réponse : vos instructions, vos skills. Une skill absente n’a pas été chargée.

<!-- col -->

### Checklist de la revue humaine finale

- ☐ La PR ferme l’Issue (`Closes #n`) et chaque critère a son test
- ☐ Diff des tests relu **en premier** : aucun test supprimé, sauté, affaibli
- ☐ Architecture respectée : `http → services → repositories → domain`
- ☐ Entrées validées par zod, erreurs `AppError`, pas de `any`
- ☐ Rapport de l’Auditeur traité ; aucun secret ; droits (`403`) testés
- ☐ `openapi.yaml` et `README.md` à jour
- ☐ Chaque commentaire de revue Copilot : appliqué ou refusé avec raison
- ☐ Moins de 400 lignes, ou une raison écrite
- ☐ Je sais expliquer chaque ligne. Sinon : une question, pas une fusion

### Restitution : 2 ou 3 volontaires, 3 minutes

1. **La frise** (1 min) : Issue, commits par lot, statuts, revue Copilot, votre revue, fusion, déploiement.
2. **Le pattern** (1 min) : lequel, pourquoi, combien de sous-agents appelés.
3. **Le refus** (1 min) : une proposition d’agent ou de Copilot que vous avez refusée, et pourquoi.

### Grille d’écoute

| Critère | Points |
|---|---|
| Issue et critères testables | 1 |
| CI et branche protégée | 2 |
| Pattern annoncé = pattern joué | 2 |
| Trois skills, visibles dans les Références | 1 |
| PR prouvée, revue triée | 2 |
| Revue humaine, fusion, recette | 1 |
| Un refus argumenté | 1 |
