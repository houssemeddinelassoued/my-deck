# Annexe A · Raccourcis et commandes de Copilot dans VS Code

## Suggestions inline et NES

| Action | Windows / Linux | macOS |
|---|---|---|
| Accepter la suggestion | <kbd>Tab</kbd> | <kbd>Tab</kbd> |
| Refuser | <kbd>Échap</kbd> | <kbd>Échap</kbd> |
| Suggestion suivante / précédente | <kbd>Alt</kbd>+<kbd>]</kbd> / <kbd>Alt</kbd>+<kbd>[</kbd> | <kbd>⌥</kbd>+<kbd>]</kbd> / <kbd>⌥</kbd>+<kbd>[</kbd> |
| Accepter mot par mot | <kbd>Ctrl</kbd>+<kbd>→</kbd> | <kbd>⌘</kbd>+<kbd>→</kbd> |
| Toutes les suggestions dans un panneau | <kbd>Ctrl</kbd>+<kbd>Entrée</kbd> | <kbd>Ctrl</kbd>+<kbd>Entrée</kbd> |
| NES : aller à la modification suivante, puis l’appliquer | <kbd>Tab</kbd> | <kbd>Tab</kbd> |

## Le Chat

| Action | Windows / Linux | macOS |
|---|---|---|
| Chat dans l’éditeur (inline chat) | <kbd>Ctrl</kbd>+<kbd>I</kbd> | <kbd>⌘</kbd>+<kbd>I</kbd> |
| Vue Chat | <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>I</kbd> | <kbd>⌃</kbd>+<kbd>⌘</kbd>+<kbd>I</kbd> |
| Nouvelle conversation | <kbd>Ctrl</kbd>+<kbd>N</kbd> (dans la vue Chat) | <kbd>⌘</kbd>+<kbd>N</kbd> |

## Les modes

- **Ask** : questions, explications, code proposé dans la conversation. Aucun fichier modifié.
- **Plan** : étude du projet en lecture seule, plan d’action à relire et corriger.
- **Agent** : modifie les fichiers, lance commandes et tests, avec votre accord. (**Edit**, ou Copilot Edits, est déprécié dans VS Code : l’Agent le remplace.)

<!-- col -->

## Participants @

| Participant | Pour |
|---|---|
| `@workspace` | questions sur tout le projet (versions récentes : `#codebase`) |
| `@terminal` | commandes shell, erreurs de console et de build |
| `@vscode` | réglages et commandes de l’éditeur |
| `@github` | issues, pull requests, dépôts sur github.com |

## Commandes /

| Commande | Effet |
|---|---|
| `/explain` | explique le code sélectionné |
| `/fix` | propose un correctif |
| `/tests` | génère des tests unitaires |
| `/doc` | ajoute la documentation |
| `/new` | crée la structure d’un projet |
| `/clear` | repart d’une conversation vide |
| `/compact` | résume une longue conversation |
| `/nom` | lance le fichier de prompt `nom.prompt.md` |

## Variables #

| Variable | Contexte ajouté |
|---|---|
| `#selection` | le code sélectionné |
| `#file` | un fichier précis |
| `#codebase` | une recherche dans le projet |
| `#terminalLastCommand` | la dernière commande et sa sortie |
| `#fetch` | le contenu d’une page web |
