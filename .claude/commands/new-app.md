---
description: Start a new web app / API (a Cloudflare Worker, optionally with a database)
argument-hint: "[what the app should do]"
---

Help the learner create their own web application in this repo. They are a beginner; follow
docs/02-web-app.md as the pattern.

What they want: $ARGUMENTS

1. If unclear, ask up to 3 short questions. Then write a 5-line plan in plain language: pages,
   what data is stored, which Cloudflare products (default: one Worker + static files in `public/`,
   plus D1 if data must be saved). Get a yes before building.
2. Pick a lowercase-dashes folder name and run `cf init projects/<name>` (on Windows PowerShell too).
   Use `--package-manager npm` if it asks. Make sure package.json has `dev` and `deploy` scripts.
3. Before writing Cloudflare-specific code (bindings, D1, KV, R2, AI…), look up the current API with the
   `cloudflare-docs` MCP. Use `cloudflare.config.ts` and the `cf` CLI. Never create a wrangler config file.
4. Build in small steps. After each step, tell them exactly how to try it (`npm run dev` in the folder
   or the VS Code task **▶ Run a project locally**, then which URL to open and what to click).
5. For D1: create the DB with `cf d1 create --name <name>`, use migrations, and ALWAYS apply with
   `--local` during development. Explain that without `--local` it changes the live database.
6. Escape all user input in HTML (textContent), and use prepared statements for SQL.
7. Don't deploy. When they are happy, tell them to run `/deploy`.
