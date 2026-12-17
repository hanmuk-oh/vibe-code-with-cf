---
name: backup-to-github
description: "Back up the learner's projects to their own GitHub account (create a repository and push), explaining each step. Use when the learner says back up, put my code on GitHub, share my code, or save it online."
---

# Back up to GitHub

The learner is a beginner, probably not technical, often on Windows with PowerShell 7 in VS Code.
Use plain language and explain any jargon in one short phrase. Follow the rules in AGENTS.md.

1. Explain in one line: GitHub keeps an online copy of your work, so it's safe if your computer breaks.
   Ask whether the backup should be **private** (recommended) or public.
2. Check `gh --version`; if it's missing, offer to install it (`winget install --id GitHub.cli -e` on
   Windows, `brew install gh` on Mac). Then check `gh auth status`. If not logged in, tell them to run `gh auth login` and follow the browser
   steps themselves (never type passwords or tokens for them).
3. If Git isn't switched on for this folder yet (a ZIP copy), the **save-checkpoint** skill sets it up.
   Make sure everything is saved (the **save-checkpoint** skill) and no secrets are tracked
   (**safety-check**, step 1).
4. If this folder is the course they cloned, its `origin` points to the course repository, which they
   can't push to. Suggest a new private repository of their own, e.g. `my-vibe-projects`:
   `gh repo create my-vibe-projects --private --source . --remote backup --push`.
   Show the command and **ask before running it**: creating a repository is visible on their account.
5. Show the GitHub link. Later backups: save a checkpoint, then `git push backup`.
