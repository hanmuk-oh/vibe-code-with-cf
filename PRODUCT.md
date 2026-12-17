# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Beginners who are often not technical, usually on Windows with VS Code and PowerShell 7. They learn to
"vibe code" (build by chatting with an AI assistant) on Cloudflare. They use different assistants:
ChatGPT/Codex (the first cohort is on ChatGPT Go), Claude Code, GitHub Copilot, or Grok Build. They read
the guide in a browser **next to** VS Code, switching back and forth: read a step, paste a prompt into
their AI, check the result, come back.

## Product Purpose

A free, step-by-step web course (the `guide/` site) that renders the repo's `docs/*.md` tutorials:
setup → website → web app → MCP server → OAuth → home tunnel → next steps → build your own → capstone
(ChatGPT → OAuth → MCP Worker → Workers VPC / service token → tunnel → home service).

**Success = self-sufficient learners:** they internalise the loop (ask the AI → check the result →
deploy) and go on to build their own idea (tutorial 6), rather than only following along.

## Positioning

An independent, unofficial course that teaches building on Cloudflare **by chatting with whatever AI
assistant you already have**, in plain language, Windows-first, with ready-to-paste prompts, per-AI
instructions and shared Agent Skills in the repo. Not a Cloudflare product and never presented as one.

## Operating Context

- Learners clone or download the repo, open it in VS Code, and run skills (`/deploy`, Codex `$deploy`).
- The guide is maintainer-deployed (Workers Static Assets) at https://vibe-code-guide.hanmukoh.workers.dev.
- Content lives in `docs/*.md`; the guide never owns tutorial text.

## Capabilities and Constraints

- Vite + React SPA, hash routes, progress and AI choice stored in localStorage (no accounts).
- Markdown conventions the site must keep supporting: one `##` per step; `> 💬` blockquotes are prompts
  to paste into the AI (copy button); `<details data-ai="chatgpt|claude|copilot|grok">` blocks become
  per-AI tabs; task-list checkboxes; code blocks with copy; images from `docs/images/`.
- Interactive pieces: AI picker, "Did this step work?" with help prompt, animated VS Code demo.
- English only.

## Brand Commitments

- Name: **Vibe Code with Cloudflare**.
- Independent identity: no Cloudflare logo, no implication of being official.
- Voice: friendly, plain words, jargon explained in one short phrase, reassuring when things fail.

## Evidence on Hand

- Tutorials in `docs/`, diagrams in `docs/images/` (course map, loop, VS Code layouts, capstone).
- No testimonials, learner counts, or endorsements exist. Don't invent them.

## Product Principles

1. The learner should always know the one next thing to do.
2. Doing beats reading: every step ends in something they try and verify.
3. Assistant-neutral: never assume Claude; adapt wording to the chosen AI.
4. Failure is normal: help is one click away, never shaming.
5. Build toward independence: show the loop, then hand them the wheel.

## Accessibility & Inclusion

Non-technical readers, many working in a second window beside VS Code (narrow widths). Plain language,
keyboard and screen-reader support, respects reduced motion, readable at 1280 px half-screen and on phones.
