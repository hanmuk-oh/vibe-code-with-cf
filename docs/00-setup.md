# 0 · Before you start: prerequisites & setup

**Goal:** get your computer ready to build and publish things on Cloudflare, with an AI
assistant doing most of the typing. **About 45 minutes, once.**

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
| **Repository (repo)** | A project folder whose history is tracked by **Git**. This course is one. |
| **Clone** | Download a repository with Git, so you can get updates later. |
| **Deploy / publish** | Upload your project to Cloudflare so it's live on the internet. |
| **Worker** | A small program that runs on Cloudflare's servers worldwide. Websites and apps in this course are Workers. |
| **Domain** | A name like `mysite.com`. You rent it yearly. **Optional** in this course. |
| **AI assistant / agent** | An AI (ChatGPT's **Codex**, **Claude Code**, **GitHub Copilot** or **Grok**) that reads your files, writes code, and runs commands, after asking you. |
| **Skill** | A saved recipe the AI follows, like *deploy* or *fix-error*. This course ships 14 of them. |
| **MCP** | A standard plug that lets an AI use extra tools and data. |

---

## ✅ Prerequisites checklist

Tick these off in order. Each one is explained in the next steps.

**Accounts (free unless noted)**
- [ ] 1. Cloudflare account
- [ ] 2. GitHub account
- [ ] 3. An AI account: ChatGPT, Claude, GitHub Copilot or Grok (see next step)

**Software on your computer**
- [ ] 4. Windows Terminal + PowerShell 7
- [ ] 5. Node.js, Git and VS Code
- [ ] 6. Cloudflare CLI `cf` *(Wrangler is optional)*
- [ ] 7. `cloudflared` (for tutorial 4)
- [ ] 8. Log in to Cloudflare from the terminal

**The course itself**
- [ ] 9. Get the course onto your computer and open it in VS Code
- [ ] 10. Install your AI assistant in VS Code
- [ ] 11. Run your first skill: **check-setup**

You **don't** need to buy a domain. Everything you build gets a free `workers.dev` address.

> **This course is $0 on Cloudflare.** Stay on the free plan: if your site gets busy, it pauses with an
> error until midnight UTC instead of charging you. Never click **Upgrade to Workers Paid**; nothing here
> needs it. If a page asks for a payment card, stop: only Zero Trust asks (optional: tutorial 4 Parts C–D,
> capstone Road B), and its Free plan doesn't charge. Never add a card for R2 or Workers Paid.

---

## Pick your AI assistant

The course works with any of these. They all read the same rules file (`AGENTS.md`) and the same
skills, so the tutorials are identical. Pick the one you already pay for, or start free with Copilot.

| Assistant | You need | Lives in VS Code as | Good to know |
|-----------|----------|---------------------|--------------|
| **ChatGPT → Codex** | ChatGPT **Go**, Plus or Pro (even Free works, with small limits) | **Codex** extension, a panel | Go is fine for this course. Usage limits reset over time |
| **Claude → Claude Code** | Claude **Pro** or **Max** | **Claude Code** extension, a panel | Generous limits on Pro |
| **GitHub Copilot** | A free GitHub account | Built into VS Code, the **Chat** panel | Free plan has a monthly allowance (it can run out mid-course; check your usage) and picks the model for you |
| **Grok → Grok Build** | SuperGrok or X Premium+ (check current plans) | **Grok Build** runs in VS Code's terminal | Official tool from xAI. Newer, so expect small changes |

> 💡 Not sure? If you already have **ChatGPT Go** (or any paid ChatGPT), use **Codex**.
> In the guide website, pick your assistant once and every step shows only *your* instructions.

---

## Accounts

### 1. Cloudflare account
Go to **https://dash.cloudflare.com/sign-up**, sign up with email, and verify the email.
The **Free** plan is all you need.

### 2. GitHub account
**https://github.com/signup**. This is where code lives online (and how Copilot signs you in).

### 3. Your AI account
Use the account for the assistant you picked: **https://chatgpt.com**, **https://claude.ai**,
**https://github.com** (Copilot), or **https://grok.com**. You'll sign in from VS Code in a later step.

### A domain? *(optional, you can skip this)*
**You don't need to buy anything to do this course.** Everything you build gets a free address
ending in `workers.dev`. A domain (like `myname.com`) is only needed if you want your own name, or a
**permanent** address for a server at home (tutorial 4, Part B). Cloudflare doesn't give out free
domains. If you decide to buy one later, see [Do I have to buy a domain?](04-tunnel-home-server.md#do-i-have-to-buy-a-domain)
for the cheapest sensible choice (about $5–11 a year).

---

## Software

### 4. Open a terminal (Windows)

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

### 5. Node.js, Git, VS Code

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
Linux: install Node LTS from https://nodejs.org (or `nvm install --lts`), plus `git` and `gh` (GitHub CLI, for backups).
</details>

**Fix the #1 Windows error now.** Windows blocks some installed tools from running, with an error like
*"running scripts is disabled on this system"*. Fix it once:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Answer **Y**. This only lets *your* user run scripts you installed. It's a standard developer setting.

### 6. Cloudflare CLI (`cf`) and Wrangler

Cloudflare has **two** command-line tools:

| Tool | Status | Use in this course |
|------|--------|--------------------|
| **`cf`** (Cloudflare CLI 1.0) | New (Dec 2026), Cloudflare's **recommended default** | ✅ We use this everywhere |
| **Wrangler** | Older, still works, still in many tutorials and videos online | **Optional.** Only to follow other guides |

```powershell
npm install --global cf@latest
```

Check:

```powershell
cf --version
```

*(Optional)* Want Wrangler too, for other guides? `npm install --global wrangler@latest`

> **Seeing a `wrangler ...` command in some other tutorial?** Ask your AI:
> *"translate this Wrangler command to cf"*. Don't mix the two in one project.

### 7. `cloudflared` (tunnel tool, for tutorial 4)

```powershell
winget install --id Cloudflare.cloudflared -e
```

Reopen the terminal → `cloudflared --version`.

<details><summary>🍎 Mac / 🐧 Linux</summary>

Mac: `brew install cloudflared`. Debian/Ubuntu: follow https://pkg.cloudflare.com/index.html.
</details>

### 8. Log in to Cloudflare from the terminal

```powershell
cf auth login
```

A browser tab opens. Click **Allow**. Back in the terminal:

```powershell
cf auth whoami
```

It should show your email/account. (Wrangler has its own separate login, `wrangler login`. You only
need it when you follow a Wrangler-based guide.)

---

## Get the course onto your computer

**Why?** The tutorials are on the web, but the **course folder** is what makes your AI useful:

- `AGENTS.md`: the rules your AI follows here (go slow, explain simply, ask before publishing).
- `.agents/skills/` (+ copies for each AI): the **skills**, like *deploy*, *fix-error*, *undo*.
- `projects/`: the starter website, and where all your own projects go.
- `.vscode/`: one-click tasks like **▶ Run a project locally**.

Without the folder, the AI doesn't know any of that. So you need it on your computer, once.

![Two ways to get the course: A, clone with VS Code (recommended); B, download a ZIP](images/get-the-course.svg)

### A · Clone with VS Code (recommended)

1. Open **VS Code**. On the **Welcome** page click **Clone Git Repository…**
   (no Welcome page? Press **Ctrl+Shift+P**, type **Git: Clone**, press Enter).
2. Paste this address and press **Enter**:

   ```
   https://github.com/hanmuk-oh/vibe-code-with-cf.git
   ```
3. Choose your **Documents** folder → **Select as Repository Destination**.
4. When it asks **"Would you like to open the cloned repository?"**, click **Open**.
5. If VS Code asks **"Do you trust the authors?"**, click **Yes, I trust the authors**
   (your AI can't edit files otherwise).

Later, to get course updates: press **Ctrl+Shift+P**, type **Git: Pull**, press Enter.

### B · Download a ZIP (no Git needed)

1. Open **https://github.com/hanmuk-oh/vibe-code-with-cf**, click the green **Code** button →
   **Download ZIP**.
2. In your **Downloads** folder, **right-click** the ZIP → **Extract All…** → choose **Documents** → **Extract**.
   *(Don't work from inside the ZIP. Windows shows it like a folder, but you can't save changes there.)*
3. In VS Code: **File → Open Folder…** → pick the extracted `vibe-code-with-cf` folder → **Select Folder**.
4. Click **Yes, I trust the authors** if asked.

With a ZIP you don't get updates automatically. Download a new ZIP if the course changes.

The **save-checkpoint**, **undo** and **backup-to-github** skills use Git (a tool that keeps saved versions of your files). In a ZIP copy, the first time you use one, your AI will offer to switch Git on for the folder. Say yes.

**What you now see** in VS Code:

![VS Code for this course: your files on the left, the editor in the middle, the terminal at the bottom, your AI chat on the right](images/vscode-layout.svg)

| Folder / file | What it is |
|---------------|------------|
| `docs/` | The tutorials (the same text as the guide website) |
| `projects/` | Your projects. Tutorial projects **and** your own go here |
| `AGENTS.md` | Rules every AI follows in this folder (`CLAUDE.md` just points to it) |
| `.agents/skills/` | The skills. `.claude/`, `.github/` and `.grok/` hold copies for each AI |
| `.vscode/` | VS Code settings + one-click tasks (Terminal → Run Task…) |

---

## Install your AI assistant in VS Code

Pick the tab for your assistant. Each one shows **where to click** ①, **where to type** ②,
and **where to approve** ③ what it wants to do.

<details data-ai="chatgpt"><summary>ChatGPT (Codex)</summary>

![Codex in VS Code: 1 the Codex icon, 2 where you type, 3 Allow, 4 the changed file](images/vscode-codex.svg)

1. In VS Code press **Ctrl+Shift+X** (Extensions), search **Codex**, and install
   **Codex – OpenAI's coding agent** by **OpenAI** (ID `openai.chatgpt`).
   Or open [its Marketplace page](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt) → **Install**.
2. Click the **Codex icon** ① in the left bar. (Not there? **Ctrl+Shift+P** → **Codex: Open Codex Sidebar**.)
   Tip: drag the panel to the **right side** so you can see your files and the chat at once.
3. Click **Sign in with ChatGPT**, log in in the browser, and allow access.
4. If it asks whether to **trust this folder**, say yes. That also turns on Cloudflare's live
   docs for Codex (from `.codex/config.toml`).
5. Keep the default permission mode (**Auto** / **Agent**). Don't pick **Full access**: you want
   Codex to ask before doing risky things.

**On ChatGPT Go?** You get Codex in VS Code with lighter limits than Plus. Type `/status` in the
Codex box to see what's left. If you run out, take a break; it refills. (Codex *Cloud* isn't
included in Go, and you don't need it.)

> Codex panel stays empty on Windows? Install the free **Visual Studio Build Tools** (C++ workload)
> and the **Visual C++ Redistributable (x64)** from Microsoft, then restart VS Code.

</details>

<details data-ai="claude"><summary>Claude (Claude Code)</summary>

![Claude Code in VS Code: 1 the spark icon, 2 where you type, 3 Allow, 4 the changed file](images/vscode-claude.svg)

1. In VS Code press **Ctrl+Shift+X** (Extensions), search **Claude Code**, and install the one by
   **Anthropic** (ID `anthropic.claude-code`).
2. Click the orange **✳ spark** ① at the top-right of the editor (or **Ctrl+Shift+P** → **Claude Code: Open**).
3. Log in with your Claude account (Pro or Max).
4. When it asks about the **`cloudflare-docs`** MCP server, say **yes**. It lets Claude read
   Cloudflare's *current* documentation.
5. Keep the default mode (Claude asks before editing and running commands).

> Prefer the terminal? Install the CLI with `irm https://claude.ai/install.ps1 | iex`, reopen the
> terminal, and type `claude` in the course folder. Same assistant, same skills.

</details>

<details data-ai="copilot"><summary>GitHub Copilot</summary>

![Copilot in VS Code: 1 the chat icon, 2 where you type, 3 Allow, 4 the changed file](images/vscode-copilot.svg)

1. Copilot is built into VS Code. Click the **chat icon** ① at the top of the window (or press **Ctrl+Alt+I**).
2. Click **Sign in** and use your GitHub account. The **Copilot Free** plan is enough to start.
3. At the bottom of the chat, set the mode to **Agent**. Agent mode can edit files and run commands;
   "Ask" mode can only talk.
4. When VS Code asks to start/trust the **`cloudflare-docs`** MCP server (from `.mcp.json`), allow it.
5. Each time Copilot wants to run a command, it shows it with **Allow**. Read it first.

> On the free plan, Copilot picks the AI model for you and has a monthly allowance. Paid plans let you
> choose models (including Grok, Claude and GPT).

</details>

<details data-ai="grok"><summary>Grok (Grok Build)</summary>

![Grok Build in the VS Code terminal: 1 type grok, 2 where you type, 3 press y, 4 the changed file](images/vscode-grok.svg)

Grok's official coding tool, **Grok Build**, runs inside VS Code's terminal.

1. In VS Code open a terminal: **Terminal → New Terminal** (or **Ctrl+`**). Install Grok Build:

   ```powershell
   irm https://x.ai/cli/unified/install.ps1 | iex
   ```

   Close the terminal (🗑 icon) and open a new one.
2. Make sure the terminal is in the course folder (it is, if you opened the folder in VS Code), then type:

   ```powershell
   grok
   ```
3. Sign in with your Grok account in the browser (SuperGrok or X Premium+).
4. Type at the `›` prompt ②. When it wants to change files or run something, it asks: read it, then
   press **y** ③.
5. Grok Build reads `AGENTS.md` and the skills in `.grok/skills/`. For Cloudflare's docs it uses
   `cf docs search` (no extra setup).

On Mac/Linux, install with `curl -fsSL https://x.ai/cli/unified/install.sh | bash` instead.

> Prefer a chat panel? xAI also has the **Grok Build** desktop app (it used to be Cursor): open this
> course folder in it instead of VS Code. Or install the **Kilo Code** extension in VS Code and sign
> in with your SuperGrok account (Settings → Providers → xAI). Install steps change often; see
> https://docs.grok.com.

</details>

---

## Your first skill: check-setup

**Skills** are saved recipes the AI follows. To use one, type its name in your AI's chat box:

| In… | Type | To see all skills |
|-----|------|-------------------|
| Claude Code, Copilot, Grok Build | **/check-setup** | type **/** |
| Codex (ChatGPT) | **$check-setup** | type **$** or **/skills** |

Or just ask in plain words: *"check my setup"*. The AI picks the right skill by itself.

Your AI runs the version checks and tells you in plain language if anything is missing.

From now on you can always ask your AI to **run commands for you**. It shows each command and asks
before running it. **Read what it asks, then allow it.**

> Skill not found? Some plans or tools don't support skills yet. Type this instead, it always works:
> *"Follow the instructions in .agents/skills/check-setup/SKILL.md"*.

---

## The 14 skills you can use

Written with `/`. In Codex use `$` instead (`$deploy`).

| Skill | What it does | Example |
|-------|--------------|---------|
| `/check-setup` | Checks your computer is ready | `/check-setup` |
| `/new-website` | Creates your own website in `projects/` | `/new-website bakery site for my mum` |
| `/new-app` | Creates a web app (with a database if needed) | `/new-app a shared shopping list` |
| `/new-mcp` | Builds an MCP server: tools your AI can use | `/new-mcp tell me today's lunch menu` |
| `/add-oauth` | Adds a login to your MCP server | `/add-oauth my-mcp` |
| `/deploy` | Publishes a project safely (asks before going live) | `/deploy my-site` |
| `/fix-error` | Explains an error and fixes it step by step | `/fix-error` + paste the error |
| `/save-checkpoint` | Saves your work so you can go back | `/save-checkpoint` |
| `/undo` | Goes back safely | `/undo the last change` |
| `/explain-project` | Explains a project in plain words | `/explain-project 01-website` |
| `/make-it-look-good` | Improves design, mobile view, accessibility | `/make-it-look-good warmer, friendlier` |
| `/safety-check` | Looks for leaked secrets and risky stuff | `/safety-check my-site` |
| `/cloudflare-docs` | Looks things up in Cloudflare's live docs | `/cloudflare-docs how do I add a form?` |
| `/backup-to-github` | Backs up your projects to your own GitHub | `/backup-to-github` |

And without any AI: **Terminal → Run Task…** → **▶ Run a project locally**, **🚀 Deploy a project**,
**🔑 Log in to Cloudflare**, **🩺 Check my setup**.

---

## Windows tips you'll need later

| Situation | What to do |
|-----------|------------|
| A command in the guide is split over several lines ending in `\` | That's Mac/Linux style. Ask your AI to run it, or join it into one line |
| Copy from terminal | Select text with the mouse, then **Ctrl+C** (or right-click) |
| Paste into terminal | **Ctrl+V** or right-click |
| Stop a running command (like `npm run dev`) | **Ctrl+C** |
| "is not recognized as a command" right after installing | Close and reopen the terminal |
| Two things must run at once (e.g. `npm run dev` + another command) | Open a **second terminal**: the **+** in the terminal panel |
| Take a screenshot to show your AI | **Windows key + Shift + S**, then paste into the chat |
| Paths | Windows uses `\` (`projects\01-website`). Most tools accept `/` too |

## ✅ Checkpoint

- [ ] The course folder is open in VS Code
- [ ] Your AI assistant is signed in and answers in its panel (or terminal)
- [ ] **check-setup** shows all ✅ (including your Cloudflare login)

Next → [1 · Build a website and deploy it](01-static-website.md)
