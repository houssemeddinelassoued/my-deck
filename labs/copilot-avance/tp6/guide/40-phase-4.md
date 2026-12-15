# Phase 4 · La production : les agents travaillent, vous décidez

| 17 min | Sur la branche `feat/<slug>` | lots testés et commités, rapport d’audit traité, `openapi.yaml` et `README.md` à jour |

## Objectif

Faire tourner le Livreur sur l’Issue et **garder la main à chaque point d’arrêt** : c’est là que se joue la qualité, pas à la fin.

## Point de départ

- Issue #n, `livreur.agent.md`, branche `feat/<slug>`, `npm test` vert.
- Pattern D : votre PR brouillon est en cours côté cloud ; suivez la fiche D.

## Étapes

1. Rôle **Livreur**, session Copilot, permissions manuelles. Prompt : « Livre l’Issue #n. »
2. **Premier arrêt** (plan ou tests) : relisez, corrigez, puis validez en toutes lettres : « Plan validé, sauf : le lot 2 ne touche pas à `RoomService`. »
3. Suivez les sous-agents, repliés dans le Chat : dépliez au moins le Testeur (le rouge est-il prouvé ?) et l’Auditeur.
4. À chaque lot : `npm test` vert, un commit `feat(#n) : …`. Approuvez les commandes une à une.
5. Faille bloquante : laissez jouer le garde-fou (test d’exploitation rouge, correctif, vert). Ne la contournez pas.
6. **Dernier arrêt** : `git diff main --stat`, puis le diff des tests, puis celui du code. Acceptez, ou renvoyez avec une consigne.
7. Notez au fil de l’eau **une proposition que vous refusez** et pourquoi : vous en aurez besoin en restitution.

## Indices

1. Le Livreur s’éparpille ? Ramenez-le à l’Issue : « Seuls les critères 1 à 3 de #n. »
2. Un sous-agent générique apparaît à la place du Testeur : nom mal orthographié dans le corps du Livreur.
3. Le coût se lit dans le Chat : comptez les sous-agents appelés et comparez à l’estimation de votre fiche.
4. Pattern C : si le tour n’est pas affiché, ajoutez la consigne au Livreur et relancez le tour.

## Livrable

- Premier arrêt validé explicitement
- Un commit par lot, `npm test` vert à chaque commit
- Rapport de l’Auditeur lu, failles bloquantes fermées par un test
- `openapi.yaml` et `README.md` à jour
- Une proposition refusée, notée

## Pièges à observer

- Valider le plan sans le lire : c’est votre première décision, et la moins chère.
- L’agent « corrige » un test pour obtenir le vert : refusez, c’est le code qui doit changer.
- Vingt fichiers modifiés pour une feature S : arrêtez et redemandez un plan par lots.
- « J’en ai profité pour… » : tout ce qui sort du périmètre de l’Issue part dans une autre PR.

## Coincé ?

- À 12 minutes, réduisez à un seul lot (critères 1 et 2), mais allez jusqu’à l’audit.
- Le Livreur code sans déléguer : l’outil `agent` manque dans `tools`.
- Plus de crédits ou de quota : terminez le lot en rôle Agent classique, et dites-le en restitution.
