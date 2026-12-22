# Ateliers Guichet · notice formateur

Formation « Claude · IA avancée pour les développeurs » (GoMyCode × Wevioo). Ce dossier n’est **pas** distribué aux participants.

| Dossier | Contenu |
|---|---|
| `guichet-claude/` | le dépôt des participants (énoncé) : backend Java (`backend/`), frontend TypeScript (`frontend/`), outil `guichet.mjs`, simulateur, énoncés `ateliers/`, reprises compressées |
| `corriges/etapes/<étape>/` | les corrigés, en surcouches (arborescence du dépôt), **source unique** des reprises |

## Chaîne de fabrication (depuis la racine de my-deck)

```bash
node .cla-labs/corriges-communs.mjs        # régénère les corrigés communs (CLAUDE.md, .claude/, frontend/, plugin, décisions…)
node .cla-labs/paquets.mjs                 # corrigés → guichet-claude/reprises/*.paquet
node .cla-labs/verifier-etapes.mjs         # pour chaque étape : début rouge, fin verte ; + reprise réelle
node .cla-labs/solution.mjs <dossier> A5   # reconstitue un état (A5 = solution complète)
node .cla-labs/e2e.mjs <dossier>           # bout en bout : simulateur + appli + API web + frontend compilé
```

Toute modification d’un corrigé de code se fait dans `corriges/etapes/` ; relancer ensuite `paquets.mjs`.

## Refonte du 21 décembre 2026

- **Stack** : backend Java 21 seul (`backend/`, Maven) ; frontend TypeScript (`frontend/src/`, compilé par `tsc` vers `frontend/dist/`, servi par le backend), HTML et CSS ; tests du frontend en JavaScript (`node --test`). Les versions TypeScript (backend), Python et .NET ont été retirées.
- **Fil conducteur Claude Code** : A1 = CLAUDE.md (+ `frontend/CLAUDE.md`) et prompts mesurés ; A2 = contrat, permissions, garde, hooks (la boucle de correction), juge, évaluation ; A3 = Skill `ajouter-champ`, boucle d’outils Java, injection et priorité, serveur MCP ; A4 = sous-agent relecteur, orchestration Java + TypeScript, Skill `/livrer`, plugin et place de marché locale ; A5 = défi par `/livrer`.
- **Fournis complets** dans l’énoncé (plus des étapes) : premier appel et extraction (`MoteurApi.java`), idempotence (`DepotSqlite.java`), boucle Java `Boucle.java` (bonus `node guichet.mjs boucle`).

## État vérifié (21 décembre 2026)

| Contrôle | Résultat |
|---|---|
| 18 étapes : début rouge / fin verte + reprise réelle A3.3 depuis l’énoncé | ✓ |
| Solution A5 : 14 groupes de tests verts (backend JUnit + frontend) | ✓ |
| Garde sans faux positif (31 fichiers, 4 règles) ; `garde --cas` : 5 extraits | ✓ |
| Application de bout en bout (injection, 422, idempotence, filtre, routage, `dist/app.js` servi, sources TS non servies) | ✓ |

**Pas encore essayé avec le vrai modèle** depuis la refonte : `generer`, `eval`, `juger` (claude -p), les Skills, hooks, sous-agents, `/livrer` et le plugin dans une vraie session Claude Code. À faire sur un poste de la salle avant la session.

## Cadre Wevioo (réponses du client, 29 novembre 2026)

- Lundi 21 et mardi 22 décembre 2026, chez Wevioo, 10 à 12 participants.
- Java en backend, TypeScript / JS / HTML / CSS en frontend : démos et onglets de code en **Java d’abord**, puis TypeScript.
- Claude Code inclus dans les abonnements ; IDE : **VS Code** (extension) et **IntelliJ** (plugin JetBrains).
- **Une clé API par participant, plafonnée à 10–20 $** → utile pour le vrai pipeline (fin de l’étape A3.3, `MOTEUR=api`) et en option `--moteur api` sur `generer`, `eval`, `juger` ; par défaut ces commandes passent par `claude -p` (abonnement). Tableau « le moteur, atelier par atelier » : annexe B du guide.
- Budget estimé par participant : 1 à 3 $ sur deux jours (Haiku par défaut pour toutes les commandes, `--modele sonnet` seulement pour le juge et les comparaisons). `node guichet.mjs budget` suit la dépense (`couts-api.csv`, alerte à 70 % de `GUICHET_PLAFOND_USD`). Ne pas pousser Opus ou Fable.
- **La clé ne va que dans `.env`.** Exportée dans le terminal, Claude Code l’utiliserait à la place de l’abonnement. `guichet.mjs` et le moteur Java `MoteurCli` la retirent de l’environnement de `claude -p` ; `poste` signale une clé présente dans le terminal et vérifie la clé du `.env` (`GET /v1/models`, sans consommer de jetons).
- Réseau ouvert : api.anthropic.com, claude.ai, notion.so, api.notion.com, GitHub, npm, PyPI. **À confirmer** : marketplace VS Code et JetBrains (extensions), Maven Central ou miroir interne, registre npm (TypeScript). Voir `.cla-build/PROGRAMME.md` § 8.

