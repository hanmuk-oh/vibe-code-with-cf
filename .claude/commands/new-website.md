---
description: Start a new static website of your own (copied from the tutorial template)
argument-hint: "[short description of the site you want]"
---

Help the learner create their own static website in this repo. They are a beginner.

What they want: $ARGUMENTS

1. If the description above is empty or vague, ask up to 3 short questions (what is it for, who is it
   for, what pages/sections, any colors or vibe). Then propose a lowercase-dashes folder name
   (e.g. `bakery-site`) and confirm it.
2. Copy `projects/01-website/` to `projects/<name>/` (all files). In the new `package.json`, set
   `"name"` to the folder name, which becomes the Worker name and URL (`<name>.<subdomain>.workers.dev`).
3. Build the site in `projects/<name>/public/` with plain HTML/CSS (and a little JS only if needed).
   No frameworks, no build step. Mobile-friendly, accessible, fast.
4. Tell them how to preview it: VS Code menu **Terminal → Run Task → ▶ Run a project locally** and type
   the folder name, or run `npm run dev` in that folder, then open the printed localhost URL.
5. Stop and ask what they'd like to change. Make one change per request.
6. Don't deploy. When they are happy, tell them to run `/deploy`.
