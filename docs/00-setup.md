# 0 · Before you start: prerequisites & setup

**Goal:** get your computer ready to build and publish things on Cloudflare, with an AI
assistant doing most of the typing. **About 30–45 minutes, once.**

You do **not** need to know how to code. You need to be able to copy, paste, and read error messages
out loud (to the AI 😉).

> 🪟 **Windows users:** this guide is written for you first. Mac/Linux steps are in the
> collapsible boxes.

---

## Words you'll see (mini glossary)

| Word | Plain meaning |
|------|---------------|
| **Terminal** | A window where you type commands instead of clicking. On Windows it's called **Terminal** / **PowerShell**. |
| **Command** | One line you paste into the terminal and press **Enter**. |
| **Folder / directory** | Same thing. "`cd` into a folder" = go into it in the terminal. |
| **Repository (repo)** | A project folder whose history is tracked by **Git**. |
| **Deploy** | Upload your project to Cloudflare so it's live on the internet. |
| **Worker** | A small program that runs on Cloudflare's servers worldwide. Websites and apps in this course are Workers. |
| **Domain** | A name like `mysite.com`. You rent it yearly (≈ $10). |
| **DNS** | The internet's phone book: it maps `mysite.com` → the right server. |
| **AI agent** | An AI (here: **Claude Code**) that can read your files, write code, and run commands, after asking you. |
| **MCP** | A standard plug that lets an AI use extra tools and data. |

---

## ✅ Prerequisites checklist

Tick these off in order. Each one is explained below.

**Accounts (free)**
- [ ] 1. Cloudflare account
- [ ] 2. GitHub account
- [ ] 3. Claude account (Pro or higher, needed for Claude Code)
- [ ] 4. *(Only for tutorial 4 and custom domains)* a domain on Cloudflare

**Software on your computer**
- [ ] 5. Windows Terminal + PowerShell 7
- [ ] 6. Node.js (LTS)
- [ ] 7. Git
- [ ] 8. VS Code (code editor, optional but recommended)
- [ ] 9. Claude Code
- [ ] 10. Cloudflare CLI `cf` *(main tool)* and Wrangler *(older tool, still used by many guides)*
- [ ] 11. `cloudflared` (for tutorial 4)

**Final checks**
- [ ] 12. Log in to Cloudflare from the terminal
- [ ] 13. Open this course in VS Code
- [ ] 14. Start Claude inside VS Code and run `/check-setup`

---

## Accounts

### 1. Cloudflare account
Go to **https://dash.cloudflare.com/sign-up**, sign up with email, and verify the email.
The **Free** plan is all you need.

### 2. GitHub account
**https://github.com/signup**. This is where your code is backed up.

### 3. Claude account
**https://claude.ai**. Claude Code needs a paid plan (Pro or Max) or an Anthropic API key.

### 4. A domain *(optional; skip until tutorial 4)*
Cloudflare dashboard → **Domain Registration → Register Domains**. Search for a name and buy it.
Cloudflare sells at cost, with no markup. Already own one elsewhere? Use **Add a domain** and follow
the steps to change its *nameservers* to Cloudflare (takes up to 24 h).

---

## Software

### 5. Open a terminal (Windows)

1. Press the **Windows key**, type **Terminal**, and press **Enter**.
   (On older Windows 10: install **Windows Terminal** from the Microsoft Store.)
2. Install **PowerShell 7**. Paste this and press Enter:

   ```powershell
   winget install --id Microsoft.PowerShell -e
   ```
3. Close the terminal and open it again. Click the **˅** arrow next to the tab → **PowerShell**
   (the black icon, *not* "Windows PowerShell"). Optional: Settings → Default profile → **PowerShell**.

> **What's `winget`?** Windows' built-in app installer. If it says "not recognized", update
> **App Installer** from the Microsoft Store.

<details><summary>🍎 Mac / 🐧 Linux</summary>

Mac: open **Terminal** (Cmd+Space → "Terminal"). Install Homebrew from https://brew.sh.
Linux: open your terminal app. You're set.
</details>

### 6–8. Node.js, Git, VS Code

Paste these **one line at a time** (each takes a minute; say **Yes** to any pop-ups):

```powershell
winget install --id OpenJS.NodeJS.LTS -e
winget install --id Git.Git -e
winget install --id Microsoft.VisualStudioCode -e
winget install --id GitHub.cli -e
```

**Close and reopen the terminal** (so Windows notices the new programs), then check:

```powershell
node --version
git --version
```

Both should print a version number (Node should be **v22 or higher**).

<details><summary>🍎 Mac / 🐧 Linux</summary>

```sh
brew install node git gh            # Mac
brew install --cask visual-studio-code
```
Linux: install Node LTS from https://nodejs.org (or `nvm install --lts`), plus `git`.
</details>

### Fix the #1 Windows error now

Windows blocks some installed tools from running, with an error like
*"running scripts is disabled on this system"*. Fix it once:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Answer **Y**. This only lets *your* user run scripts you installed. It's a standard developer setting.

### 9. Claude Code

```powershell
irm https://claude.ai/install.ps1 | iex
```

Close and reopen the terminal, then:

```powershell
claude --version
```

The first time you run `claude`, it opens the browser so you can log in to your Claude account.

