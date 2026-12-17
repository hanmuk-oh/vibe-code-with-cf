---
name: new-website
description: "Create a new static website of the learner's own in projects/, copied from the tutorial starter site, then improve it one request at a time. Use when the learner wants a new website, homepage, portfolio, landing page or simple site."
---

# New website

The learner is a beginner, probably not technical, often on Windows with PowerShell 7 in VS Code.
Use plain language and explain any jargon in one short phrase. Follow the rules in AGENTS.md.

1. Use what the learner described. If it's empty or vague, ask up to 3 short questions (what is it for,
   who is it for, which sections, colors or vibe). Propose a lowercase-with-dashes folder name
   (for example `bakery-site`) and confirm it.
2. Copy `projects/01-website/` to `projects/<name>/` (all files). In the new `package.json` set `"name"`
   to the folder name. It becomes the site's address: `<name>.<subdomain>.workers.dev`.
3. Build the site in `projects/<name>/public/` with plain HTML and CSS (a little JavaScript only if needed).
   No frameworks, no build step. Mobile-friendly, accessible, fast.
4. Tell them how to preview it: VS Code menu **Terminal → Run Task… → ▶ Run a project locally**, type the
   folder name, then open the `http://localhost:…` address it prints.
5. Ask what they'd like to change. Make one change per request.
6. Don't publish. When they're happy, point them to the **deploy** skill.
