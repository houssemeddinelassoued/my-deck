# Annexe C · Dépannage : symptôme, cause, remède

| Symptôme | Cause probable | Remède |
|---|---|---|
| L’agent reste **bloqué** sur un terminal | l’outil de création pose une question au clavier | `Ctrl+C`, relancer avec des commandes non interactives (`--yes`) |
| **Page blanche** sur GitHub Pages | `base` de Vite ne correspond pas au nom du dépôt | régler `base: '/frigomalin/'`, reconstruire |
| **404** en rafraîchissant `/recettes` | Pages ne réécrit pas les URL | suivre l’ADR de routage : hash ou repli `404.html` |
| Le workflow est vert mais **rien n’est publié** | source de Pages non passée sur GitHub Actions | Settings → Pages → Source : GitHub Actions |
| Le **skill ne se charge pas** | description vague ou sans le QUAND | réécrire avec les mots de votre demande ; l’appeler à la main pour tester |
| L’**agent n’apparaît pas** | mauvais dossier, extension ou en-tête | `.github/agents/*.agent.md`, trois tirets |
| Une règle ciblée **ne s’applique jamais** | `applyTo` mal orthographié | corriger le motif ; vérifier dans les Références |
| Une règle ciblée se charge **partout** | `applyTo: "**"` | resserrer le motif |
| Copilot **ignore** mes instructions | fichier trop long ou contradictoire | < 60 lignes, chaque ligne vérifiable, un seul fichier global |
| **Serveur MCP** indisponible | désactivé par défaut en Business ou Enterprise | demander l’activation à votre administrateur |
| **Mermaid** ne s’affiche pas | syntaxe invalide | demander à Copilot de corriger, libellés entre guillemets |
| Le **hook ne se déclenche pas** | `matcher` ne correspond à aucun outil | vérifier le nom de l’outil dans les journaux de debug |
| Le hook ne fait rien sous **Windows** | seule la commande `bash` est fournie | ajouter la commande `powershell` |
| Les tests **échouent le soir** | vraie date du jour dans les tests | figer la date (`vi.setSystemTime`, `page.clock`) |
| Test E2E **instable** | attente fixe ou sélecteur CSS fragile | `getByRole`, pas de `waitForTimeout`, base vidée avant chaque test |
| Les tests **appellent Internet** | `fetch` non simulé | simuler `fetch` dans les tests |
| L’**agent modifie mes tests** | rien ne l’interdit | l’écrire dans l’agent et dans le prompt ; relire le diff des tests d’abord |
| Une **fonction de date** casse près de minuit | fuseau (UTC contre Paris) | recevoir `today` en paramètre, tester Europe/Paris et UTC |
| Le **service worker** ne marche pas sur Pages | il ignore le chemin `/frigomalin/` | déclarer le bon chemin de base et de portée |
| **Lecture d’un `.env`** malgré l’exclusion | l’exclusion n’est pas appliquée en mode Agent | consigne d’interdiction + `.gitignore` + hook + revue |
| La **session devient lente** et chère | contexte trop gros | nouvelle session (`Ctrl+N`), `/compact`, fichiers nommés avec `#` |
