# Phase 3 · Le livreur : votre pattern, écrit

| 5 min | Sur la branche `feat/<slug>` | `.github/agents/livreur.agent.md` |

## Objectif

Écrire l’agent qui coordonne la livraison **selon le pattern choisi**, avec ses points d’arrêt et son garde-fou. Un seul fichier, mais toutes les décisions d’orchestration y sont.

## Point de départ

`chef-orchestre.agent.md` (TP 5), un relais par lots à lire, pas à copier, et la fiche de votre pattern.

## Le squelette commun

```markdown
---
name: Livreur
description: Livre une Issue de SalleLibre jusqu’à la PR,
  selon le pattern [___], en déléguant aux agents spécialisés.
tools: ['agent', 'read', 'search', 'edit', 'execute', 'todo']
---
Tu livres l’Issue dont je te donne le numéro. Français, concis.
Lis-la avec `gh issue view <n>` : ses critères d’acceptation
sont la définition de « terminé ».
Sollicite chaque agent comme sous-agent, par son nom exact.

## Déroulé (pattern [___])
[___ voir la fiche]

## Garde-fou (toujours)
- Auditeur : une faille bloquante arrête le lot. [___]
- ARRÊTE-TOI au moins deux fois : [___] et [___].
- Ne modifie jamais un test existant. Aucune dépendance.
- Un commit par lot : `feat(#<n>) : …`. Ne pousse pas,
  n’ouvre pas de PR : je le fais après ma relecture.
```

## Étapes

1. Créez `.github/agents/livreur.agent.md` à partir du squelette.
2. Écrivez le **Déroulé** avec les indices de votre fiche : ordre des sous-agents, parallèle ou non, sortie.
3. Complétez le **Garde-fou** : après une faille bloquante ? vos deux arrêts ?
4. Vérifiez chaque nom d’agent contre son champ `name`, puis cherchez **Livreur** dans la liste des rôles.

## Indices

1. Un arrêt s’écrit à l’impératif, en majuscules : « ARRÊTE-TOI : j’approuve … ».
2. Le parallèle se demande en toutes lettres : « lance ces trois sous-agents en parallèle, puis fais la synthèse ».
3. Une boucle a toujours une sortie : un nombre de tours **et** ce qu’on fait quand il est atteint.
4. Pattern D : le livreur ne code pas, il relit la PR de l’agent cloud.

## Livrable

- `livreur.agent.md` visible dans la liste des rôles
- Le pattern annoncé dans `description` et dans le corps
- Deux points d’arrêt au moins, Auditeur bloquant
- Aucun nom d’agent mal orthographié

## Pièges à observer

- Oublier l’outil `agent` : le livreur fait tout lui-même, sans sous-agent.
- Des `handoffs` copiés d’un ancien tutoriel : ignorés par le harnais Copilot.
- Donner `edit` à tout le monde : l’Auditeur et l’Architecte restent en lecture seule.

## Coincé ?

- Reprenez la structure du chef d’orchestre et changez seulement ce qui distingue votre pattern.
- Toujours pas de **Livreur** dans la liste ? Le fichier doit finir par `.agent.md` et son en-tête YAML être valide (les `---`).
