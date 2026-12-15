# TP 6 · Livraison orchestrée : de l’Issue à la revue humaine

## En une phrase

Vous livrez une fonctionnalité de SalleLibre **de bout en bout**, comme en production : une Issue, des rails CI/CD, une équipe d’agents orchestrée selon **le pattern de votre choix**, des skills, une pull request vérifiée par la CI et relue par Copilot, puis **votre** revue humaine, la fusion et la livraison en recette.

## Le contexte

SalleLibre, l’API de réservation de salles construite pendant la journée, part en recette. Jusqu’ici, vous avez travaillé en local, sans Issue, sans pipeline, sans protection de la branche `main`. Le responsable technique pose trois conditions avant toute nouvelle fonctionnalité :

- tout part d’une **Issue** avec des critères d’acceptation testables ;
- rien n’entre dans `main` sans **pull request**, **CI verte** et **revue humaine** ;
- chaque livraison en recette est **approuvée par un humain**.

Votre travail : prouver qu’une équipe d’agents Copilot peut livrer dans ce cadre, sans que vous perdiez la main.

## Point de départ

- Votre copie (fork) du dépôt **SalleLibre** sur GitHub : `github.com/houssemeddinelassoued/SalleLibre`. Il contient déjà l’API (121 tests verts, couverture 96 %), `copilot-instructions.md`, deux fichiers `*.instructions.md`, les skills `matrice-de-tests` et `refactoring-sur`, et six agents : Architecte, Testeur, Auditeur, Refactoreur, Documentaliste, Chef d’orchestre.
- Il ne contient **ni workflow GitHub Actions, ni protection de branche, ni environnement de recette**.
- VS Code, GitHub Copilot (Chat, rôle Agent, session Copilot), le CLI `gh` connecté, Node 22.

## Le parcours imposé

| Phase | Durée | Ce que vous produisez | Qui décide |
|---|---|---|---|
| 1 · Les rails | 8 min | skill `pipeline-ci`, `.github/workflows/ci.yml` (vérifier + livrer), `main` protégée, environnement `recette` | vous |
| 2 · L’Issue | 5 min | skill `redaction-issue`, une Issue avec au moins 3 critères d’acceptation | vous |
| 3 · Le livreur | 5 min | `.github/agents/livreur.agent.md`, écrit selon votre pattern | vous |
| 4 · La production | 17 min | branche, lots testés, audit, documentation | les agents, sous vos points d’arrêt |
| 5 · La PR | 5 min | skill `description-pr`, PR liée à l’Issue, CI verte, revue Copilot triée | la CI, Copilot, vous |
| 6 · La revue humaine | 5 min | votre revue écrite, la fusion, la livraison en recette approuvée | **vous seul** |

## Vos deux choix

**Le pattern d’orchestration** (un seul, à annoncer en restitution) :

| Pattern | Le principe | Pour quoi |
|---|---|---|
| A · Relais par lots | Architecte, puis pour chaque lot : Testeur (rouge), code, Auditeur, commit | une feature longue, bien découpable |
| B · Éventail puis synthèse | 3 sous-agents en parallèle sur l’Issue, une synthèse, puis 3 en parallèle sur le diff | une feature à risques, où plusieurs regards comptent |
| C · Boucle courte | produire, évaluer contre les critères, recommencer : 3 tours au plus, puis la main revient | une petite feature aux critères vérifiables |
| D · Délégation au cloud | l’Issue est assignée à l’agent cloud Copilot, qui ouvre la PR ; vous pilotez par commentaires | une tâche bien spécifiée, pendant que vous faites autre chose |

Quel que soit le pattern, le **garde-fou** est obligatoire : l’Auditeur peut bloquer, la CI est un statut requis, et deux points d’arrêt au moins vous rendent la main.

**La fonctionnalité** (une seule) :

| Taille | Fonctionnalité | Route |
|---|---|---|
| S | Export iCal de mes réservations | `GET /api/bookings/mine.ics` |
| M | Taux d’occupation d’une salle (admin) | `GET /api/rooms/{id}/occupancy?from=&to=` |
| L | Liste d’attente (décisions déjà dans `PLAN.md` et `src/tests/CASES.md`) | `POST /api/waitlist` et suivantes |

## Les règles

- **Individuel**, permissions **manuelles** : vous approuvez chaque commande des agents.
- Seule la phase 1 écrit directement dans `main`. Ensuite, **tout passe par une PR**.
- Aucun test supprimé, sauté ou affaibli. Aucune dépendance ajoutée. Aucun secret dans le code ou le workflow.
- Les commandes `gh` visent **votre** fork : `gh repo set-default` avant tout.
- **En retard ?** Réduisez la fonctionnalité à un seul lot, jamais la chaîne. Une petite feature qui va de l’Issue à la recette vaut plus qu’une grosse feature sans revue.

## Ce que vous livrez

- Un dépôt dont la branche `main` est protégée (PR et statut `verifier` requis).
- Une Issue fermée par une PR fusionnée, avec CI verte et commentaires de revue Copilot traités.
- Trois skills nouvelles et un agent `livreur` qui implémente votre pattern.
- Une revue humaine écrite dans la PR, et un déploiement `recette` que vous avez approuvé.

## Critères d’évaluation (sur 10)

| Critère | Points |
|---|---|
| Issue : au moins 3 critères d’acceptation testables, dont un négatif et un de sécurité | 1 |
| CI : permissions minimales, `npm ci`, typecheck, tests, couverture ≥ 90 %, audit ; statut requis | 2 |
| Livreur : le pattern annoncé est bien celui qui tourne, avec deux points d’arrêt et l’Auditeur bloquant | 2 |
| Skills : les trois skills existent et apparaissent dans les références des réponses | 1 |
| PR : liée à l’Issue, décrite avec ses preuves, chaque commentaire de revue appliqué ou refusé avec une raison | 2 |
| Revue humaine : diff des tests relu d’abord, revue écrite, fusion, recette approuvée | 1 |
| Esprit critique : une proposition d’agent refusée, et pourquoi | 1 |

## Restitution

Deux ou trois volontaires, **3 minutes** chacun, en partage d’écran : la frise de la PR (Issue, commits, statuts, revue Copilot, votre revue, fusion, déploiement), le pattern choisi et pourquoi, une décision que vous avez reprise à un agent.
