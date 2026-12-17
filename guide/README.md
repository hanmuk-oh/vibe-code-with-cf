# Step-by-step guide website

A Vite + React site that turns the Markdown tutorials in [`../docs`](../docs) into a clickable,
one-step-per-page course. **Live:** https://vibe-code-guide.hanmukoh.workers.dev

You don't need this folder to do the course. It's only for whoever maintains the guide.

- The content comes straight from `docs/*.md` and `docs/images/`. Edit those, not this folder.
- Each `##` heading becomes one step. Quotes starting with `> 💬` become "Paste this into your AI" cards.
- Tutorial order, emoji and times: `src/content.ts` (`META`).
- Progress and checkboxes are saved in the reader's browser (localStorage), nothing is sent anywhere.

```powershell
npm install
npm run dev          # preview at http://localhost:5173
npm run build        # check it builds
npm run deploy       # build + cf deploy ./dist   (maintainers only, ask first)
```

`npm run deploy:wrangler` is the same deploy using Wrangler, if `cf` isn't set up.
