# Étape 2 · Google Stitch : la maquette, depuis l’Issue

| 10 min | Deuxième serveur, distant, clé API | `.vscode/mcp.json` (serveur `stitch`), `design/stitch/` |

## Objectif

Brancher **Stitch**, l’outil de maquettes de Google, et faire générer l’écran **à partir de l’Issue** lue par GitHub MCP : deux serveurs enchaînés par l’agent dans une même demande.

## Point de départ

Étape 1 terminée : serveur `github` en écriture, Issue #n créée. Un compte Google.

## Étapes

1. Sur `stitch.withgoogle.com` : avatar › **Stitch settings** › **API key** › **Create key**. Copiez la clé, ne la collez nulle part ailleurs.
2. Ajoutez le bloc **2** de l’annexe A : un `input` `stitch-key` masqué, et le serveur `stitch` qui l’envoie dans l’en-tête `X-Goog-Api-Key`.
3. **Start**. VS Code demande la clé : collez-la. Elle est stockée par VS Code, pas dans le fichier.
4. **Lister** : Configure Tools › `stitch`. Repérez l’outil qui crée un projet, celui qui génère un écran depuis un texte, celui qui lit un écran.
5. **Lire** : prompt **P3** (lister vos projets Stitch, vide au début).
6. **Écrire** : prompt **P4**. L’agent lit l’Issue #n avec GitHub, crée le projet « SalleLibre », génère un écran **desktop**. Comptez une à deux minutes.
7. Prompt **P5** : récupérer l’écran, télécharger son HTML et sa capture dans `design/stitch/` (commandes `curl` à approuver).
8. Ouvrez `trouver-une-salle.png`. Une correction ? Une seule, avec l’outil d’édition d’écran : « libellés visibles au-dessus de chaque champ ».

## Indices

1. Les noms d’outils, au 15 décembre 2026 : `list_projects`, `create_project`, `generate_screen_from_text`, `get_screen`, `edit_screens`. La liste de votre VS Code fait foi.
2. La génération prend du temps : ne relancez pas l’appel, attendez sa réponse. Stitch peut aussi **poser une question** au lieu de générer : répondez-y dans le Chat.
3. L’écran lu par l’outil renvoie des **liens de téléchargement** (HTML, capture), pas le fichier : l’agent doit les télécharger.
4. Donnez à Stitch des contraintes de l’Issue, pas un style : champs (date, heure, durée, capacité), liste des salles libres, bouton Réserver, message d’erreur, « Mes réservations ».

## Livrable

- Serveur `stitch` démarré, clé jamais écrite dans le dépôt (`git diff` le prouve)
- Un projet Stitch « SalleLibre » avec un écran desktop
- `design/stitch/trouver-une-salle.html` et `.png` commités
- Un commit `design : maquette Stitch de l’écran (#n)`

## Pièges à observer

- La clé collée dans le Chat ou dans `mcp.json` : elle part dans l’historique, ou dans Git. Révoquez-la dans Stitch, créez-en une autre.
- Un prompt de style (« moderne, épuré ») au lieu des critères : la maquette sera jolie et fausse.
- Quatre variantes demandées « pour voir » : chaque génération consomme votre quota mensuel.

## Bonus

Demandez une variante **mobile** du même écran, et rangez-la à côté.

## Coincé ?

- Pas de compte Google, quota atteint ou région non ouverte : demandez à Copilot, **sans Stitch**, une maquette HTML statique à partir de l’Issue (prompt **P4-bis**). Rangez-la dans `design/stitch/` et notez la différence pour la restitution.
- `401` ou `403` : la clé est mal copiée ou révoquée. Annexe D, « Changer la clé Stitch ».
