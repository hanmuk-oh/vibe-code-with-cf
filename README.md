# Vibe Code with Cloudflare

Build and publish **your own websites, apps, and AI tools** on Cloudflare, **without being a
programmer**. You describe what you want to an AI assistant (Claude) inside VS Code, it writes the
code, and you check the result and publish it.

✅ Works on **Windows** (Mac/Linux too) · ✅ Free Cloudflare plan · ✅ No coding experience needed

> Last checked against Cloudflare docs: **2026-12-18**. Uses Cloudflare's new **`cf` CLI** (1.0).

## 🚀 Start here

1. Follow **[0 · Prerequisites & setup](docs/00-setup.md)**. It installs everything (Cloudflare
   account, Node.js, Git, VS Code, Claude Code, `cf`, Wrangler, `cloudflared`). About 30–45 min, once.
2. Open this folder in **VS Code** and click **Install** on the recommended extensions.
3. Open the **Claude** panel and type `/check-setup`.
4. Do the tutorials in order, then build your own.

## 📚 The course

| # | Tutorial | You will end up with | Time |
|---|----------|----------------------|------|
| 0 | [Prerequisites & setup](docs/00-setup.md) | A ready computer | 30–45 min |
| 1 | [Build a website & put it online](docs/01-static-website.md) | Your site at `yourname.workers.dev` (+ your own domain) | 30 min |
| 2 | [Build a web application](docs/02-web-app.md) | A guestbook that saves messages in a database | 1–2 h |
| 3 | [Build an MCP server](docs/03-mcp-server.md) | Your own tools that Claude can use | 1 h |
| 3b | [Add a login (OAuth) to your MCP server](docs/03b-mcp-oauth.md) | Only you can use it, from Claude, ChatGPT, Grok… | 1–2 h |
| 4 | [Tunnel to a server at home](docs/04-tunnel-home-server.md) | `ha.yourdomain.com` → a machine in your house, with a login | 1 h |
| 5 | [Where to go next](docs/05-next-steps.md) | Ideas & building blocks | — |
| 6 | **[Build your own](docs/06-build-your-own.md)** | **Your idea, live on the internet** | ∞ |

## ⚡ Shortcuts (type in the Claude panel)

| Command | What it does |
|---------|--------------|
| `/check-setup` | Checks your computer has everything, explains fixes |
| `/new-website <idea>` | Creates your own website in `projects/` |
| `/new-app <idea>` | Creates your own web app (with a database if needed) |
| `/new-mcp <idea>` | Creates your own MCP server (tools for Claude) |
| `/add-oauth <folder>` | Adds a login to an MCP server so only allowed people can use it |
| `/deploy <folder>` | Publishes a project safely, asking before anything goes live |

Without Claude: **Terminal → Run Task…** → *Run a project locally*, *Deploy a project*, *Log in to Cloudflare*, *Check my setup*.

## 🔁 How vibe coding works

```
 ┌─► 1. DESCRIBE  — tell Claude what you want, in plain words
 │   2. BUILD     — Claude writes or changes the code
 │   3. LOOK      — preview it on your computer
 │   4. CHECK     — something wrong? say so, or paste the error / a screenshot
 └── 5. PUBLISH   — /deploy, and it's live
```

Five rules (Claude follows them too; see [CLAUDE.md](CLAUDE.md)):

1. **One change at a time.** Look at the result before asking for the next.
2. **Commit when it works**, so you can always go back.
3. **Never paste passwords/keys into the chat or code.**
4. **Read before you approve** anything that goes live (deploys, DNS, deleting).
5. **Claude checks live Cloudflare docs** (via the included [`.mcp.json`](.mcp.json)) instead of guessing.

## 🗂️ What's in this folder

```
.
├── README.md            ← you are here
├── CLAUDE.md            ← rules for the AI in this folder
├── .mcp.json            ← connects Claude to Cloudflare's live documentation
├── .claude/commands/    ← the /shortcuts above
├── .vscode/             ← VS Code settings, extensions & one-click tasks
├── docs/                ← the tutorials
└── projects/            ← tutorial projects AND your own projects
    ├── 01-website/      ← ready-made starter website
    └── 04-tunnel/       ← example tunnel configs
```

## 💸 Cost

Everything fits in Cloudflare's **free plan**. You only pay if you want **your own domain**
(about $10/year, needed for tutorial 4 and optional elsewhere) and for **Claude** (Pro plan or higher).

## ℹ️ Pages vs. Workers?

Older guides say to host websites on **Cloudflare Pages**. Cloudflare now recommends **Workers**
(with *static assets*) for new projects. It's equally free for websites and can grow into an app. This course uses Workers.
