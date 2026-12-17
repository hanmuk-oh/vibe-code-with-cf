---
name: make-it-look-good
description: "Improve how a website or app looks and feels: layout, colors, fonts, spacing, mobile view and accessibility, in small reviewable steps. Use when the learner says make it prettier, it looks ugly, improve the design, make it modern, or fix it on my phone."
---

# Make it look good

The learner is a beginner, probably not technical, often on Windows with PowerShell 7 in VS Code.
Use plain language and explain any jargon in one short phrase. Follow the rules in AGENTS.md.

1. Ask (or infer) the vibe in a few words: e.g. warm and friendly, clean and professional, playful.
   Ask if they have colors or a logo.
2. Look at the current page (read the HTML/CSS). List the 3 most valuable improvements in plain words
   and ask which to do first. Typical wins: readable font size (≥ 16px), consistent spacing, one accent
   color, good contrast, works on a phone (no sideways scrolling), clear buttons.
3. Change **one thing at a time**, then tell them to refresh the preview and check on a narrow window
   (or their phone).
4. Keep it accessible: color contrast ≥ 4.5:1 for text, images have `alt` text, buttons are real
   `<button>` elements, works with the keyboard.
5. No frameworks or big libraries for a simple site. Prefer system fonts or one web font.
