# Mode d’emploi

## Deux jours, une application

Pendant deux jours, vous construisez **FrigoMalin**, une application anti-gaspillage pour le foyer : on scanne un produit, l’application récupère sa fiche sur Open Food Facts (base ouverte, sans clé d’API), suit les dates (DLC et DDM), propose « Que cuisiner ? » avec ce qui expire bientôt, et chiffre le gaspillage évité. C’est une **PWA 100 % navigateur**, publiée sur GitHub Pages : pas de backend, pas de base serveur, pas de compte.

Les labs s’enchaînent sur **le même dépôt**, avec GitHub Copilot dans VS Code. À la fin du jour 2, FrigoMalin est en ligne et vous l’ouvrez sur votre téléphone. Surtout, vous repartez avec une configuration d’équipe (instructions, skills, agents, hook, workflow) que vous pouvez transposer dès lundi dans vos vrais projets.

## Pas de prompt à copier : c’est voulu

La compétence que vous travaillez, c’est **écrire le bon prompt**. Chaque lab est donc un défi, d’un des sept types ci-dessous. Le badge du type est rappelé en haut de chaque page de ce guide. Le formateur détient les corrigés : ils arrivent **après** votre essai.

| Type de défi | Ce que l’on vous demande |
|---|---|
| Prompt à trous | Compléter chaque trou : chacun est une décision à prendre |
| Prompt à construire | Assembler les ingrédients : rôle, contexte ciblé, tâche, format, critère de fin |
| Prompt à améliorer | Un prompt fonctionne mal : trouver ses défauts, puis le réécrire |
| Rétro-prompt | Partir du résultat attendu et retrouver le prompt qui le produit |
| Fichier à compléter | Compléter un fichier de configuration Copilot : chaque champ compte |
| QCM | Choisir, vérifier : chaque réponse est corrigée et expliquée |
| Prompt fourni à tester | Lancer le prompt et observer ce qui part vraiment au modèle |

<!-- col -->

## Règles du jeu

- **Chacun sur son poste.** Tous les labs sont **individuels** : le formateur partage son écran, vous faites tourner le vôtre.
- **Minuteur affiché** pour chaque lab, avec un point d’étape oral toutes les 15 à 25 minutes (« où en êtes-vous ? »). Les textes à copier (cas, données, modèles) sont collés dans le **Chat** de la classe virtuelle.
- **Bloqué plus de 5 minutes ?** Dites-le au micro : partage d’écran de 2 minutes, le temps de débloquer.
- **Restitution** : jamais tout le monde. Deux ou trois **volontaires** présentent, les autres peuvent déposer une capture dans le Chat.
- **Un lot, une preuve, un commit.** Pas d’étape suivante sans test ni relecture.
- **Permissions manuelles** : vous approuvez chaque commande de l’agent. Lisez-la avant de cliquer.
- **Aucune donnée réelle** dans un prompt : ni code client, ni secret, ni donnée personnelle. FrigoMalin est fait pour s’entraîner.
- **Tout va dans le dépôt**, jamais dans votre profil VS Code personnel : ce qui est dans le dépôt est relu en PR, partagé et identique pour toute l’équipe.
- **En retard ?** Passez au lab suivant avec ce que vous avez : la méthode compte plus que l’exhaustivité. Les bonus sont pour ceux qui vont vite, jamais obligatoires.

## Comment lire une page de lab

- **En haut** : le numéro, la durée, le moment, le type de défi, le profil visé, les fichiers à créer.
- **À gauche** : le point de départ, les étapes, puis des coups de pouce **dans l’ordre** : n’ouvrez le suivant qu’après avoir cherché.
- **À droite** : les critères de réussite (« c’est terminé quand… »), les astuces, les **pièges à éviter**, le bonus, et que faire si vous êtes coincé.

<!-- page -->

# Avant de commencer

## Votre dépôt en fin de formation

```
frigomalin/
├── PRODUCT.md                       Lab 1.1 · le contexte produit
├── .copilotignore                   Lab 3.2 · ce que l’IA ne lit pas
├── .mcp.json                        serveurs MCP partagés (bonus 1.3)
├── design/stitch/                   Lab 4.1 · maquettes Mobile et Web
├── docs/
│   ├── mvp.md                       Lab 1.2 · périmètre et critères
│   ├── adr/000X-*.md                Lab 2.2 · trois décisions
│   └── reports/                     Lab 6.3 · rapports du feature-lead
├── .github/
│   ├── copilot-instructions.md      Lab 3.3 · toujours chargé (< 60 lignes)
│   ├── instructions/*.instructions.md   Lab 3.4 · chargé selon applyTo
│   ├── skills/*/SKILL.md            Labs 4.2 et 4.3 · chargé à la demande
│   ├── agents/*.agent.md            Labs 2.1, 6.1, 6.2 · votre équipe
│   ├── hooks/quality.json           Lab 8.1 · lint et format automatiques
│   └── workflows/deploy-pages.yml   Lab 9.1 · CI/CD et publication
├── src/  domain · data · ui         Labs 2.3, 5.1, 5.2 · le code
└── labs/ · scripts/                 fournis : énoncés, fichiers, vérification
```

**Vous partez du dépôt modèle** `github.com/houssemeddinelassoued/frigomalin-labs` : l’application de départ (React + TypeScript, Vite, Dexie, Vitest, Playwright, ESLint, Prettier déjà installés) et un dossier `labs/` avec, pour chaque lab, son énoncé et ses fichiers à compléter.

