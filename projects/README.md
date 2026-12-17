# projects/

Every website, app or MCP server lives in its **own folder** here.

| Folder | What | Created by |
|--------|------|-----------|
| `01-website/` | Starter static website (template for `/new-website`) | Included |
| `02-guestbook/` | Guestbook app | You, in [tutorial 2](../docs/02-web-app.md) |
| `03-mcp-server/` | MCP server | You, in [tutorial 3](../docs/03-mcp-server.md) |
| `03b-auth-server/` | Login (OAuth) server for the MCP server | You, in [tutorial 3b](../docs/03b-mcp-oauth.md) |
| `04-tunnel/` | Example tunnel config files | Included |
| *anything else* | **Your own projects** | `/new-website`, `/new-app`, `/new-mcp` |

Each project folder has a `package.json` with two shortcuts:

- `npm run dev` previews it on your computer (**Terminal → Run Task… → ▶ Run a project locally**)
- `npm run deploy` publishes it to Cloudflare (**Terminal → Run Task… → 🚀 Deploy a project**), or use the deploy skill in your AI: `/deploy <folder>` (Codex: `$deploy <folder>`)
