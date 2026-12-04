# Ejemplos de configuración

Todos apuntan a `https://comovaespana.es/mcp`, sin autenticación.

| Fichero | Programa | Dónde va |
|---|---|---|
| [`cursor.json`](cursor.json) | Cursor | `~/.cursor/mcp.json` (o `.cursor/mcp.json` en el proyecto) |
| [`vscode.json`](vscode.json) | VS Code (GitHub Copilot) | `.vscode/mcp.json` |
| [`windsurf.json`](windsurf.json) | Windsurf | `~/.codeium/windsurf/mcp_config.json` |
| [`gemini-cli.json`](gemini-cli.json) | Gemini CLI | `~/.gemini/settings.json` |
| [`codex.toml`](codex.toml) | OpenAI Codex CLI | `~/.codex/config.toml` |
| [`claude-desktop-mcp-remote.json`](claude-desktop-mcp-remote.json) | Clientes que solo admiten servidores locales (stdio) | Su fichero de configuración; usa el puente [`mcp-remote`](https://www.npmjs.com/package/mcp-remote) y necesita Node.js |
| [`probar.sh`](probar.sh) | Terminal | Prueba con `curl`, sin asistente |

En Claude (web, escritorio y móvil), ChatGPT y Gemini no hace falta ningún fichero: se añade como conector personalizado. Los pasos están en el [README principal](../README.md#cómo-se-conecta).

Claude Code:

```bash
claude mcp add --transport http como-va-espana https://comovaespana.es/mcp
```
