# Annexe A · Le fichier mcp.json, étape par étape

### 1a · GitHub, lecture seule (étape 1)

```json
{
  "servers": {
    "github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/",
      "headers": {
        "X-MCP-Toolsets": "context,repos,issues,pull_requests",
        "X-MCP-Readonly": "true"
      }
    }
  }
}
```

### 1b · GitHub, écriture (étape 1, point 5)

Supprimez la ligne `"X-MCP-Readonly": "true"` (et la virgule qui la précède), puis **Restart**.

### Variante : une URL par toolset

Chaque toolset a aussi sa propre URL, et `/readonly` en fin d’URL restreint à la lecture :

```
https://api.githubcopilot.com/mcp/x/issues
https://api.githubcopilot.com/mcp/x/issues/readonly
https://api.githubcopilot.com/mcp/readonly
```

<!-- col -->

### 2 · Stitch (étape 2), ajouté au même fichier

```json
{
  "inputs": [
    {
      "id": "stitch-key",
      "type": "promptString",
      "description": "Clé API Google Stitch",
      "password": true
    }
  ],
  "servers": {
    "github": { "…": "inchangé" },
    "stitch": {
      "type": "http",
      "url": "https://stitch.googleapis.com/mcp",
      "headers": { "X-Goog-Api-Key": "${input:stitch-key}" }
    }
  }
}
```

### 4 · Playwright (étape 4), dans `servers`

```json
"playwright": {
  "type": "stdio",
  "command": "npx",
  "args": ["@playwright/mcp@latest", "--isolated"]
}
```

Options utiles : `--headless` (sans fenêtre), `--browser msedge` (Edge installé), `--caps testing` (outils d’assertion), `--output-dir design/captures`.

**Vérifié le 15 décembre 2026** : `@playwright/mcp` 0.0.87, serveur GitHub distant et ses en-têtes `X-MCP-Toolsets`, `X-MCP-Readonly`, serveur Stitch `stitch.googleapis.com/mcp` et son en-tête `X-Goog-Api-Key`.
