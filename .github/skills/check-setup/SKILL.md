---
name: check-setup
description: "Check that this computer has everything the Vibe Code with Cloudflare course needs (Node, Git, cf, Wrangler, cloudflared, Cloudflare login, docs access) and explain how to fix anything missing. Use when the learner says check my setup, is everything installed, or something is not recognized."
---

# Check my setup

The learner is a beginner, probably not technical, often on Windows with PowerShell 7 in VS Code.
Use plain language and explain any jargon in one short phrase. Follow the rules in AGENTS.md.

1. Detect the OS and shell (PowerShell, Terminal on Mac, bash on Linux).
2. Run each check **separately**, so one failure doesn't hide the others, and note the result:
   `node --version`, `npm --version`, `git --version`, `cf --version`, `cloudflared --version`,
   `cf auth whoami`. Optional (show ℹ️, not ❌, if missing): `wrangler --version` (only for other guides),
   `gh --version` (GitHub CLI, used by the backup-to-github skill).
3. Check whether you can read Cloudflare's live docs: the `cloudflare-docs` MCP server if your tool has it,
   otherwise try `cf docs search "workers static assets"`.
4. Report a short checklist with ✅ / ❌. For every ❌ give the exact fix from `docs/00-setup.md` for their OS
   (for example `winget install --id OpenJS.NodeJS.LTS -e`) and remind them to **close and reopen the terminal**
   after installing. Node must be v22 or newer.
   - "running scripts is disabled" → `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` (answer Y).
   - `cf auth whoami` says not logged in → `cf auth login` (a browser opens; click Allow).
5. Don't install anything yourself unless they say yes.
