---
name: livrer
description: Livre une évolution du dépôt Guichet de bout en bout (plan, implémentation, tests, garde, relecture sécurité, commit). À lancer par /livrer suivi de la demande.
disable-model-invocation: true
---

# Livrer une évolution

Demande : $ARGUMENTS

1. **Plan** : liste les fichiers à modifier (`backend/`, `frontend/`, `contrats/`) et les tests à ajouter. Attends mon accord avant de coder.
2. **Implémentation** : suis CLAUDE.md et les skills du projet (ajouter-champ pour un nouveau champ).
3. **Vérification** : `node guichet.mjs garde` puis `node guichet.mjs tests`. Corrige jusqu’au vert, trois tentatives au plus ; au-delà, arrête-toi et explique ce qui bloque.
4. **Relecture** : délègue au sous-agent relecteur-securite ; corrige les constats fondés, explique ceux que tu écartes.
5. **Bilan** : fichiers modifiés, tests ajoutés, constats du relecteur, puis le message de commit proposé. `git commit` me demandera confirmation.
