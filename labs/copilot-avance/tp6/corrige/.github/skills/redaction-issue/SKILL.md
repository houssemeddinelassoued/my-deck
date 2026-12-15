---
name: redaction-issue
description: Transformer une idée de fonctionnalité de SalleLibre en Issue GitHub prête pour des agents. À utiliser pour « rédige l’Issue », « écris le ticket », « la user story ».
---
# Rédiger une Issue

1. Lis `PLAN.md`, `.github/copilot-instructions.md` et le code concerné.
2. Écris `issue.md` :
   - titre court, au présent ;
   - contexte (2 lignes) et user story ;
   - critères d’acceptation numérotés, Étant donné / Quand / Alors, chacun vérifiable par une requête HTTP : au moins un nominal, un **négatif** (400, 403, 404 ou 409) et un **de sécurité** (droits ou entrée hostile) ;
   - Hors périmètre ;
   - Questions (« ? »), jamais tranchées par toi.
3. ARRÊTE-TOI : je relis `issue.md`.
4. Après mon accord : `gh issue create --title "…" --body-file issue.md --label feature`, puis donne le numéro.
