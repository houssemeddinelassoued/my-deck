# Annexe A · Les fichiers qui pilotent Copilot

## Qui est chargé, et quand ?

| Fichier | Où | Chargé | Lab |
|---|---|---|---|
| Contexte produit | `PRODUCT.md` (racine) | quand vous le joignez (`#PRODUCT.md`) | 1.1 |
| Instructions globales | `.github/copilot-instructions.md` | **à chaque requête** | 3.3 |
| Instructions ciblées | `.github/instructions/*.instructions.md` | si `applyTo` correspond aux fichiers touchés | 3.4 |
| Skill | `.github/skills/<nom>/SKILL.md` | **à la demande** (selon la description) | 4.2, 4.3 |
| Agent | `.github/agents/*.agent.md` | quand vous le choisissez, ou en sous-agent | 2.1, 6.x |
| Hook | `.github/hooks/*.json` | à un événement précis, **quoi que pense le modèle** | 8.1 |
| Exclusion | `.copilotignore` (racine) | quand Copilot lit vos fichiers (avec limites, voir lab 3.2) | 3.2 |
| Serveurs MCP | `.mcp.json` (racine) | quand l’agent utilise un serveur partagé (politique MCP à activer en Business) | 1.2 bonus |

**Règle d’or** : tout vit dans le **dépôt**, jamais dans votre profil VS Code. Relu en PR, partagé, identique pour toute l’équipe.

## Le bon fichier pour la bonne chose

- Une règle qui vaut **toujours** → instructions globales (< 60 lignes).
- Une règle qui vaut pour **un type de fichier** → instructions ciblées.
- Un **savoir-faire** qui n’a besoin de se charger que parfois → skill.
- Un **rôle** avec ses droits → agent.
- Une règle qui ne doit **jamais** être oubliée → hook.
- Un fichier à **ne jamais montrer** → `.copilotignore`, **plus** une consigne, **plus** `.gitignore`, **plus** la revue.

<!-- col -->

## Les en-têtes à connaître

```
# instructions ciblées
---
applyTo: "tests/**"
description: règles des tests
---

# skill : SKILL.md
---
name: create-component
description: QUOI + QUAND (1024 car. max)
---

# agent : *.agent.md
---
name: architect
description: quand utiliser cet agent
tools: ['read', 'search', 'web']
---
```

## Un hook en un coup d’œil

```json
{ "version": 1,
  "hooks": { "postToolUse": [{
    "type": "command", "matcher": "edit|create",
    "bash": "…", "powershell": "…",
    "timeoutSec": 60 }] } }
```

Le nom exact de l’outil d’édition dépend de la version : vérifiez-le dans les journaux de debug.

## Trois erreurs qui ne préviennent pas

- `applyTo` mal orthographié : le fichier n’est **jamais** appliqué.
- Description de skill ou d’agent vague : jamais choisi, ou choisi partout.
- Deux fichiers qui se contredisent (`copilot-instructions.md` et `AGENTS.md`) : le modèle tranche au hasard.
