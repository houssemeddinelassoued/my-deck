# Annexe D · Dépannage

### Le serveur ne démarre pas

| Symptôme | Cause probable | Que faire |
|---|---|---|
| Aucun bouton Start au-dessus du serveur | JSON invalide (virgule) | les erreurs du fichier s’affichent en rouge : corrigez |
| « MCP servers are disabled by your organization » | stratégie Copilot Business ou Enterprise | demandez l’activation de « MCP servers in Copilot » ; en attendant, interfaces web (voir « Coincé ? ») |
| `github` en erreur 401 | session GitHub expirée ou mauvais compte | Accounts › GitHub › Sign out, puis Restart |
| `stitch` en erreur 401 ou 403 | clé mal copiée, ou révoquée | voir « Changer la clé Stitch » |
| `playwright` : `npx` ne répond pas | proxy d’entreprise, pas de Node | `MCP: Show Output` ; `node -v` doit donner 22 ou plus |
| Démarré, mais 0 outil | en-tête `X-MCP-Tools` invalide, toolset inconnu | relisez l’en-tête, Restart |

### Le serveur démarre, mais l’agent ne l’utilise pas

- Le Chat est en mode **Ask** ou **Edit** : passez en **Agent**.
- L’outil est décoché dans Configure Tools.
- Le prompt est trop vague : nommez le serveur (« avec l’outil GitHub ») ou l’outil.
- Trop d’outils cochés : le modèle hésite entre deux outils proches. Décochez.

### Changer la clé Stitch

La valeur d’un `input` est mémorisée par VS Code. Pour la ressaisir : `MCP: List Servers` › `stitch` › arrêtez-le ; dans `mcp.json`, changez l’`id` de l’`input` (par exemple `stitch-key-2`) aux deux endroits, puis Start : VS Code redemande la clé. Révoquez l’ancienne dans Stitch.

<!-- col -->

### SalleLibre

| Symptôme | Que faire |
|---|---|
| `JWT_SECRET est requis (16 caractères minimum)` | relancez avec le bloc T1 (annexe B) |
| L’écran renvoie `{"message":"Route introuvable"}` | `express.static` après le 404 : remontez-le dans `createApp` |
| `401` sur la recherche | le jeton n’est pas envoyé : `Authorization: Bearer …` |
| `400` sur la recherche | dates sans fuseau : utilisez `toISOString()` |
| Aucune salle libre | `DEMO=1` absent, ou les salles ne sont pas créées : relisez le journal du serveur |
| `EADDRINUSE :3000` | un autre serveur tourne : fermez-le, ou `PORT=3001` |

### Git et GitHub

- **Issues désactivées sur le fork** : Settings › General › Features › Issues.
- **L’Issue ou la PR partent sur le dépôt d’origine** : `owner` mal deviné ; refusez l’appel et nommez votre fork. Côté terminal : `gh repo set-default <moi>/SalleLibre`.
- **La PR n’est pas liée** : `Closes #n` doit être dans le corps.

### Le journal, toujours

`MCP: Show Output` (ou `MCP: List Servers` › serveur › Show Output) montre la connexion, l’authentification et chaque erreur. C’est le premier réflexe, avant de modifier quoi que ce soit.

### Pour aller plus loin

- Spécification MCP : `modelcontextprotocol.io`
- GitHub MCP : `github.com/github/github-mcp-server` (docs/remote-server.md)
- Playwright MCP : `github.com/microsoft/playwright-mcp`
- Stitch : `stitch.withgoogle.com` (Docs › MCP)