- `npm run lab 2.1` installe les fichiers de départ du lab 2.1, sans rien écraser.
- `npm run verifier 2.1` contrôle ses critères ; `npm run verifier` affiche où vous en êtes.

<!-- col -->

## Check technique (10 minutes, avant le premier lab)

- ☐ VS Code à jour, extension **GitHub Copilot** connectée à votre compte
- ☐ Licence Copilot active. En Business ou Enterprise, les **serveurs MCP** doivent être autorisés par votre administrateur (désactivés par défaut)
- ☐ **Node.js 22 LTS** : `node -v`
- ☐ **Git** configuré : `git config user.name`
- ☐ Dépôt **frigomalin** créé depuis le modèle (bouton **Use this template**, public pour Pages), cloné, `npm install` puis `npm run dev` OK
- ☐ Compte **Google** pour Google Stitch (maquettes, lab 4.1)
- ☐ Dossier du projet **approuvé** dans VS Code (Workspace Trust)
- ☐ Un **téléphone** pour tester la PWA et le scan
- ☐ Dans le Chat : les sélecteurs de rôle (Ask, Plan, Agent) et de modèle sont visibles
- ☐ Classe virtuelle : micro, caméra si possible, idéalement **deux écrans** (la formation d’un côté, VS Code de l’autre)

## Un mot sur le coût

Depuis le 1er juin 2026, Copilot est **facturé à l’usage** (crédits IA calculés sur les tokens). Une longue session d’agent coûte bien plus qu’une question courte. Le module 6 (labs 7.2 et 7.3) apprend à réduire la facture : une tâche = une session, des fichiers nommés plutôt que tout le projet, le bon modèle pour le bon rôle.

## Le rythme d’un bon lab

1. **Lire** l’objectif et les critères **avant** d’écrire le moindre prompt.
2. **Écrire** le prompt, le relire avec les cinq ingrédients (annexe B).
3. **Lancer**, puis **lire** la réponse et les Références (quels fichiers Copilot a-t-il chargés ?).
4. **Prouver** : lancer le test, le lint ou la commande de vérification.
5. **Relire le diff**, committer, passer à la suite.

<!-- page -->

# Les astuces qui font gagner du temps

## Écrire de meilleurs prompts

- **Cinq ingrédients, toujours** : un rôle (ou le bon agent), un contexte ciblé, une tâche bornée, un format, un **critère de fin**. Le critère de fin est le plus oublié : sans lui, c’est l’agent qui décide quand il a fini.
- **Nommez les fichiers avec `#`** (`#PRODUCT.md`, `#docs/adr/0001-stockage.md`) : deux ou trois fichiers précis valent mieux que « tout le projet ».
- **Bornez la tâche** : « uniquement… », « n’écris pas l’implémentation ». C’est ce qui empêche l’agent de déborder.
- **Laissez Copilot poser ses questions** quand le besoin est flou : « pose-moi au plus 5 questions avant d’écrire ».
- **Plan avant code** pour toute tâche touchant plusieurs fichiers : agent Plan, lots de 1 à 3 fichiers, tests d’abord.
- **Exigez des commandes non interactives** (`--yes`) et demandez à voir chaque commande avant exécution.
- **Gardez vos meilleurs prompts** : un prompt réutilisable est un futur skill.

## Garder le contrôle

- **Un lot, un diff de 40 lignes, un commit.** Un diff de 800 lignes se valide les yeux fermés.
- **Relisez les tests avant le code.** Un test supprimé, sauté ou affaibli annule le « c’est fini ».
- **Vérifiez les Références** sous chaque réponse : elles disent quels fichiers d’instructions ont réellement été chargés.
- **Une tâche, une session.** Contexte qui enfle ? Nouvelle session (`Ctrl+N`), ou `/compact` au bon moment.
- **Demandez des preuves** : « lance les tests et montre-moi qu’ils échouent », « termine par `npm test` ».

<!-- col -->

## Les pièges les plus fréquents

- **Le prompt vague** (« fais-le bien », « corrige tout », « voici tout le projet ») : le modèle devine tout, et devine mal.
- **Le fichier d’instructions fleuve** : 150 lignes de bonnes intentions (« écris du code propre ») ne changent rien. Chaque ligne doit changer un comportement, sinon on la supprime.
- **Une description de skill ou d’agent trop vague** : c’est elle seule qui déclenche (ou non) le chargement. Écrivez **QUOI + QUAND**.
- **Un `applyTo` trop large** (`**`) : la règle « ciblée » recharge tout, tout le temps. Un `applyTo` mal orthographié (`test/**` au lieu de `tests/**`) n’est jamais appliqué, sans aucun message.
- **L’agent bloqué sur une question au clavier** (outil de création de projet) : exigez des commandes non interactives.
- **Les dates qui cassent la démo dans une semaine** : jeux de test en dates **relatives** à aujourd’hui, jamais figées.
- **Les tests qui appellent le vrai réseau** ou qui dépendent de l’heure : ils passent aujourd’hui, échouent demain.
- **L’agent qui « fait passer » les tests** en modifiant les tests : interdisez-le explicitement.
- **Copier le HTML brut de Stitch** dans `src/` : lourd, et il ignore vos conventions. Passez par des jetons de design.
- **Croire qu’une seule protection suffit** : `.copilotignore`, `.gitignore`, consignes et revue humaine se complètent. Aucune ne tient seule.
- **Oublier `base: '/frigomalin/'`** pour GitHub Pages : page blanche garantie une fois publié.
- **Faire confiance à un chiffre sorti d’une IA** : un chiffre sans source se marque « à vérifier ».
