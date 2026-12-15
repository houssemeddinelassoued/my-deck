# Phase 2 · L’Issue : le meilleur prompt qui soit

| 5 min | Après les rails | `.github/skills/redaction-issue/SKILL.md`, une Issue sur votre fork |

## Objectif

Écrire une Issue dont **chaque critère d’acceptation deviendra un test** : c’est elle, et non votre prompt, qui dira à vos agents quand c’est fini.

## Point de départ

- La fiche de votre fonctionnalité (S, M ou L), page « Fonctionnalités ».
- Le squelette de la skill `redaction-issue` (annexe A).

## Étapes

1. Créez la branche de travail : `git switch -c feat/<slug>` (le ruleset interdit désormais d’écrire dans `main`).
2. Créez `.github/skills/redaction-issue/SKILL.md` à partir du squelette.
3. Rôle **Agent** : « Rédige l’Issue de la fonctionnalité <nom> avec la skill redaction-issue », et collez la fiche.
4. La skill s’arrête avant de créer quoi que ce soit : relisez. Chaque critère se vérifie-t-il par une requête HTTP ? Y a-t-il un négatif, un de sécurité, un hors périmètre ?
5. Si besoin : `gh label create feature --color 0A62D0` et `gh label create ai-assisted --color 7442E0`.
6. Validez : l’agent lance `gh issue create --title "…" --body-file issue.md --label feature`. Notez le numéro **#n**.

## Indices

1. Format **Étant donné / Quand / Alors** : un critère, un comportement observable (statut HTTP, corps de réponse).
2. Le négatif dit ce qui doit être refusé : 400, 403, 404 ou 409, et dans quel cas.
3. Le critère de sécurité dit qui n’a pas le droit, et quelle entrée hostile est neutralisée.
4. Le « Hors périmètre » protège votre temps : ce qui y est écrit, aucun agent ne le fera.

## Livrable

- Issue #n créée sur **votre** fork, label `feature`
- Au moins 3 critères numérotés : un nominal, un négatif, un de sécurité
- Une section « Hors périmètre »
- `issue.md` supprimé ou ignoré : il n’a rien à faire dans la PR

## Pièges à observer

- L’Issue part sur le dépôt d’origine : `gh repo set-default` oublié. Fermez-la et recommencez.
- Issues désactivées sur un fork : **Settings › General › Features › Issues**.
- Des critères vagues (« doit être performant », « gérer les erreurs ») : intestables, donc invérifiables à la revue.

## Coincé ?

- Reprenez les critères de la fiche fonctionnalité et ajoutez-en un de votre cru.
- `gh issue create` refusé ? Créez l’Issue sur github.com et collez le texte : la skill a fait l’essentiel.
