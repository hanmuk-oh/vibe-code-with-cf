# 1 · Build a website and put it on the internet

**Goal:** your own website, live at `https://<name>.<you>.workers.dev` (optionally on a domain you buy later).
**Time:** about 30 minutes.
**You learn:** previewing a site on your computer, changing it by chatting with your AI, publishing
("deploying") with Cloudflare, custom domains.

> **"Isn't this Cloudflare Pages?"** Cloudflare used to recommend *Pages* for websites. Since 2025–26
> their docs say new sites should use **Workers** (with "static assets") instead. It's free for
> websites, works the same way, and can grow into an app later (tutorial 2). Old YouTube videos still show Pages.

![How publishing works: your computer uploads the public folder, Cloudflare copies it worldwide, visitors load it from nearby](images/website-deploy.svg)

## Step 1: Look at the starter website

In VS Code's left sidebar, open `projects/01-website/public/index.html`. That's the whole website:

```
projects/01-website/
├── package.json     ← gives the site its name ("vibe-site") and two shortcuts: dev & deploy
└── public/          ← everything in here goes on the internet
    ├── index.html   ← the homepage
    ├── style.css    ← colors, fonts, layout
    └── 404.html     ← a "page not found" page (ask your AI to switch it on, see Troubleshooting)
```

## Step 2: Preview it on your computer

**Terminal → Run Task… → ▶ Run a project locally**, then press Enter to accept `01-website`.

A terminal opens and prints something like `Local: http://localhost:3000`. **Ctrl+click** the link.
You see your site. Only you can see it, because it runs on your machine.

<details><summary>Or with the terminal</summary>

```powershell
cd projects/01-website
npm run dev
```
Stop it later with **Ctrl+C**.
</details>

Leave it running. When files change, refresh the browser.

## Step 3: Make it yours, by chatting

Open your AI's chat (Codex, Claude, Copilot or Grok) and send these **one at a time**. Refresh the browser after each one.

> 💬 In projects/01-website/public, personalise the homepage for me: my name is ___, I work as ___,
> and I'm into ___. Keep it a single page, no frameworks.

> 💬 Add a "Projects" section with 3 cards. Each card has a title, one line, and a link.
> It must look good on a phone.

> 💬 Add a dark/light mode button that remembers my choice.

> 💬 Check the page for accessibility (color contrast, image descriptions, keyboard use) and fix problems.

💡 **Tips**
- Don't like something? Say so plainly: *"the title is too big"*, *"use warmer colors"*.
- Something looks broken? Take a screenshot (**Win+Shift+S**), paste it into the chat, and say *"fix this"*.
- Want to undo? *"Undo your last change."*

**Save a checkpoint** when you like it: use the skill `/save-checkpoint` (Codex: `$save-checkpoint`), or just say *"save a checkpoint"*.
(A commit is a save point you can always go back to.)

## Step 4: Publish it 🚀

Make sure you're logged in (**Terminal → Run Task… → 🔑 Log in to Cloudflare**), then either:

- With the **deploy** skill: **`/deploy 01-website`** (Codex: **`$deploy 01-website`**) (it checks everything, shows a preview, and asks before going live), or
- **Terminal → Run Task… → 🚀 Deploy a project to Cloudflare** → `01-website`

Behind the scenes this runs `cf deploy ./public`, which uploads the `public` folder.

At the end you get a link like:

```
https://vibe-site.<your-subdomain>.workers.dev
```

Open it on your phone. That's your website, served from data centers worldwide. 🎉

> **No domain needed.** Every Cloudflare account gets a free `workers.dev` address. The first time
> you publish, Cloudflare asks you to pick your **subdomain**, the middle part of
> `vibe-site.<your-subdomain>.workers.dev`. **Choose carefully:** it's shared by everything you ever
> publish on this account, and changing it later changes all your links. Pick something you're happy
> to show the world (e.g. `pixel-bakery`, `sams-lab`), not your full name.
>
> **Want a different name than `vibe-site`?** Change `"name"` in `projects/01-website/package.json`
> and deploy again. It becomes a *new* site; delete the old one in the dashboard if you like.

**Changed something?** Just deploy again. Each deploy replaces the live version in seconds.

## Step 5: Use your own domain (optional)

Needs a domain on Cloudflare (optional, see [Do I have to buy a domain?](04-tunnel-home-server.md#do-i-have-to-buy-a-domain)).

1. Go to https://dash.cloudflare.com → **Workers & Pages** → click **vibe-site**.
2. **Settings** → **Domains & Routes** → **Add** → **Custom domain**.
3. Type `www.yourdomain.com` (or just `yourdomain.com`) → **Add domain**.
4. Wait about a minute. Cloudflare sets up DNS and the HTTPS padlock for you.

## Step 6: Auto-publish when you save to GitHub (optional)

This needs **your own** copy of the code on GitHub (not the course repo). If you haven't made one yet, run
**`/backup-to-github`** first (Codex: **`$backup-to-github`**).

Then: Dashboard → **vibe-site** → **Settings** → **Builds** → **Connect** → pick your GitHub repo, then set:

| Setting | Value |
|---------|-------|
| Root directory | `projects/01-website` |
| Deploy command | `npx cf deploy ./public` |

From then on, each time you push to GitHub, the site updates by itself.

## ✅ Checkpoint

- [ ] You previewed the site locally
- [ ] You changed it with at least 3 prompts
- [ ] It's live on `workers.dev` and opens on your phone
- [ ] *(optional)* it's on your own domain

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `cf` / `npm` "is not recognized" | Close and reopen VS Code (it needs to notice newly installed tools) |
| "running scripts is disabled on this system" | Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` in the terminal, answer Y |
| "Not logged in" / authentication error | **Run Task → 🔑 Log in to Cloudflare** |
| Live site still shows the old version | Hard refresh: **Ctrl+F5** |
| Missing pages show a plain error, not your 404.html | Ask your AI: *"Make Cloudflare serve public/404.html for missing pages (static assets not-found handling `404-page`). Look up the cf way in the docs, don't create a Wrangler file, and make sure `npm run deploy` still works."* |
| Anything else | Copy the whole error, paste it into your AI (or use `/fix-error`), and ask *"what does this mean and how do I fix it?"* |

Next → [2 · Build a web application](02-web-app.md) · or → [Build your own website](06-build-your-own.md)
