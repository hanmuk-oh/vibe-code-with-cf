# Vibe Code with Cloudflare

Build and publish **your own websites, apps, and AI tools** on Cloudflare, **without being a
programmer**. You describe what you want to an AI assistant inside VS Code (**ChatGPT Codex, Claude Code,
GitHub Copilot or Grok**), it writes the code, and you check the result and publish it.

✅ Works on **Windows** (Mac/Linux too) · ✅ Free Cloudflare plan · ✅ No domain to buy · ✅ No coding experience needed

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
   account, Node.js, Git, VS Code, `cf`, `cloudflared`) and your AI assistant. About 45 min, once.
2. **Get this course onto your computer**: in VS Code, *Clone Git Repository…* →
   `https://github.com/hanmuk-oh/vibe-code-with-cf.git`, or **Code → Download ZIP** above and extract it.
   You need the folder: it holds the rules and skills your AI uses.
3. Open your AI's panel and run the **check-setup** skill: `/check-setup` (in Codex: `$check-setup`).
4. Do the tutorials in order, then build your own.

## 📚 The course

[![Course map: setup, website, web app, MCP server, login, home tunnel, your own idea](docs/images/course-map.svg)](https://vibe-code-guide.hanmukoh.workers.dev)

| # | Tutorial (Markdown) | You will end up with | Time |
|---|----------|----------------------|------|
| 0 | [Prerequisites & setup](docs/00-setup.md) | A ready computer, with your AI inside VS Code | 45 min |
| 1 | [Build a website & put it online](docs/01-static-website.md) | Your site at `name.you.workers.dev` (own domain optional) | 30 min |
| 2 | [Build a web application](docs/02-web-app.md) | A guestbook that saves messages in a database | 1–2 h |
| 3 | [Build an MCP server](docs/03-mcp-server.md) | Your own tools that your AI can use | 1 h |
| 3b | [Add a login (OAuth) to your MCP server](docs/03b-mcp-oauth.md) | Only you can use it, from ChatGPT, Claude, Grok… | 1–2 h |
| 4 | [Tunnel to a server at home](docs/04-tunnel-home-server.md) | A machine in your house, reachable safely (free test link; own domain for permanent) | 1 h |
| 5 | [Where to go next](docs/05-next-steps.md) | Ideas & building blocks | — |
| 6 | **[Build your own](docs/06-build-your-own.md)** | **Your idea, live on the internet** | ∞ |
| 7 | 🏆 **[Capstone: ChatGPT talks to your home server](docs/07-capstone-home-ai.md)** | ChatGPT → login → your MCP Worker → tunnel → a service on your own PC or VPS | 1–2 h |

## ⚡ Skills (shortcuts for your AI)

The course ships **14 skills** that work in Codex, Claude Code, Copilot and Grok Build. Type `/` + name
(in **Codex**: `$` + name), or just ask in plain words.

| Skill | What it does |
|-------|--------------|
| `/check-setup` | Checks your computer has everything, explains fixes |
| `/new-website <idea>` · `/new-app <idea>` · `/new-mcp <idea>` | Starts your own website, web app, or MCP server in `projects/` |
| `/add-oauth <folder>` | Adds a login to an MCP server so only allowed people can use it |
| `/deploy <folder>` | Publishes a project safely, asking before anything goes live |
| `/fix-error` | Explains an error in plain words and fixes it one step at a time |
| `/save-checkpoint` · `/undo` | Saves your work · goes back safely |
| `/explain-project` · `/make-it-look-good` | Explains a project · improves design and mobile view |
| `/safety-check` · `/cloudflare-docs` · `/backup-to-github` | Finds leaked secrets · looks up live docs · backs up to your GitHub |

Skill not recognised by your tool? Say *"Follow .agents/skills/deploy/SKILL.md"*.
Without any AI: **Terminal → Run Task…** → *Run a project locally*, *Deploy a project*, *Log in to Cloudflare*, *Check my setup*.

## 🔁 How vibe coding works

1. **Describe**: tell your AI what you want, in plain words.
2. **Build**: the AI writes or changes the code.
3. **Look**: preview it on your computer.
4. **Check**: something wrong? Say so, or paste the error or a screenshot.
5. **Publish**: type `/deploy`, and it's live. Then repeat.

Five rules (your AI follows them too; see [AGENTS.md](AGENTS.md)):

1. **One change at a time.** Look at the result before asking for the next.
2. **Save a checkpoint when it works** (`/save-checkpoint`), so you can always go back.
3. **Never paste passwords/keys into the chat or code.**
4. **Read before you approve** anything that goes live (deploys, DNS, deleting).
5. **The AI checks live Cloudflare docs** (via [`.mcp.json`](.mcp.json), [`.codex/config.toml`](.codex/config.toml) or `cf docs search`) instead of guessing.

## 🗂️ What's in this folder

```
.
├── README.md            ← you are here
├── AGENTS.md            ← rules every AI follows in this folder (CLAUDE.md points here)
├── .agents/skills/      ← the skills (master copy)
├── .claude/ .github/ .grok/  ← copies of the skills for Claude, Copilot, Grok
├── .mcp.json            ← Cloudflare docs for Claude Code & Copilot
├── .codex/config.toml   ← Cloudflare docs for Codex
├── .vscode/             ← VS Code settings & one-click tasks
├── scripts/             ← sync-skills.mjs (maintainers: copies skills to each AI's folder)
├── docs/                ← the tutorials (Markdown) + images/
├── guide/               ← the step-by-step guide website (built from docs/)
└── projects/            ← tutorial projects AND your own projects
    ├── 01-website/      ← ready-made starter website
    ├── 07-home-api/     ← tiny home service for the capstone (runs on your PC/VPS)
    └── 04-tunnel/       ← example tunnel configs
```

## 💸 Cost

**The whole course costs $0 on Cloudflare.** Everything fits in Cloudflare's **free plan**, and
**you don't need to buy a domain**: everything you build gets a free `workers.dev` address.

Why a bit of traffic can't cost you anything: on the free plan, going over a daily limit (100,000
requests a day, plus D1/KV/AI limits) makes things **stop with an error until midnight UTC**. It never
sends a bill. (Rough free amounts per day: 100,000 visits to your app, 1,000 KV saves, 10,000 Workers AI
"neurons"; static website files are unlimited. Auto-publish from GitHub: 3,000 build minutes a month.) To stay at $0:

- Don't click **Upgrade to Workers Paid** ($5/month plus usage). Nothing in this course needs it.
- **R2** (file storage) asks for a payment card and bills past its free 10 GB. The course doesn't use it.
- **Zero Trust** sign-up (tutorial 4 Parts C–D and capstone Road B) asks for a card even on its
  **Free** plan, but doesn't charge it. Capstone **Road A** needs no card at all.
- **Workers VPC** (capstone Road A) is free while it's in beta. If Cloudflare announces pricing later,
  check it before you rely on it.

You pay for:

- **An AI assistant**: ChatGPT (Free works with small limits; Go or higher is smoother), Claude Pro or
  higher, SuperGrok, or nothing with GitHub Copilot Free (its monthly allowance may run out mid-course;
  check your usage).
- *Optional:* **your own domain** (about $5–11/year at Cloudflare), only if you want your own name or a
  *permanent* address for a server at home. See [Do I have to buy a domain?](docs/04-tunnel-home-server.md#do-i-have-to-buy-a-domain)

## ℹ️ Pages vs. Workers?

Older guides say to host websites on **Cloudflare Pages**. Cloudflare now recommends **Workers**
(with *static assets*) for new projects. It's equally free for websites and can grow into an app. This course uses Workers.
