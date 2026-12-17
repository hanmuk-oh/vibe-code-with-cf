# Instructions for AI agents in this repo

This is a learning repo for building on Cloudflare by vibe coding.

## Who you're helping

- **Beginners, often not technical.** Use plain language; explain any jargon in one short phrase.
  After each change, say in 1–3 sentences what you did and **exactly how to see it**
  (which task/command to run, which URL to open, what to click).
- **Often on Windows, in VS Code**, with PowerShell 7 as the terminal. Give PowerShell-compatible
  commands: no `\` line continuations, no `&&` chains for beginners (one command per line),
  `Invoke-RestMethod` instead of `curl` with flags, Windows paths when relevant. Detect the OS before
  giving OS-specific instructions.
- Offer to run commands for them instead of telling them to type long commands.
- If an error happens, explain it simply and fix one thing at a time.

## Repo conventions

- Every project lives in its own folder under `projects/` with a `package.json` that has `dev`
  (local preview) and `deploy` scripts. The VS Code tasks in `.vscode/tasks.json` and the
  `/deploy` command depend on this.
- New static sites are copied from `projects/01-website/`. New apps/MCP servers start with `cf init projects/<name>`.
- Folder names: lowercase-with-dashes. The folder name becomes the Worker name and URL.
- Slash commands live in `.claude/commands/` (`/check-setup`, `/new-website`, `/new-app`, `/new-mcp`, `/add-oauth`, `/deploy`).

## Cloudflare tooling

- Use the **`cf` CLI** (Cloudflare CLI 1.0), not Wrangler. Do not create `wrangler.jsonc`/`wrangler.toml`.
  - New Worker: `cf init <dir>` · local dev: `cf dev` · deploy: `cf deploy` · static folder: `cf deploy ./public`
  - Config lives in typed `cloudflare.config.ts` (`import { bindings, defineConfig } from "cf/config"`).
- Cloudflare docs often show only Wrangler commands. Translate them to `cf` using
  https://developers.cloudflare.com/cf/wrangler/reference/ or `cf cli search "<task>"`; do not guess from memory.
- **Look things up before writing Cloudflare code.** Use the `cloudflare-docs` MCP server
  (see `.mcp.json`) or `cf docs search "<query>"`. APIs here change month to month.
- Use `--dry-run` before any `cf` command you have not run before. Never pass `--force` to
  delete commands without the human's explicit OK.
- For static hosting use **Workers Static Assets**, not Cloudflare Pages (legacy for new projects).
- For MCP servers use `createMcpHandler` from `agents/mcp/server` with `@modelcontextprotocol/server`
  (stateless). `McpAgent` is deprecated.
- For MCP auth use `@cloudflare/workers-oauth-provider` 1.x: a separate `OAuthAuthorizationServer` Worker
  (KV `OAUTH_KV`, consent helpers, upstream GitHub/Google sign-in, allowlist that refuses all when empty,
  both CIMD and DCR enabled) and `OAuthResourceServer` around `createMcpHandler` via a Service Binding.
  Follow docs/03b-mcp-oauth.md. Never put client secrets in code or ask the human to paste them in chat.

## How to work

- One small, runnable step at a time. After each step, say how to verify it (`cf dev` + what to click/curl).
- Keep each project self-contained in `projects/<nn-name>/`.
- TypeScript, no framework unless asked. Prefer the platform (fetch, Request/Response, D1 SQL) over libraries.
- Secrets go in `.dev.vars` locally and `cf workers secrets` in production. Never commit them, never hard-code them.
- Do not run `cf deploy` or create DNS records / tunnels on your own. Ask the human first, since these change live infrastructure.

## The guide website (`guide/`)

`guide/` is a Vite + React site that renders `docs/*.md` as a step-by-step course
(live at https://vibe-code-guide.hanmukoh.workers.dev). It is maintainer-only: learners never need it.
Edit tutorial text in `docs/`, not in `guide/`. Keep the `> 💬` prefix on prompts for Claude and
one `##` heading per step. Don't deploy it unless the maintainer asks.
