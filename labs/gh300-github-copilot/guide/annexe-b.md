# Annexe B · Copilot CLI en une page

## Installer et lancer

```
# Node.js 22+ et npm 10+
npm install -g @github/copilot
cd covoit-copilot
copilot
```

Au premier lancement : faire confiance au dossier (oui une fois, oui toujours, ou non), puis `/login` si vous n’êtes pas connecté.

## Deux façons de l’utiliser

- **Interactif** : une session, des questions successives, des actions approuvées une à une.
- **Programmatique** : une demande, une réponse, sans session. Idéal dans un script ou une CI.

```
copilot -p "Résume les scripts npm de ce projet"
copilot -p "Corrige le test rouge" --allow-tool 'shell(npm test)'
```

## Les approbations

- Chaque outil (lecture, écriture, commande) demande votre accord : oui, oui pour la session, non.
- `--allow-tool` et `--deny-tool` déclarent à l’avance ce qui est permis ou interdit.
- Lisez la commande avant d’approuver, surtout « oui pour la session ».

<!-- col -->

## Commandes utiles dans une session

| Commande | Effet |
|---|---|
| `/login` | se connecter à GitHub |
| `/model` | choisir le modèle (selon l’offre) |
| `/mcp` | gérer les serveurs MCP |
| `/agent` | utiliser un agent personnalisé |
| `/delegate` | confier la tâche à l’agent cloud (une PR arrive) |
| `/compact` | résumer la session pour libérer du contexte |
| `/help` | toutes les commandes |

## Ce qu’il lit

- Les instructions du dépôt (`.github/copilot-instructions.md`, `AGENTS.md`) et vos instructions personnelles.
- Les agents personnalisés du dépôt et de votre profil.
- **Attention** : d’après la documentation GitHub, les **exclusions de contenu** ne s’appliquent pas à Copilot CLI.

## Windows : les pièges

- PowerShell refuse `copilot.ps1` : lancez `copilot.cmd`, ou `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.
- Les guillemets de `--allow-tool` : simples en bash, doubles en PowerShell si besoin.
- `copilot` introuvable : fermez et rouvrez le terminal après l’installation.

## À l’examen

L’ancienne extension `gh copilot` (suggest, explain) de GitHub CLI est remplacée par **Copilot CLI**. Les questions anciennes peuvent encore la citer.
