---
description: Safely publish one of the projects in projects/ to Cloudflare
argument-hint: "[project folder name]"
---

Deploy a project to Cloudflare for a beginner, carefully.

Project: $ARGUMENTS (if empty, list the folders in `projects/` and ask which one).

1. Run `cf auth whoami`. If not logged in, tell them to run `cf auth login` (a browser opens; click Allow).
2. Work out the project type:
   - Has `public/` and no `cloudflare.config.ts` → static site → `cf deploy ./public`
   - Has `cloudflare.config.ts` → Worker app → run `npm run check` if that script exists, then `cf deploy`
   - Has a wrangler config file → stop and explain; suggest `cf migrate --dry-run` and ask.
3. If the project uses D1 and has migrations, list unapplied remote migrations
   (`cf d1 migrations list <DATABASE_ID>`) and ask before applying them to the live database.
4. Run the deploy with `--dry-run` first and summarise in plain words what will happen.
5. Ask "Deploy now?" and wait for a yes. Then deploy.
6. Show the live URL, and suggest committing: `git add -A` then `git commit -m "Deploy <name>"`.
7. If anything fails, explain the error in plain language and propose one fix at a time.
