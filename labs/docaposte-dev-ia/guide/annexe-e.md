# Annexe E · Check-lists : avant merge, avant de passer au lab suivant

## La checklist avant le merge (8 points)

- ☐ Ça **compile** : lint et typage stricts.
- ☐ **Tests au vert**, y compris les limites et les erreurs.
- ☐ **Je comprends chaque ligne.**
- ☐ **Aucune dépendance inconnue.**
- ☐ **Aucun secret** ni donnée réelle.
- ☐ Entrées **validées**, sorties **encodées**.
- ☐ **Licences** vérifiées.
- ☐ **Conforme** aux conventions et aux ADR.

En dessous de **six**, pas de merge. Les points 1, 2, 4 et 6 peuvent s’automatiser en CI, avec des hooks et des analyses ; les autres restent humains.

## Après chaque lab

- ☐ Le critère de fin a été **prouvé** par une commande, pas par une impression.
- ☐ J’ai relu le **diff** (les tests d’abord).
- ☐ J’ai **committé** (un lot, un commit).
- ☐ J’ai gardé le **prompt** qui a marché.
- ☐ Le fichier est dans le **dépôt**, pas dans mon profil.

<!-- col -->

## Votre dépôt est prêt quand…

- ☐ `PRODUCT.md`, `docs/mvp.md` et trois ADR existent.
- ☐ `copilot-instructions.md` fait **moins de 60 lignes**.
- ☐ Trois fichiers d’instructions ciblées, avec un `applyTo` précis.
- ☐ Deux skills qui se déclenchent **sans être nommés**.
- ☐ Quatre agents spécialisés et un `feature-lead` qui n’écrit que dans `docs/reports/`.
- ☐ Un hook de lint et de formatage, sous Windows et Linux.
- ☐ `npm test` et `npm run test:e2e` passent.
- ☐ Le workflow bloque la publication si un test échoue.
- ☐ L’URL publique s’ouvre sur votre téléphone, installe l’application et la recharge hors ligne.

## Les commandes de la formation

```
npm run dev        # lancer en local
npm test           # tests unitaires
npm run lint       # qualité du code
npm run build      # construire dist/
npm run test:e2e   # tests Playwright
git add -A && git commit -m "lot 1 : règles de dates"
```

## Et lundi ?

Choisissez **un** projet réel. Écrivez son `copilot-instructions.md` en moins de 60 lignes, puis une skill pour une tâche que vous répétez. Mesurez le temps avant et après.
