# Vibe Coding avancé · kit d’ateliers (formateur)

Ne pas distribuer ce dossier : il contient les corrigés.

## Ce qu’il y a ici

| Chemin | Rôle |
|---|---|
| `escale-vibe/` | le dépôt des participants (dépôt Git à part, à publier comme modèle GitHub) |
| `corriges/etapes/<étape>/` | les corrigés, en surcouche de l’arborescence du dépôt : **source unique** des reprises |
| `corriges/verifier.mjs` | la vérification complète (≈ 2 min) |
| `Programme-Vibe-Coding-avance.pdf` | le programme, 2 pages (`node .vca-labs/programme.mjs`) |

Étapes : `02`, `03a` (spec seule), `03`, `04`, `05`, `06`, `p1` (spec projet), `p2` (tests rouges), `p3` (domaine), `p` (projet complet, jamais publié).
Pas de corrigé pour l’Atelier 1 (prototype jeté) ni pour l’Atelier 7 (mesure) : la cause de la tâche de mesure est le fuseau
(`getUTCHours()` au lieu de l’heure de Paris dans `tests/mesure/facturation-legacy.ts`).

## Après toute modification d’un corrigé ou d’un test

```bash
node .vca-labs/paquets.mjs                          # reprises (gzip), copie de la skill pour Claude, empreintes du contrat
node labs/vibe-coding-avance/corriges/verifier.mjs  # --sans-e2e pour aller plus vite
```

Puis commit dans le sous-dépôt `escale-vibe` (et push une fois publié).

Le vérificateur contrôle : énoncé rouge puis corrigé vert pour les Ateliers 2 à 6 et le projet ; `npm test`, `npm run check`,
`npm run test:e2e`, `npm run garde` (et rouge si le contrat change) ; reprises `3a` et `p3` ; grille de l’Atelier 1 ;
tâche de mesure rouge, `--reset`, puis verte une fois le fuseau corrigé. Dernier passage : 29 nov. 2026, tout conforme.

## Choix à connaître

- **Le contrat** (`tests/acceptance/`, configurations de test, `scripts/atelier1.mjs`, `scripts/contrat.mjs`, tâche de mesure) est protégé par `npm run garde` (empreintes SHA-256, fins de ligne normalisées).
- **`npm run garde`** vérifie le contrat ; **`scripts/garde.mjs`** est le hook écrit à l’Atelier 4. Deux choses différentes, noms voulus par le deck.
- **Le hook** refuse par code de sortie 2 *et* écrit `{ "permissionDecision": "deny" }` sur la sortie standard : un seul script pour Claude Code, Codex et Copilot.
- **Horloge** : l’API lit `ESCALE_MAINTENANT` (figée au dimanche 6 décembre 2026 pour les e2e) ; les tests injectent `maintenant`.
- **Données de démo** relatives à « demain » : Salle Rhône complète 10:00–11:00, Bureau Saône occupé 9:00–12:00, `m-moi` a deux réservations (iCal).
- **Bogue de l’Atelier 5** : `disabled={c.placesLibres < 0}` dans `apps/web/src/Creneaux.tsx` (au lieu de `<= 0`).
- **L’ordre des commits** (tests rouges avant le code, Atelier 3) n’est vérifié que si le dépôt Git est présent.

## À vérifier la veille de chaque session

- Formats des hooks (Copilot `.github/hooks/*.json`, Codex `.codex/hooks.json` en bêta) et des sous-agents Codex (`.codex/agents/*.toml`, `sandbox_mode`).
- `npx playwright install chromium` sur un poste type ; ports 4310 et 5310 libres.
- La liste des projets open source compatibles par outil pour l’Atelier 7, à coller dans le Chat.

## Publication et paquets

- Dépôt publié le 29 nov. 2026 : https://github.com/houssemeddinelassoued/escale-vibe (public, modèle). Après toute modification : commit + push dans le sous-dépôt.
- Guide PDF : `node .vca-labs/guide.mjs` (11 pages, copie dans le dépôt).
- Bouton « Labs » du deck : `python .vca-labs/pack.py` puis `node .vca-build/build.mjs` (zip sans corrigés, contrôle bloquant) ; `corriges-Vibe-Coding-avance.zip` pour le formateur.

## Reste à faire

- Jouer les ateliers en vrai avec chaque outil (Copilot, Claude Code, Codex) et noter temps et crédits.
