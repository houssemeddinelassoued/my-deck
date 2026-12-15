# Phase 5 · La PR : la CI prouve, Copilot relit en premier

| 5 min | Branche poussée | `.github/skills/description-pr/SKILL.md`, une PR liée à l’Issue, CI verte, revue Copilot triée |

## Objectif

Ouvrir une PR **qui se relit** : liée à l’Issue, décrite avec ses preuves, verte en CI, et dont chaque commentaire de revue automatique a reçu une décision.

## Point de départ

- Votre branche avec ses commits de lots, le squelette de la skill `description-pr` (annexe A).

## Étapes

1. Créez `.github/skills/description-pr/SKILL.md` à partir du squelette, commit `chore : skill description-pr`.
2. « Prépare la description de la PR avec la skill description-pr. » Relisez : `Closes #n`, lots, preuves, ce qu’il faut relire en premier, risques restants.
3. `git push -u origin HEAD`, puis `gh pr create --base main --title "feat(#n) : …" --body-file pr.md --label ai-assisted`.
4. `gh pr checks --watch`. Rouge ? `gh run view --log-failed`, corrigez par un nouveau commit.
5. Revue Copilot : demandée par le ruleset, sinon **Reviewers › Copilot**. Pour chaque commentaire : **appliquer** (commit qui le cite) ou **refuser** (réponse avec la raison), puis **Resolve conversation**.

## Indices

1. Copilot relit avec les instructions du dépôt : `security.instructions.md` s’applique à `src/services/`. Ses commentaires les citent-ils ?
2. Revue Copilot absente de votre offre ? Éventail local : Auditeur, Testeur et Architecte **en parallèle** sur `git diff main`, synthèse publiée avec `gh pr comment --body-file revue.md`.
3. Un commentaire juste mais hors périmètre : refusez-le et ouvrez une Issue de suivi (`gh issue create`).

## Livrable

- PR vers **votre** `main`, `Closes #n`, label `ai-assisted`
- Statut `verifier` vert
- Chaque commentaire de revue : appliqué ou refusé avec une raison, conversation résolue
- `pr.md` absent de la PR

## Pièges à observer

- La PR s’ouvre vers le dépôt d’origine : `--base main` et `gh repo set-default`.
- Tout appliquer sans lire : la revue Copilot se trompe aussi, et elle ne connaît pas votre Issue.
- Relancer la CI jusqu’au vert : un test instable est un bug à signaler, pas un hasard.

## Coincé ?

- CI rouge sur la couverture : demandez au Testeur les tests des critères manquants, jamais un seuil plus bas.
- `gh pr create` refusé : poussez la branche, puis **Compare & pull request** sur github.com, et collez `pr.md`.
