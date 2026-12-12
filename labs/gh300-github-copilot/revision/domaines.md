# Domaine 1 · Utiliser Copilot de façon responsable · 15–20 %

## Risques et limites de l’IA générative

- **Hallucination** : réponse plausible mais fausse (fonction, option, bibliothèque inventée).
- **Code non sûr** : appris sur du code public, failles comprises.
- **Connaissances datées** : date de coupure du modèle, API dépréciées.
- **Biais** des données d’entraînement ; **licences** du code public.
- **Biais d’automatisation** : trop faire confiance à l’IA.

## Les six principes de l’IA responsable (Microsoft)

Équité · Fiabilité et sécurité · Confidentialité et sécurité · Inclusion · Transparence · Responsabilité.

## Dommages et parades

| Dommage | Parade |
|---|---|
| Faille de sécurité | revue humaine, code scanning, tests |
| Secret dans le code | secret scanning, protection au push, variables d’environnement |
| Dépendance fictive | vérifier existence, réputation, licence |
| Problème de licence | filtre du code public, référence et licence |
| Biais | cas de test variés, regard extérieur |

<!-- col -->

## Valider et opérer

1. Générer · 2. Comprendre · 3. Tester · 4. Faire relire · 5. Fusionner, et en répondre.

- Un code qui **compile** peut être **faux** : bug algorithmique.
- La revue de Copilot complète la revue **humaine**, sans la remplacer.
- Jamais de secret ni de donnée client dans un prompt.
- Signaler les mauvaises réponses (pouce vers le bas).

## À l’examen

- Responsable du code déployé : **le développeur qui l’a accepté et l’organisation** qui le maintient. Jamais l’outil.
- Une bibliothèque inconnue suggérée : **vérifier qu’elle existe**, sa réputation, sa licence.
- Une situation décrite (exemples tous anglophones…) → le **principe** concerné (équité).

# Domaine 2 · Données et architecture · 10–15 %

## Le cycle de vie d’une suggestion

1. Contexte collecté dans l’IDE (avant et après le curseur : *fill-in-the-middle*)
2. Prompt envoyé, chiffré, au service Copilot
3. **Filtres d’entrée** (proxy filtering) : toxicité, hors sujet, détournement
4. Génération par le modèle, token par token
5. **Post-traitement** : toxicité, failles courantes, code public
6. Suggestion affichée
7. Votre décision : accepter, modifier, rejeter

## Comment le contexte est déterminé

- **Inline** : fichier courant, onglets ouverts voisins, chemin et extension du fichier.
- **Chat** : instructions, sélection, références (`#file`, `#codebase`), historique de la conversation.
- Le **langage** : extension du fichier et syntaxe du code.

<!-- col -->

## Les données

- En transit : TLS, vers le service Copilot puis le modèle.
- **Business et Enterprise** : pas d’entraînement sur vos données ; prompts et suggestions de l’**inline dans l’IDE** non conservés ; Chat, CLI et autres usages conservés jusqu’à 28 jours.
- Offres individuelles : un réglage personnel (`github.com/settings/copilot`) décide de l’usage de vos données.
- Pour prouver : le **GitHub Copilot Trust Center**.

## Les limites des LLM

Fenêtre de contexte limitée · date de coupure · non déterministe · n’exécute rien · inégal selon les langages · se trompe avec aplomb.

## À l’examen

- Fenêtre pleine : l’information la plus ancienne ou la moins pertinente est **tronquée ou résumée**.
- Connexion Internet perdue : **plus de suggestions** (les modèles sont dans le cloud).
- Token : **unité de texte** (mot ou fragment de mot).

# Domaine 3 · Utiliser les fonctionnalités de Copilot · 25–30 %

## Offres

| Offre | Prix | À retenir |
|---|---|---|
| Free | 0 $ | 2 000 complétions par mois, chat et agent limités |
| Pro / Pro+ / Max | 10 / 39 / 100 $ | complétions illimitées, de plus en plus de crédits IA |
| Business | 19 $ / siège | gestion centrale, politiques, exclusions, audit, indemnisation PI |
| Enterprise | 39 $ / siège | GitHub Enterprise Cloud, plus de crédits, niveau entreprise |

Depuis juin 2026 : chat et agents en **crédits IA** (1 crédit = 0,01 $) ; inline et NES gratuits en crédits.

## Dans l’IDE

- Extension officielle + **connexion GitHub**.
- Inline : commentaire puis Entrée ; <kbd>Tab</kbd>, <kbd>Alt</kbd>+<kbd>]</kbd>. **NES** propose la modification suivante.
- Chat : `@terminal`, `@workspace` ; `/explain`, `/fix`, `/tests`, `/doc` ; `#file`, `#codebase`.
- Modes : **Ask**, **Plan**, **Agent** (Edit, déprécié).

<!-- col -->

## Agent, MCP, CLI

- **Agent** : planifier → agir avec des **outils** → observer → corriger, avec approbations.
- **MCP** : protocole ouvert, serveurs d’outils et de données (`.vscode/mcp.json`) ; serveurs de confiance seulement.
- **Sous-agents** : leur propre fenêtre de contexte, seul le résultat revient.
- **Agent cloud** : une issue assignée → une pull request.
- **Copilot CLI** : `npm install -g @github/copilot`, `copilot`, `copilot -p`, `/model`, `/mcp`, `/delegate`.

