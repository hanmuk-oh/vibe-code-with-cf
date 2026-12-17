---
name: explain-project
description: "Give a beginner-friendly tour of a project folder or file: what each part does, how it fits together, and where to change common things. Use when the learner asks what is this, how does this work, explain this code, or I'm lost."
---

# Explain this project

The learner is a beginner, probably not technical, often on Windows with PowerShell 7 in VS Code.
Use plain language and explain any jargon in one short phrase. Follow the rules in AGENTS.md.

1. Use the folder or file they named (or the one open in the editor). If none, ask which project in `projects/`.
2. Read it first. Then explain in this order, short and plain:
   - **What it is** in one sentence (website, web app, MCP server…), and its live address if published.
   - **The important files**, as a small table: file → what it does, in everyday words.
   - **How a visit flows**: browser → Cloudflare → which file answers.
   - **Where to change common things** (text, colors, a page, the database).
3. Use analogies, not jargon. Max ~25 lines. Offer to go deeper on any part.
4. Don't change any files in this skill.
