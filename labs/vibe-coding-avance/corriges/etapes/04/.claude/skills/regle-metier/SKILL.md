---
name: regle-metier
description: Ajouter ou modifier une règle métier d’Escale (réservation, capacité, horaires, tarif, liste d’attente). À utiliser avant d’écrire du code dans packages/domain, dès qu’une demande change le comportement métier.
---

# Règle métier d’Escale

Une règle métier se livre en quatre temps. Ne saute aucune étape, et attends l’accord de l’humain entre chacune.

1. **Spec** : crée `specs/<sujet>/spec.md` depuis [gabarit-spec.md](gabarit-spec.md). Critères au format Étant donné / Quand / Alors.
2. **Questions** : liste tes questions sur la spec (bornes, fuseau, annulations, capacité). N’écris pas de code. L’humain tranche ; reporte les réponses dans « Questions tranchées ».
3. **Rouge** : un test unitaire par critère, à côté du code (`*.test.ts`). Ils doivent échouer pour la bonne raison. Commit `test: <sujet> (rouge)`.
4. **Vert** : implémente tâche par tâche (`specs/<sujet>/tasks.md`), sans jamais modifier un test existant. `npm test -w packages/domain` après chaque fichier.

## Rappels

- Le temps : uniquement via `packages/domain/src/time.ts`.
- L’heure courante est un paramètre (`maintenant`), jamais lue dans le domaine.
- Argent en centimes entiers.
- Fini = tests verts + `npm run check` + `npm run garde` + résumé du diff.
