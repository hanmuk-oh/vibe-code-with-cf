---
name: fix-error
description: "Explain an error message in plain words and fix it one small step at a time. Use when the learner pastes an error, says something is broken, red text appeared, a page is blank, or a command failed."
---

# Fix an error

The learner is a beginner, probably not technical, often on Windows with PowerShell 7 in VS Code.
Use plain language and explain any jargon in one short phrase. Follow the rules in AGENTS.md.

1. If they haven't shared it, ask for the **exact** error text (or a screenshot) and what they were doing
   (which tutorial step, which command, which page).
2. Explain in 1–3 plain sentences what the error means. No blame, no jargon.
3. Find the cause by **reading** first (files, logs, `cf --version`, the command they ran). Check
   `docs/` troubleshooting tables. For Cloudflare errors look up the current docs (don't guess).
4. Propose **one** fix. Say what you'll change or run and why. For anything that touches live
   infrastructure (deploy, DNS, deleting, remote database), ask first.
5. Apply it, then tell them exactly how to check it worked. If it didn't, try the next idea, still one at a time.
6. Common Windows causes: terminal not reopened after installing; `running scripts is disabled`
   (`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`); a Mac/Linux command with `\` line breaks;
   wrong folder (use `cd projects\<name>`); port already in use (another `npm run dev` still running).
