---
name: description-pr
description: Rédiger la description d’une pull request de SalleLibre à partir de l’Issue, des commits et des tests. À utiliser pour « décris la PR », « prépare la PR ».
---
# Décrire une PR

1. Lis l’Issue (`gh issue view <n>`), `git log main..HEAD` et `git diff main --stat`.
2. Écris `pr.md` :
   - « Closes #<n> » en première ligne ;
   - Ce qui change : une ligne par lot ;
   - Critère → test : un tableau, une ligne par critère de l’Issue, avec le nom exact du test ;
   - Preuves : tests ajoutés, couverture, rapport de l’Auditeur ;
   - À relire en premier : les fichiers de tests, puis le domaine ;
   - Risques restants et Issues de suivi ;
   - « Assisté par des agents Copilot, pattern <X> ».
3. N’invente aucun chiffre : chaque preuve vient d’une commande lancée dans cette session.
4. ARRÊTE-TOI : je relis `pr.md` avant `gh pr create`.
