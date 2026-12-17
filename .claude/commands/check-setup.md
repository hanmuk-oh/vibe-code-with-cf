---
description: Check that this computer has everything needed for the course, and explain how to fix anything missing
---

Check the learner's setup for this course. They are probably not technical and may be on Windows (PowerShell).

1. Detect the OS and shell.
2. Run each of these separately (so one failure doesn't hide the others) and note the result:
   `node --version`, `npm --version`, `git --version`, `cf --version`, `wrangler --version`,
   `cloudflared --version`, `cf auth whoami`.
3. Check that the `cloudflare-docs` MCP server is available to you.
4. Report back as a short checklist with ✅ / ❌. For every ❌, give the exact fix from
   docs/00-setup.md for their OS (e.g. `winget install --id OpenJS.NodeJS.LTS -e`), and remind them to
   close and reopen the terminal after installing. Node must be v22+.
   If an error says "running scripts is disabled", explain the `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` fix.
5. Do not install anything yourself unless they say yes.

Use plain language. No jargon without a one-line explanation.
