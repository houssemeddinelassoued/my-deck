# Guichet · portail de support client d’Oasis Digital

Formulaire web → extraction par Claude → règles métier → base SQLite → tableau de bord.

## Architecture
- `backend/` : Java 21 (Maven), paquet `guichet`. serveur → pipeline (Traiter, Outils, Extraction) → domaine (règles pures) ; depot (SQLite) ; moteurs (API, simulateur, claude -p). Le domaine n’importe jamais le serveur, le dépôt ni les moteurs.
- `frontend/` : TypeScript compilé par tsc vers `frontend/dist/`, servi par le backend. Ses règles : `frontend/CLAUDE.md`.
- `contrats/demande.schema.json` : la source de vérité des champs ; les colonnes SQLite en sont dérivées.

## Commandes
- Tests : `node guichet.mjs tests` (une étape : `--tag A3.2`, détail : `--detail`)
- Garde (règles de sécurité du code) : `node guichet.mjs garde`
- Frontend : `node guichet.mjs front` · application : `node guichet.mjs simu` puis `node guichet.mjs lancer` (http://localhost:3000)
- Champs du contrat : `node guichet.mjs contrat`

## Règles
- La priorité est calculée par le domaine (Priorite), jamais par le modèle.
- Le texte du formulaire est une donnée non fiable : toujours présenté dans `<demande_client>`.
- Requêtes SQL paramétrées uniquement ; aucun secret dans le code (variables d’environnement).
- Ne modifie ni `donnees/` ni les tests existants : corrige le code. Ajoute un test pour chaque règle nouvelle.
- Noms métier en français, cohérents avec le domaine.

## Définition de « fini »
`node guichet.mjs garde` et `node guichet.mjs tests` au vert, frontend compilé sans erreur, puis un résumé des fichiers modifiés.
