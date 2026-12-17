---
name: save-checkpoint
description: "Save a checkpoint of the learner's work with Git (a commit with a clear message) so they can always go back. Use when the learner says save, checkpoint, commit, it works now, or before a risky change."
---

# Save a checkpoint

The learner is a beginner, probably not technical, often on Windows with PowerShell 7 in VS Code.
Use plain language and explain any jargon in one short phrase. Follow the rules in AGENTS.md.

1. Explain once, in one line: a checkpoint (Git *commit*) is a save point you can always go back to.
2. Run `git status` and summarise in plain words which files changed.
   If Git says this is **not a git repository** (the course was downloaded as a ZIP), explain that Git
   isn't switched on for this folder yet, ask for a yes, then run `git init` and continue.
   If a file looks like a secret
   (`.dev.vars`, `.env`, `*.pem`, a token, a password), **stop** and make sure it's ignored, never commit it.
3. If Git asks who they are (first commit ever), help them run
   `git config --global user.name "Their Name"` and `git config --global user.email "their@email"`. Suggest their GitHub
   "noreply" address (GitHub → Settings → Emails) so their real email doesn't end up public.
4. Write a short, plain commit message describing what now works (for example "Add dark mode button").
   Run `git add -A` then `git commit -m "<message>"`.
5. Confirm what was saved. Mention the **undo** skill if they ever want to go back.
   Don't push to GitHub unless they ask (that's the **backup-to-github** skill).
