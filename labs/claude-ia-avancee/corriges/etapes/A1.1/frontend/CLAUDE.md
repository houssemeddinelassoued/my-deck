# Frontend Guichet (TypeScript)

- Sources dans `src/`, compilées par tsc vers `dist/` (`node guichet.mjs front`) : ne modifie jamais `dist/` à la main.
- Mode strict, pas de `any`. Imports relatifs avec l’extension `.js` : `import { echapper } from './format.js'`.
- Aucune dépendance à l’exécution : DOM standard et `fetch` vers l’API du backend.
- Tout texte venu de l’API passe par `echapper()` avant `innerHTML` ; préfère `textContent`.
- La logique pure va dans des modules testables (`format.ts`, `requetes.ts`, `colonnes.ts`) ; `app.ts` ne fait que brancher le DOM.
- Tests : `frontend/test/*.test.mjs` (JavaScript, `node --test` sur `dist/`), lancés par `node guichet.mjs tests`.
