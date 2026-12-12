# Annexe D · L’examen GH-300 en une page

## Les six domaines (compétences au 7 août 2026)

| Domaine | Poids | Module |
|---|---|---|
| Utiliser les fonctionnalités de Copilot | 25–30 % | 3 |
| Utiliser Copilot de façon responsable | 15–20 % | 1 |
| Données et architecture | 10–15 % | 2 |
| Prompt engineering et contexte | 10–15 % | 4 |
| Productivité : code, tests, sécurité | 10–15 % | 5 |
| Confidentialité, exclusions, garde-fous | 10–15 % | 6 |

## Le format

- 100 minutes, surveillé (Pearson VUE), en ligne ou en centre.
- Score de 700 sur 1 000 pour réussir.
- Anglais, espagnol, portugais (Brésil), coréen, japonais : demandez **30 minutes de plus** si l’anglais vous ralentit.
- Surtout des fonctions disponibles (GA) ; la préversion seulement si elle est très utilisée.
- Valable un an, renouvellement gratuit en ligne.

<!-- col -->

## Le vocabulaire qui piège

| Dans une question | À comprendre |
|---|---|
| Copilot Individual | l’ancien nom de **Copilot Pro** |
| `gh copilot suggest / explain` | l’ancienne extension, remplacée par **Copilot CLI** |
| Copilot Edits, mode Edit | modifications multi-fichiers, aujourd’hui portées par l’**Agent** |
| Knowledge bases | remplacées par **Copilot Spaces** |
| Proxy filtering | les filtres **avant** le modèle |
| Post-processing | les contrôles **après** : toxicité, failles, code public |
| Duplication detection, public code filter | le filtre « suggestions correspondant au code public » |
| Code referencing | la référence (dépôt, licence) d’une suggestion autorisée |
| Hardcoded credentials | un secret écrit dans le code |
| Automation bias | trop faire confiance à l’IA |

## Les réponses qui reviennent

- Responsable du code déployé : **le développeur et son organisation**.
- Plus de contexte que la fenêtre : **troncature ou résumé**.
- Business et Enterprise : **pas d’entraînement** sur vos données.
- Exclusions : **Business et Enterprise**, jusqu’à **30 minutes**, **pas** en mode Agent ni dans le CLI.
- Retirer l’accès : **retirer le siège** dans l’organisation.
