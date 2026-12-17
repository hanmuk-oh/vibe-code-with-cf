---
name: undo
description: "Safely undo recent changes: go back to the last checkpoint, or undo just one file or one change, without losing work by accident. Use when the learner says undo, go back, revert, it was better before, or you broke it."
---

# Undo

The learner is a beginner, probably not technical, often on Windows with PowerShell 7 in VS Code.
Use plain language and explain any jargon in one short phrase. Follow the rules in AGENTS.md.

1. Ask what they want to undo: **everything since the last checkpoint**, **one file**, or **one older
   checkpoint**. Show `git status` and `git log --oneline -5` in plain words to help them choose.
   If Git says this is not a git repository (a ZIP copy), there are no checkpoints yet: explain that, offer
   VS Code's **Edit → Undo** / the file's **Timeline** view for recent edits, and suggest the
   **save-checkpoint** skill so next time there is something to go back to.
2. Before anything that throws work away, say exactly what will be lost and ask for a yes.
   Prefer reversible options:
   - one file back to the last checkpoint: `git restore <file>`
   - everything since the last checkpoint: `git stash push -u -m "before undo"` (the `-u` also sets aside new files) (they can get it back
     with `git stash pop`), rather than deleting changes
   - an older checkpoint: `git revert <commit>` (adds a new "undo" commit, history stays safe)
3. Never use `git reset --hard`, `git clean -fd`, or force-push without explaining the risk and getting
   an explicit yes.
4. Undoing files doesn't undo a **live** site. If the bad version was published, offer to publish again
   with the **deploy** skill.
5. Tell them how to check the result (refresh the preview, etc.).
