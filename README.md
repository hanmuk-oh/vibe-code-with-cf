# Vibe Code with Cloudflare

Build and publish **your own websites, apps, and AI tools** on Cloudflare, **without being a
programmer**. You describe what you want to an AI assistant (Claude) inside VS Code, it writes the
code, and you check the result and publish it.

✅ Works on **Windows** (Mac/Linux too) · ✅ Free Cloudflare plan · ✅ No coding experience needed

<p align="center">
  <a href="https://vibe-code-guide.hanmukoh.workers.dev"><img alt="Open the step-by-step guide" src="https://img.shields.io/badge/%E2%96%B6%20Open%20the%20step--by--step%20guide-F38020?style=for-the-badge&labelColor=1F1D1A"></a>
</p>

<p align="center"><b><a href="https://vibe-code-guide.hanmukoh.workers.dev">vibe-code-guide.hanmukoh.workers.dev</a></b><br>
One small step per page, copy buttons, pictures, and a checklist that remembers your progress.</p>

[![How vibe coding works: describe, build, look, check, publish](docs/images/loop.svg)](https://vibe-code-guide.hanmukoh.workers.dev)

> Last checked against Cloudflare docs: **2026-12-18**. Uses Cloudflare's new **`cf` CLI** (1.0).

## 🚀 Start here

**Easiest:** open the **[step-by-step guide](https://vibe-code-guide.hanmukoh.workers.dev)** and click *Start the course*.
It's the same content as the `docs/` folder, just easier to follow. Prefer plain text? The Markdown files below work too.

1. Follow **[0 · Prerequisites & setup](docs/00-setup.md)**. It installs everything (Cloudflare
   account, Node.js, Git, VS Code, Claude Code, `cf`, Wrangler, `cloudflared`). About 30–45 min, once.
2. Open this folder in **VS Code** and click **Install** on the recommended extensions.
3. Open the **Claude** panel and type `/check-setup`.
4. Do the tutorials in order, then build your own.

## 📚 The course

[![Course map: setup, website, web app, MCP server, login, home tunnel, your own idea](docs/images/course-map.svg)](https://vibe-code-guide.hanmukoh.workers.dev)

| # | Tutorial (Markdown) | You will end up with | Time |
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

1. **Describe**: tell Claude what you want, in plain words.
2. **Build**: Claude writes or changes the code.
3. **Look**: preview it on your computer.
4. **Check**: something wrong? Say so, or paste the error or a screenshot.
5. **Publish**: type `/deploy`, and it's live. Then repeat.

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
├── docs/                ← the tutorials (Markdown) + images/
├── guide/               ← the step-by-step guide website (built from docs/)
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