## Formateur sans crédit API

Le formateur n’a pas de clé API : tout ce qu’il montre passe par **son abonnement Claude Code** ou par le **simulateur**, et les résultats sur l’API viennent **des participants**.

| Moment | Ce que fait le formateur |
|---|---|
| Atelier 0 | ne branche pas de clé ; garde `MOTEUR=simu` dans son `.env` (`poste` affiche alors en gris « pas de clé API dans .env : moteurs simu et claude-cli seulement » et reste vert) |
| Démo v1 → v2 (Module 2) | `node guichet.mjs generer normaliser v1 --moteur claude-cli` (1 à 2 min par génération) ; ou la page seule, ses scores sont des mesures réelles |
| Ateliers 1 et 2 | aux points d’étape, demander les scores et le coût affichés (`resultats.csv`, `eval/rapport.md`, `node guichet.mjs budget`) ; faire projeter un écran de participant pour montrer un résultat réel |
| Démo du Module 4, Atelier 3 | simulateur et son journal : rien n’est payant |
| A3.5 (vrai modèle) | un ou deux volontaires projettent leur tableau de bord pour les n° 4, 10 et 11 |
| Ateliers 4 et 5, démo Claude Code | abonnement Claude Code du formateur |

À surveiller sans clé soi-même : le budget des participants (question à chaque point d’étape, alerte de `budget` à 70 %), et une clé refusée → `MOTEUR=claude-cli` dans le `.env` du participant.

## Points d’attention en salle

- **Versions** : SDK Java `anthropic-java` 3.8.0, JUnit 5.12, TypeScript 5.9.3 ; Node 22.18+ (outil, simulateur, `node --test`), JDK 21+, Maven 3.9+.
- **Temps** : `claude -p` (`generer`, `eval`, `juger`, moteur `claude-cli`) crée environ 40 000 jetons de cache à chaque appel (contexte de Claude Code) ; une génération prend 1 à 2 minutes. Avec la clé, la génération de l’Atelier 1 est plus rapide.
- **Atelier 3** : l’erreur la plus probable est d’oublier `MOTEUR=simu` dans `.env` (journal vide, injection invisible). La console de `lancer` affiche le moteur au démarrage.
- **Simulateur** : il reconnaît les 12 demandes de référence ; pour un texte libre, il applique des heuristiques (et le dit). Il se trompe exprès de priorité sur les n° 4 et 10, et suit l’injection de la n° 11 si le texte n’est pas délimité.
- **Maven** : chaque `verifier` recompile (20 à 40 s). Recommander `node guichet.mjs tests --tag …` pendant le travail, `verifier` à la fin de l’étape.
- **Windows** : `claude` installé par npm (`claude.cmd`) est géré par un repli via le shell.

## Mise à disposition

Faits (30 novembre 2026) :

```bash
node .cla-labs/guide.mjs      # guide PDF (25 p.) : énoncés ateliers/A*.md + annexes A–G (.cla-labs/guide-annexes.md)
                              #   → Guide-des-ateliers-Claude-IA-avancee.pdf, ici ET à la racine de guichet-claude/
python .cla-labs/pack.py      # 1. slides/claude-ia-avancee-developpeurs/assets/labs-guichet-claude.zip (bouton « Labs »)
                              # 2. Corriges-formateur-guichet-claude.zip (corrigés + cette notice, à garder pour soi)
node .cla-build/build.mjs     # le deck importe le zip dès qu’il existe
```

Ordre après toute modification d’un énoncé ou d’un corrigé : `paquets.mjs` → `guide.mjs` → `pack.py` → `build.mjs` → `publier.py`. Le zip Labs a été testé extrait dans un dossier vide (`init`, tests rouges, `reprise A5`, tests verts).

**Dépôt modèle GitHub** (publié le 1ᵉʳ décembre 2026, republié le 21 décembre 2026 avec la refonte : commit c3f620c, clone testé) : https://github.com/houssemeddinelassoued/guichet-claude — public, marqué « template », contenu identique au zip Labs (guide PDF compris, aucun corrigé). Clone testé avec `core.autocrlf=true` : scripts `bonus/*.sh` restés en LF (`.gitattributes`), `init`, `reprise A5`, tests verts. L’Atelier 0 (étape 1) et la page « Votre kit » du deck donnent l’adresse.

```bash
python .cla-labs/publier.py "message"            # aperçu des changements par rapport à GitHub
python .cla-labs/publier.py "message" --pousser  # commit + push (clone temporaire, rien n’est laissé sur le disque)
```
