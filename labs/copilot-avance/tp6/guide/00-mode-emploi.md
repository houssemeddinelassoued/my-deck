# Mode d’emploi

## Le TP en une page

Une fonctionnalité de SalleLibre part d’une **Issue** et arrive en **recette**, en passant par une équipe d’agents que vous orchestrez selon le pattern de votre choix. Six phases, 45 minutes de production, puis la restitution. Ce guide donne, pour chaque phase, les étapes, des **indices ordonnés** (lisez-les dans l’ordre, seulement si besoin) et les critères de fin. Il ne donne pas de corrigé : c’est votre livraison.

| Phase | Min | Livrable | Point d’étape |
|---|---|---|---|
| 1 · Les rails | 8 | `ci.yml`, `main` protégée, `recette` | à 8 min : « `verifier` est vert ? » |
| 2 · L’Issue | 5 | Issue #n, 3 critères au moins | |
| 3 · Le livreur | 5 | `livreur.agent.md` (votre pattern) | à 18 min : « Livreur lancé ? » |
| 4 · La production | 17 | lots testés, audit, documentation | à 30 min : « Premier lot vert ? » |
| 5 · La PR | 5 | PR liée, CI verte, revue Copilot triée | à 40 min : « PR ouverte ? » |
| 6 · La revue humaine | 5 | revue écrite, fusion, recette approuvée | |

## Vos choix, à faire dès la phase 1

- **Un pattern** : A Relais par lots, B Éventail puis synthèse, C Boucle courte, D Délégation au cloud. Voir les fiches « Patterns ».
- **Une fonctionnalité** : S Export iCal, M Taux d’occupation, L Liste d’attente. Voir la fiche « Fonctionnalités ».
- Associations qui marchent bien : S + C, M + B, L + A. D s’accorde avec S ou M.

## Règles du jeu

- **Individuel**. Permissions **manuelles** : vous approuvez chaque commande des agents, `git push` compris.
- Seule la phase 1 écrit dans `main`. Ensuite, tout passe par une branche et une PR : le ruleset vous y oblige.
- Aucun test supprimé, sauté (`.skip`, `.only`) ou affaibli. Aucune dépendance ajoutée. Aucun secret.
- **En retard ?** Réduisez la fonctionnalité à un lot, jamais la chaîne. Une petite feature qui atteint la recette vaut plus qu’une grosse feature sans revue.
- Bloqué plus de 5 minutes ? Dites-le au micro : partage d’écran de 2 minutes.

<!-- page: Avant de commencer -->

## Le dossier .github en fin de TP

```
.github/
├── workflows/
│   ├── ci.yml                       phase 1 · verifier + livrer
│   └── copilot-setup-steps.yml      phase 1 · pattern D seulement
├── skills/
│   ├── pipeline-ci/SKILL.md         phase 1
│   ├── redaction-issue/SKILL.md     phase 2
│   ├── description-pr/SKILL.md      phase 5
│   ├── matrice-de-tests/            déjà là · utilisée par le Testeur
│   └── refactoring-sur/             déjà là
└── agents/
    ├── livreur.agent.md             phase 3 · votre pattern
    └── architecte, testeur, auditeur, refactoreur, documentaliste, chef-orchestre
```

## Avant le TP (5 minutes, idéalement la veille)

- Votre fork de `github.com/houssemeddinelassoued/SalleLibre` cloné, `npm ci` puis `npm test` : **121 tests verts**.
- Sur le fork : **Settings › General › Features › Issues** coché ; onglet **Actions** : « I understand my workflows, go ahead and enable them ».
- `gh auth status` connecté, puis `gh repo set-default <vous>/SalleLibre` : sans cela, Issues et PR partent sur le dépôt d’origine.
- Votre offre Copilot : la **revue de code Copilot** et l’**agent cloud** (pattern D) demandent une offre qui les inclut (Pro, Pro+, Business ou Enterprise, avec la stratégie activée par l’organisation). Sinon, chaque phase indique l’alternative locale.
