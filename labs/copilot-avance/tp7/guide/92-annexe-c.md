# Annexe C · Les outils utiles de chaque serveur

### GitHub MCP (toolsets du TP)

| Outil | Rôle | Écrit ? |
|---|---|---|
| `get_me` | qui suis-je (toolset `context`) | non |
| `list_issues` · `issue_read` | lister, lire une Issue et ses commentaires | non |
| `issue_write` | créer (`method: create`) ou modifier une Issue | **oui** |
| `add_issue_comment` | commenter une Issue ou une PR | **oui** |
| `get_file_contents` · `search_code` | lire un fichier, chercher dans le code | non |
| `list_commits` · `create_branch` | historique, branche distante | `create_branch` : **oui** |
| `create_pull_request` | ouvrir une PR (`base`, `head`, `title`, `body`) | **oui** |
| `pull_request_read` | lire une PR, son diff, ses statuts | non |
| `request_copilot_review` | demander la revue Copilot (toolset `copilot`) | **oui** |

Toolsets par défaut : `context`, `repos`, `issues`, `pull_requests`, `users`. D’autres existent (`actions`, `code_security`, `dependabot`…) : ajoutez-les seulement quand une tâche les demande.

### Google Stitch

| Outil | Rôle |
|---|---|
| `list_projects` · `get_project` | vos projets |
| `create_project` | un nouveau projet |
| `generate_screen_from_text` | un écran depuis un texte (`deviceType` desktop ou mobile) |
| `list_screens` · `get_screen` | les écrans ; liens HTML et capture |
| `edit_screens` | modifier un écran par une consigne |
| `generate_variants` | variantes d’un écran |

<!-- col -->

### Playwright MCP 0.0.87 (outils de base)

| Outil | Rôle |
|---|---|
| `browser_navigate` | ouvrir une URL |
| `browser_snapshot` | l’arbre d’accessibilité, avec des références d’éléments |
| `browser_click` · `browser_type` | cliquer, saisir (par référence) |
| `browser_fill_form` | remplir plusieurs champs d’un coup |
| `browser_select_option` | choisir dans une liste |
| `browser_wait_for` | attendre un texte ou un délai |
| `browser_take_screenshot` | capture de la page ou d’un élément |
| `browser_console_messages` | erreurs et messages de la console |
| `browser_network_requests` | requêtes, statuts (un `409`, un `401`) |
| `browser_navigate_back` · `browser_tabs` | historique, onglets |
| `browser_handle_dialog` | répondre à une boîte de dialogue |
| `browser_evaluate` · `browser_run_code_unsafe` | exécuter du JS : à refuser dans ce TP |

Capacités en option (`--caps`) : `testing` (assertions `browser_verify_*`, `browser_generate_locator`), `vision` (clics par coordonnées), `pdf`, `devtools`, `network`, `storage`.

### Pourquoi l’arbre d’accessibilité ?

Playwright MCP ne donne pas une image au modèle, mais une liste structurée :

```
- textbox "Date" [ref=e12]
- textbox [ref=e13]          ← aucun nom : un placeholder seul
- button "Rechercher" [ref=e15]
- alert: "Créneau déjà réservé"
```

Moins de tokens qu’une capture, des cibles sans ambiguïté, et le même regard qu’un lecteur d’écran.
