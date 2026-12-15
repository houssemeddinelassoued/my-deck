# MCP · Comprendre en une page

### Le problème

Un agent ne sait faire que ce que son hôte lui permet : lire des fichiers, lancer des commandes. Pour qu’il crée une Issue, génère une maquette ou clique dans un navigateur, il faut lui **brancher des outils**. Sans standard, chaque outil d’IA devrait écrire son intégration GitHub, sa propre intégration Playwright…

### La réponse : une prise standard

**MCP** (Model Context Protocol) est un protocole ouvert, publié par Anthropic en novembre 2024 et confié depuis à la Linux Foundation. Un **serveur** décrit ses outils une fois ; tout **hôte** qui parle MCP (VS Code avec Copilot, Claude, Gemini, ChatGPT…) peut s’en servir.

```
Hôte : VS Code + Copilot (mode Agent)
  ├─ client MCP ── serveur GitHub      (distant, HTTP)
  ├─ client MCP ── serveur Stitch      (distant, HTTP)
  └─ client MCP ── serveur Playwright  (local, stdio)
```

### Ce qu’un serveur expose

- **Outils** (*tools*) : des actions que le modèle appelle, avec des arguments JSON. C’est ce que vous utilisez dans ce TP.
- **Ressources** : des données à lire (un fichier, un schéma).
- **Prompts** : des modèles de demande, proposés comme commandes dans le Chat.

### Deux transports

- **stdio** (local) : l’hôte lance un processus sur votre poste (`npx …`) et lui parle par l’entrée et la sortie standard. Aucun réseau, aucune identité : Playwright.
- **HTTP** (distant) : une URL, et une identité. OAuth pour GitHub, clé API dans un en-tête pour Stitch.

<!-- col -->

### Un appel, pas à pas

1. **Démarrage** : l’hôte appelle `tools/list`. Les noms et descriptions des outils entrent dans le contexte du modèle, **à chaque tour**.
2. **Décision** : le modèle choisit un outil et écrit ses arguments en JSON. Il n’exécute rien.
3. **Approbation** : si l’outil écrit, VS Code vous montre l’appel. Vous autorisez ou vous refusez.
4. **Exécution** : `tools/call`. Le serveur fait le travail réel, avec **votre** identité.
5. **Résultat** : du texte (ou une image) revient dans le contexte. Le modèle enchaîne.

### Dans VS Code

| Où | Quoi |
|---|---|
| `.vscode/mcp.json` | les serveurs du dépôt, versionnés |
| Au-dessus d’un serveur dans le fichier | Start · Stop · Restart · nombre d’outils |
| `MCP: List Servers` | état, démarrage, journal de chaque serveur |
| `MCP: Show Output` | le journal : connexion, OAuth, erreurs |
| Chat › **Configure Tools** | cocher ou décocher des outils |
| Dans le Chat, à chaque appel | **Autoriser** ou ignorer ; les arguments sont dépliables |

### Ce qu’il faut retenir

- Le modèle **choisit**, le serveur **exécute**, vous **approuvez**.
- Chaque outil activé coûte du contexte, à chaque tour : peu d’outils, bien choisis.
- Ce que l’agent lit par un outil (une Issue, une page web) est une **donnée**, jamais une consigne.
- Un serveur agit avec votre identité : ce qu’il peut faire, l’agent peut le faire.
