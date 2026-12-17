# 6 · Build your own website or service

You've done the tutorials (or at least tutorial 1). Now make **your** thing. This folder has
everything you need: templates, shortcuts, and an AI that knows the rules.

## The 5-step recipe

### 1. Write down the idea (2 minutes, on paper is fine)

Answer these in one sentence each:

- **What is it?** *"A website for my bakery"* / *"a shared shopping list for my family"*
- **Who uses it?** *Just me / my family / anyone on the internet*
- **Does it need to remember things people type?** *No → website. Yes → app with a database.*
- **Should your AI be able to use it as a tool?** *Yes → MCP server.*
- **Does it run on a computer at home?** *Yes → tunnel (tutorial 4).*

### 2. Pick a starting point

| Your idea | Type in your AI (Codex: `$` instead of `/`) | Based on |
|-----------|----------------|----------|
| Portfolio, landing page, menu, event page, CV | `/new-website <your idea>` | Tutorial 1 |
| Something people fill in / save / share | `/new-app <your idea>` | Tutorial 2 |
| A tool your AI can use | `/new-mcp <your idea>` | Tutorial 3 |
| …that only you may use, from ChatGPT / Claude / Grok | then `/add-oauth <folder>` | Tutorial 3b |
| Show a home service (NAS, Home Assistant) on the internet | Follow [tutorial 4](04-tunnel-home-server.md) (free temporary link; a permanent one needs a domain, about $5–11/year) | Tutorial 4 |

Example:

```
/new-website a one-page site for my yoga classes: schedule, prices, contact form link, calm green colors
```

Your AI asks a few questions, creates `projects/<your-name>/`, and builds a first version.

### 3. Improve it in small steps

Preview it (**Terminal → Run Task… → ▶ Run a project locally** → your folder name), then ask for
**one change at a time**:

- *"Make the header photo full width"*
- *"Add a section with 3 customer quotes"*
- *"It looks squashed on my phone. Fix it"* (paste a screenshot!)
- *"Explain what you just changed, simply"*

After each change you like: *"commit this"*.

### 4. Publish

```
/deploy <your-folder-name>
```

Your AI checks it, shows you what will happen, and **asks before going live**.
You get a `https://<name>.<you>.workers.dev` link to share.

### 5. Make it real (optional)

- **Own domain** → [tutorial 1, step 5](01-static-website.md#step-5-use-your-own-domain-optional)
- **Auto-publish on GitHub push** → [tutorial 1, step 6](01-static-website.md#step-6-auto-publish-when-you-save-to-github-optional)
- **More features** (images, AI, scheduled jobs, logins) → [Where to go next](05-next-steps.md)

## Save your work to your own GitHub

If you got this course by cloning someone else's repo, your changes are only on your computer.
To back them up, use `/backup-to-github`, or ask your AI:

> 💬 Create a new private GitHub repo called my-cloudflare-projects under my account and push this folder
> to it. I'm on Windows; use the gh CLI (install it with winget if it's missing) and walk me through the
> login if needed.

## Golden rules

1. **One change per message.** Big vague requests → big messy results.
2. **Look at it after every change.** Don't stack 5 changes before checking.
3. **Commit when it works.** Then you can always say *"go back to the last commit"*.
4. **Never paste passwords or API keys into the chat or the code.** Ask your AI *"how do I store this secret safely?"*
5. **Things that go live ask first.** If your AI wants to deploy, delete, or change DNS, read what it says before you say yes.

## Stuck?

Paste the full error into your AI (or use `/fix-error`) and say: *"I'm a beginner on Windows. What does this mean and what
should I do, step by step?"*

Next → [7 · Capstone: ChatGPT talks to your home server](07-capstone-home-ai.md)
