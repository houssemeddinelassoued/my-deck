# Annexe B · Les prompts à copier

### Étape 1 · GitHub

**P1 (lire)** — Avec les outils GitHub, sur mon fork `<moi>/SalleLibre` : liste les Issues ouvertes, puis résume le dernier commit de `main`. Montre-moi quels outils tu as appelés.

**P2 (écrire)** — Avec l’outil GitHub, crée sur `<moi>/SalleLibre` l’Issue « Écran Trouver une salle libre ». Contexte : l’API n’a pas d’écran ; routes dans `openapi.yaml`. Corps : le besoin en deux phrases, puis 4 à 6 critères d’acceptation testables dans un navigateur (connexion, recherche par date, heure, durée et capacité, réservation, créneau déjà pris, aucun résultat, accessibilité : chaque champ a un libellé). Montre-moi le corps avant de créer.

### Étape 2 · Stitch

**P3 (lire)** — Avec les outils Stitch, liste mes projets.

**P4 (écrire)** — Lis l’Issue #n de `<moi>/SalleLibre` avec GitHub. Puis, avec Stitch, crée le projet « SalleLibre » et génère un écran **desktop** qui couvre ses critères : connexion, formulaire de recherche (date, heure, durée, capacité), liste des salles libres avec un bouton Réserver, zone de message d’erreur, liste « Mes réservations ». Libellés visibles au-dessus des champs, en français.

**P4-bis (sans Stitch)** — Lis l’Issue #n. Écris une maquette HTML statique de l’écran dans `design/stitch/trouver-une-salle.html`, sans JavaScript.

**P5** — Récupère l’écran généré avec Stitch. Télécharge son HTML dans `design/stitch/trouver-une-salle.html` et sa capture dans `design/stitch/trouver-une-salle.png` avec `curl`.

### Étape 3 · L’écran

**P6** — À partir de `design/stitch/trouver-une-salle.html` et de l’Issue #n, crée `public/index.html` et `public/app.js` : HTML et JavaScript sans framework ni dépendance, appels à `/api` décrits dans `openapi.yaml`. Garde la mise en page de la maquette. Sers `public/` avec `express.static` dans `createApp`, avant le 404. Ne modifie aucun test.

<!-- col -->

**P7** — Dans `src/server.ts`, si `DEMO=1`, crée trois salles de démonstration au démarrage (noms, capacités 4, 8, 12, équipements) avec l’administrateur amorcé. Aucun mot de passe en dur.

**T1 · Lancer le serveur** (terminal dédié, valeurs locales, jamais commitées)

```
# PowerShell
$env:JWT_SECRET="tp7-local-0123456789"; $env:ADMIN_NAME="admin"
$env:ADMIN_PASSWORD="motdepasse-tp7"; $env:DEMO="1"
npx tsx src/server.ts
# bash
JWT_SECRET=tp7-local-0123456789 ADMIN_NAME=admin \
ADMIN_PASSWORD=motdepasse-tp7 DEMO=1 npx tsx src/server.ts
```

### Étape 4 · Playwright

**P8 (lire)** — Avec Playwright, ouvre `http://localhost:3000` et décris l’arbre d’accessibilité : rôles, noms, champs sans nom.

**P9** — Avec Playwright, vérifie un par un les critères de l’Issue #n : connecte-toi (admin), cherche une salle demain à 10:00 pour 1 h et 4 personnes, réserve, puis réserve à nouveau le même créneau. Lis la console et les requêtes réseau. Rends un tableau : critère, OK ou KO, preuve. Capture dans `design/captures/parcours.png`. Ne modifie aucun fichier.

**P10** — Corrige le défaut « … » dans `public/`, sans toucher aux critères ni aux tests. Puis rejoue le parcours avec Playwright.

**P11 (bonus)** — À partir du code Playwright renvoyé par tes actions, écris `tests/e2e/trouver-une-salle.spec.ts` (sélecteurs `getByRole` ou `getByLabel`).

### Étape 5 · GitHub

**P12** — Avec GitHub, ouvre une PR de `tp7-ecran-recherche` vers `main` sur `<moi>/SalleLibre` : titre court, corps avec `Closes #n`, ce qui a été fait, le tableau des critères de l’étape 4, la capture `design/captures/parcours.png`, la dette (CDN de la maquette). Montre-moi le corps avant.

**P13** — Ajoute sur l’Issue #n un commentaire : lien de la PR, défaut trouvé par Playwright, correction.