> Prefer clicking to typing? The **Claude desktop app** (https://claude.ai/download) includes
> Claude Code too, as the **Code** tab. Everything in this course works there as well.

<details><summary>🍎 Mac / 🐧 Linux</summary>

```sh
curl -fsSL https://claude.ai/install.sh | bash
```
</details>

### 10. Cloudflare CLI (`cf`) and Wrangler

Cloudflare has **two** command-line tools:

| Tool | Status | Use in this course |
|------|--------|--------------------|
| **`cf`** (Cloudflare CLI 1.0) | New (Dec 2026), Cloudflare's **recommended default** | ✅ We use this everywhere |
| **Wrangler** | Older, still works, still in many tutorials and videos online | Installed so you can follow other guides |

```powershell
npm install --global cf@latest
npm install --global wrangler@latest
```

Check:

```powershell
cf --version
wrangler --version
```

> **Seeing a `wrangler ...` command in some other tutorial?** In *this* course's projects, ask the
> AI: *"translate this Wrangler command to cf"*. Don't mix the two in one project.

### 11. `cloudflared` (tunnel tool, for tutorial 4)

```powershell
winget install --id Cloudflare.cloudflared -e
```

Reopen the terminal → `cloudflared --version`.

<details><summary>🍎 Mac / 🐧 Linux</summary>

Mac: `brew install cloudflared`. Debian/Ubuntu: follow https://pkg.cloudflare.com/index.html.
</details>

---

## Final checks

### 12. Log in to Cloudflare from the terminal

```powershell
cf auth login
```

A browser tab opens. Click **Allow**. Back in the terminal:

```powershell
cf auth whoami
```

It should show your email/account. (Wrangler has its own separate login, `wrangler login`. You only
need it when you follow a Wrangler-based guide.)

### 13. Get this course into VS Code

Everything happens **inside VS Code**: reading the guides, talking to Claude, running and deploying.

1. Open **VS Code**.
2. Press **Ctrl+Shift+P**, type **Git: Clone**, and press Enter.
3. Paste the course URL: `https://github.com/hanmuk-oh/vibe-code-with-cf.git` → choose your
   **Documents** folder → click **Open** when asked.
   *(No Git? On the GitHub page click **Code → Download ZIP**, unzip it, then in VS Code use **File → Open Folder…**.)*
4. If VS Code asks **"Do you trust the authors?"**, click **Yes, I trust the authors**.
5. A pop-up offers **recommended extensions**. Click **Install**. This installs the **Claude Code**
   extension.

**What's in the folder** (left sidebar):

![VS Code for this course: ① your files on the left, ② the guide in the middle, ③ the terminal at the bottom, ④ the Claude chat on the right](images/vscode-layout.svg)


| Folder / file | What it is |
|---------------|------------|
| `docs/` | The tutorials. Click one and it opens as a readable page |
| `projects/` | Your projects. Tutorial projects **and** your own go here |
| `CLAUDE.md` | Rules the AI follows in this folder (you can read it, but don't need to edit it) |
| `.claude/commands/` | Shortcuts like `/new-website`, `/deploy` |
| `.vscode/` | VS Code settings + one-click tasks (Terminal → Run Task…) |

### 14. Start Claude inside VS Code

Click the **Claude icon** (✳ spark) in the top-right of the editor, or press **Ctrl+Shift+P** →
**Claude Code: Open**. A chat panel opens. It already knows it's in this course folder.

The first time, it asks you to log in and whether to allow the **`cloudflare-docs`** MCP server.
Say **yes**. That server lets the AI read Cloudflare's *current* documentation instead of guessing
from old memory.

> Prefer the terminal? **Terminal → New Terminal** (Ctrl+`) and type `claude`. Same assistant.

**Your first command.** In the Claude chat, type:

```
/check-setup
```

Claude runs the version checks and tells you in plain language if anything is missing.

From now on you can always ask Claude to **run commands for you**. It shows each command and asks
before running it. Read what it asks, then allow it.

### Built-in shortcuts

| Type this in Claude | It will… |
|---------------------|----------|
| `/check-setup` | Check your computer is ready |
| `/new-website bakery site for my mum` | Create your own website in `projects/` |
| `/new-app a shared shopping list` | Create your own web app (with a database if needed) |
| `/new-mcp a tool that tells me today's lunch menu` | Create your own MCP server |
| `/add-oauth my-mcp` | Add a login to your MCP server (for Claude, ChatGPT, Grok…) |
| `/deploy my-site` | Publish a project safely (asks before going live) |

And without Claude: **Terminal → Run Task…** → **▶ Run a project locally**, **🚀 Deploy a project**,
**🔑 Log in to Cloudflare**, **🩺 Check my setup**.

---

## Windows tips you'll need later

| Situation | What to do |
|-----------|------------|
| A command in the guide is split over several lines ending in `\` | That's Mac/Linux style. Ask Claude to run it, or join it into one line |
| Copy from terminal | Select text with the mouse, then **Ctrl+C** (or right-click) |
| Paste into terminal | **Ctrl+V** or right-click |
| Stop a running command (like `cf dev`) | **Ctrl+C** |
| "is not recognized as a command" right after installing | Close and reopen the terminal |
| Two things must run at once (e.g. `cf dev` + another command) | Open a **second tab**: **Ctrl+Shift+T** |
| Paths | Windows uses `\` (`projects\01-website`). Most tools accept `/` too |

## ✅ Checkpoint

- [ ] The course folder is open in VS Code, with the Claude Code extension installed
- [ ] `/check-setup` shows all ✅ (including your Cloudflare login)
- [ ] Typing `/mcp` in Claude shows `cloudflare-docs` connected

Next → [1 · Build a website and deploy it](01-static-website.md)
