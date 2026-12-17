---
name: deploy
description: "Safely publish one of the projects in projects/ to Cloudflare, with a dry run and an explicit yes before anything goes live. Use when the learner says deploy, publish, put it online, go live, or update the live site."
---

# Deploy (publish safely)

The learner is a beginner, probably not technical, often on Windows with PowerShell 7 in VS Code.
Use plain language and explain any jargon in one short phrase. Follow the rules in AGENTS.md.

Project: the folder the learner named. If they didn't, list the folders in `projects/` and ask.

1. Run `cf auth whoami`. If not logged in, tell them to run `cf auth login` (a browser opens; click Allow).
2. Work out the project type:
   - `package.json` has a `deploy` script → use it (`npm run deploy`, or its command plus `--dry-run` for the preview)
   - has `public/` and no `cloudflare.config.ts` → static site → `cf deploy ./public` (run inside the folder)
   - has `cloudflare.config.ts` → Worker app → run `npm run check` if that script exists, then `cf deploy`
   - has a `wrangler.jsonc` / `wrangler.toml` → stop, explain, suggest `cf migrate --dry-run`, and ask.
3. **Cost check (keep it $0).** Read `cloudflare.config.ts`. If it uses R2, Containers, Browser Rendering,
   a Workers AI model that needs the paid plan, or anything else that needs Workers Paid or a payment card,
   stop and explain the cost first. If a binding has no resource id, `cf deploy` will **create** that
   resource (a D1 database, KV namespace…): say which, and get a yes.
4. If the project uses D1 with migrations, list unapplied **remote** migrations and ask before applying
   them to the live database.
5. Secrets: if the project has a `.env.production` file (or the code reads secrets the learner hasn't set
   yet), deploy with `--secrets-file .env.production`. Never print the file's contents.
6. Quickly run the **safety-check** skill's secret scan (no keys or passwords in the files being published).
7. Run the deploy with `--dry-run` first and summarise in plain words what will happen.
8. Ask **"Publish now?"** and wait for a clear yes. Then deploy. On a first-ever deploy, `cf` may ask
   the learner to choose a workers.dev subdomain: if the command waits for input, ask them to run it in
   their own terminal and answer (advise against using their full name).
9. Show the live address. Suggest saving a checkpoint (the **save-checkpoint** skill).
10. If anything fails, explain the error simply and propose one fix at a time.