## Personnaliser et github.com

- `.github/copilot-instructions.md`, `.github/instructions/*.instructions.md` (applyTo), `AGENTS.md`, `.github/prompts/*.prompt.md`, `.github/agents/*.agent.md`.
- Revue de code Copilot (rulesets pour l’automatiser), résumés de PR, **Spaces**, **Spark**.

## Administration

- Politiques : entreprise → organisation → utilisateur.
- Journal d’audit : sièges, politiques, exclusions ; **pas** les prompts.
- API REST : `/orgs/{org}/copilot/billing/seats`, `selected_users`, `selected_teams`.

# Domaine 4 · Prompt engineering et contexte · 10–15 %

## La structure d’un bon prompt

Contexte · Intention · Contraintes · Exemples · Format.

Les **4 S** : **Single** (une tâche), **Specific**, **Short**, **Surround** (entouré de contexte).

## Zero-shot, one-shot, few-shot

- **Zero-shot** : aucun exemple, le modèle choisit le format.
- **One-shot** : un exemple, le format est repris.
- **Few-shot** : plusieurs exemples, format **et** variété (cas limites).
- **Étape par étape** : faire lister les cas avant de coder (le mode Plan applique l’idée).

<!-- col -->

## Le flux du prompt et l’historique

- À chaque message : instructions + contexte + **historique** + votre question.
- L’historique permet d’affiner sans répéter… mais il remplit la fenêtre.
- Nouveau sujet = nouvelle conversation ; `/compact` résume.

## Bonnes pratiques

- Découper les tâches, donner un exemple du format.
- Ouvrir les fichiers utiles, fermer les autres.
- Noms explicites (`calculerSalaire()`), commentaires structurés.
- Contexte **ciblé** plutôt que massif.

## À l’examen

- Pourquoi du few-shot ? **Montrer le format attendu.**
- La meilleure formulation pour une API : celle qui donne **route, validation, sécurité, erreurs**.
- Respecter une architecture (MVC) : garder ouverts des **fichiers représentatifs**, ou des instructions.

# Domaine 5 · Productivité : code, tests, sécurité · 10–15 %

## Les cas d’usage

Générer · Refactorer · Documenter · Apprendre (moins de changements de contexte) · Données d’exemple · Convertir (JS → TS, regex depuis une phrase) · Moderniser du legacy.

- Refactoring : le risque, c’est la **régression** ou le cas limite oublié. Tests verts avant et après.
- Legacy : attention aux **signatures** qui changent (rappels → promesses).

## Les tests

- `/tests` : tests unitaires. Test d’intégration : plusieurs modules ensemble.
- **TDD** : le test d’abord (rouge), l’implémentation (vert), puis refactor.
- Demander les **cas limites** et une assertion pour chacun.
- Déboguer : donner la **trace d’erreur et le code** au Chat.

<!-- col -->

## La sécurité et la performance

| Problème | Correctif |
|---|---|
| Secret en dur (hardcoded credentials) | variable d’environnement, secret scanning |
| XSS | échapper la **sortie**, valider l’entrée |
| Injection SQL | requête paramétrée |
| Traversée de chemin | liste blanche, `path.basename` |
| `find` dans une boucle | `Map` indexée |

Copilot **signale** des schémas dangereux et propose des alternatives ; la validation reste **humaine**.

## À l’examen

- La commande des tests : **`/tests`**.
- TDD avec Copilot : **le test d’abord**.
- Risque d’un refactoring généré : **régressions, cas limites oubliés**.

# Domaine 6 · Confidentialité, exclusions et garde-fous · 10–15 %

## Les exclusions de contenu

- Un fichier exclu : pas de suggestion inline, pas utilisé comme contexte.
- Configurées par le **dépôt**, l’**organisation** ou l’**entreprise** : offres **Business et Enterprise**.
- Jusqu’à **30 minutes** pour arriver dans l’IDE (recharger la fenêtre).
- Limites : pas appliquées par **Copilot CLI**, l’**agent cloud** et le **mode Agent** de l’IDE (documentation GitHub), ni aux liens symboliques.

```
- "/secrets.json"
- "**/.env"
- "/config/**"
```

<!-- col -->

## Réglages et code public

- `github.copilot.enable` : activer par langage ; pause depuis la barre d’état.
- Code public : **Bloquer** (la suggestion est écartée) ou **Autoriser** avec **référence** (dépôt d’origine, licence).
- Le blocage est la configuration à garder pour l’**indemnisation PI** (Business, Enterprise).

## Propriété

- Le code accepté est **le vôtre** : GitHub n’en revendique pas la propriété.
- Et votre **responsabilité** : qualité, sécurité, licences.

## Dépanner

- Pas de suggestion : connexion, pause, langage désactivé, fichier exclu, réseau, quota Free.
- Exclusion inefficace : délai, syntaxe des chemins, mode Agent ou CLI.
- Journaux : Sortie › GitHub Copilot.
