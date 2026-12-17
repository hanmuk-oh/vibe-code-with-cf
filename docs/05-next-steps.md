# 5 · Where to go next

You can now ship static sites, full-stack apps, MCP servers, and reach home services safely.
Here are building blocks to combine, each with a starter prompt.

## Building blocks

| Product | Use it for | Starter prompt |
|---------|-----------|----------------|
| **KV** | Fast global key-value (config, cache, sessions) | *"Add a KV binding and cache the guestbook list for 30s."* |
| **R2** ⚠️ needs a card | File/object storage, no egress fees. Asks for a payment card and **bills** past 10 GB / 1M uploads a month | *"Let guestbook posts attach one image, stored in R2, max 2 MB."* |
| **Workers AI** | Run LLMs, embeddings, image models at the edge. Free: 10,000 "neurons" a day, then errors (a few big models need the paid plan) | *"Add an MCP tool that summarises the guestbook with a Workers AI model."* |
| **Cron Triggers** | Scheduled jobs | *"Every day at 08:00 UTC, delete guestbook messages older than 30 days."* |
| **Queues / Workflows** | Background and multi-step durable jobs | *"Send a webhook to me for every new message, with retries, via a Queue."* |
| **Durable Objects** | Real-time state, WebSockets, per-room coordination | *"Make the guestbook live-update for all open tabs using a Durable Object + WebSocket."* |
| **Turnstile** | Invisible CAPTCHA | *"Protect the guestbook form with Turnstile."* |
| **Access** | Login for anything | *"Put Cloudflare Access in front of an /admin page that can delete messages."* |

Before any of these, the agent should check the `cloudflare-docs` MCP, and so should you.
`cf cli search "<task>"` finds the CLI command.

## Project ideas (mix and match)

1. **Link shortener**: Worker + KV, with an MCP tool so your AI can create short links for you.
2. **Home dashboard**: a Worker page behind Access that shows status from home services via your tunnel.
3. **Personal knowledge MCP**: upload notes to R2, embed with Workers AI, search with Vectorize, and expose `search_notes` to your AI.
4. **Webhook inbox**: catch GitHub/Stripe webhooks, store in D1, browse them on a page.

## Good habits for shipping

- **Previews before prod.** `cf previews deploy` gives you a URL for a branch without touching production.
- **Git-connected builds.** Dashboard → Worker → Settings → Builds, so every push deploys.
- **Logs.** `cf observability tail --worker <name>` (turn on `observability` in `cloudflare.config.ts` first), or Workers Observability in the dashboard.
- **Secrets.** `cf workers secrets update` (prod) and `.dev.vars` (local). Never in code.
- **Costs.** Dashboard → **Billing** / Workers **Metrics**. The free plan has daily limits and returns errors instead of charging you.
  Everything in the table above has a free allowance **except** that R2 needs a card on file. Moving to
  **Workers Paid** ($5/month) is the moment usage can start costing money; only do it on purpose.

Ready to build your own idea? → [6 · Build your own](06-build-your-own.md)

## References

- `cf` CLI docs: https://developers.cloudflare.com/cf/
- Wrangler → `cf` command map: https://developers.cloudflare.com/cf/wrangler/reference/
- Workers Static Assets: https://developers.cloudflare.com/workers/static-assets/
- D1: https://developers.cloudflare.com/d1/
- Remote MCP servers: https://developers.cloudflare.com/agents/model-context-protocol/guides/remote-mcp-server/
- Cloudflare Tunnel: https://developers.cloudflare.com/tunnel/
- Docs index for LLMs: https://developers.cloudflare.com/cf/llms.txt
