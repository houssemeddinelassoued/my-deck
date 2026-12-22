# Guichet · ateliers « Claude · IA avancée pour les développeurs »

Le portail de support client d’**Oasis Digital**, une ESN fictive qui maintient les applications d’une vingtaine d’entreprises clientes : un formulaire web libre → Claude extrait et qualifie la demande → des garde-fous vérifient → la demande arrive dans une base SQLite, visible dans un tableau de bord. Tout est fictif : aucune donnée réelle.

Le fil conducteur des ateliers : **Claude Code** sur un vrai dépôt. Chaque atelier ajoute une pièce de son environnement : `CLAUDE.md`, permissions, hooks, skills, serveur MCP, sous-agents, plugin.

| Dossier | Stack |
|---|---|
| `backend/` | Java 21 (Maven) : API HTTP, pipeline, domaine, base SQLite, tests JUnit |
| `frontend/` | TypeScript compilé par `tsc` vers `frontend/dist/`, HTML et CSS ; tests en JavaScript (`node --test`) |

Prérequis : Git, Node.js 22.18+ (npm compris), JDK 21+ et Maven 3.9+, Claude Code connecté à votre compte : l’extension VS Code ou le plugin JetBrains (IntelliJ), et la commande `claude` dans le terminal.

## Démarrer

```bash
node guichet.mjs init          # dépendances Maven et npm, une fois
node guichet.mjs poste         # tout doit être vert
node guichet.mjs simu          # terminal 1 : simulateur :8787
node guichet.mjs lancer        # terminal 2 : compile le frontend, puis l’appli :3000
```

## Trois moteurs pour l’application

L’application appelle Claude par l’interface Java `MoteurClaude` ; la variable `MOTEUR` du fichier `.env` choisit l’implémentation.

| `MOTEUR=` | Ce qui répond | Coût |
|---|---|---|
| `simu` (défaut) | le simulateur local : même format que l’API Messages, le SDK officiel est pointé dessus | gratuit, hors ligne, déterministe |
| `api` | l’API réelle, avec **votre clé personnelle** `ANTHROPIC_API_KEY` (fichier `.env`) | facturé à l’usage, sur votre plafond |
| `claude-cli` | le vrai modèle, par `claude -p` et votre abonnement Claude Code | inclus dans l’abonnement |

La clé va **uniquement** dans `.env` (copie de `.env.exemple`) : exportée dans le terminal, Claude Code la facturerait à la place de votre abonnement. `node guichet.mjs poste` le vérifie, `node guichet.mjs budget` affiche votre dépense estimée.

## Les ateliers

| Atelier | Énoncé | Étapes | Ce que vous construisez |
|---|---|---|---|
| 0 · Préparer son poste | `ateliers/A0.md` | A0 | dépôt, dépendances, Claude Code |
| 1 · CLAUDE.md et prompts de code | `ateliers/A1.md` | A1.1 → A1.4 | `CLAUDE.md`, prompts mesurés, mode Plan |
| 2 · Le harnais avec Claude Code | `ateliers/A2.md` | A2.1 → A2.5 | contrat, permissions, garde, hooks, juge, évaluation |
| 3 · Skills, MCP et pipeline | `ateliers/A3.md` | A3.1 → A3.4 | skill `ajouter-champ`, boucle d’outils, priorité, serveur MCP |
| 4 · Agents et sous-agents | `ateliers/A4.md` | A4.1 → A4.4 | sous-agent relecteur, orchestration, `/livrer`, plugin |
| 5 · Défi final | `ateliers/A5.md` | A5 | une évolution métier en autonomie |
| Bonus · Docker et bac à sable | `ateliers/BONUS-docker.md` | — | agents isolés en conteneur |

```bash
node guichet.mjs verifier A3.2    # l’étape est-elle réussie ?
node guichet.mjs reprise A3.2     # en retard : se remettre à l’état de FIN de A3.2
node guichet.mjs aide             # toutes les commandes
```

## Ce que contient le dépôt

| Chemin | Contenu |
|---|---|
| `guichet.mjs` | l’outil des ateliers : poste, tests, garde, verifier, reprise, generer, extraire, eval, juger, boucle |
| `backend/` | le backend Java (Maven) et ses tests JUnit |
| `frontend/` | le frontend TypeScript (`src/`), `index.html`, `style.css`, tests JavaScript (`test/`) |
| `simulateur/` | le faux serveur de l’API Messages et son journal (`/__journal`) |
| `donnees/` | 12 demandes de référence (dont 2 pièges), les clients, les cas de test partagés |
| `contrats/` | le contrat de la demande (source de vérité des champs) et celui du juge |
| `prompts/` | les prompts versionnés |
| `garde/` | les règles de garde et les extraits piégés |
| `outils/mcp-demandes/` | le serveur MCP de la base des demandes (Atelier 3) |
| `reprises/` | les points de reprise, compressés |
| `bonus/` | Dockerfile, pare-feu, lancement d’agents en parallèle |
