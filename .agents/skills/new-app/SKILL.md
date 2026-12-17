---
name: new-app
description: "Start a new web app or API on Cloudflare Workers in projects/, with a database (D1) if data must be saved. Use when the learner wants an app, a form that saves things, a shared list, a booking page, an API, or anything more than a static page."
---

# New web app

The learner is a beginner, probably not technical, often on Windows with PowerShell 7 in VS Code.
Use plain language and explain any jargon in one short phrase. Follow the rules in AGENTS.md. Follow `docs/02-web-app.md` as the pattern.

1. Use what the learner described. If unclear, ask up to 3 short questions. Then write a 5-line plan in
   plain words: pages, what data is saved, which Cloudflare products (default: one Worker + static files in
   `public/`, plus D1 if data must be saved). Get a yes before building.
2. Pick a lowercase-with-dashes folder name and run `cf init projects/<name> --package-manager npm`. Make sure `package.json` has `dev` and `deploy` scripts.
3. Keep it free: use D1 for data and KV for small settings. Never R2 (it needs a payment card). For Workers
   AI, pick a model that works on the Free plan (10,000 "neurons" a day). Before writing Cloudflare-specific
   code (bindings, D1, KV, AI…) look up the current API in
   Cloudflare's docs (`cloudflare-docs` MCP or `cf docs search`). Use `cloudflare.config.ts` and the `cf`
   CLI. Never create a Wrangler config file.
4. Build in small steps. After each one, say exactly how to try it (`npm run dev` in the folder, or the VS
   Code task **▶ Run a project locally**, then which address to open and what to click).
5. D1: creating a database makes a real resource on their Cloudflare account, so **ask first**, then
   create it with `cf d1 create --name <name>`, use migrations, and **always** apply with `--local` while
   developing. Explain that without `--local` it changes the live database.
6. Escape user input in HTML (`textContent`) and use prepared statements for SQL.
7. Don't publish. When they're happy, point them to the **deploy** skill.
