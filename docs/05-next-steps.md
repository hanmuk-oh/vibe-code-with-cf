# 5 · Where to go next

You can now ship static sites, full-stack apps, MCP servers, and reach home services safely.
Here are building blocks to combine, each with a starter prompt.

## Building blocks

| Product | Use it for | Starter prompt |
|---------|-----------|----------------|
| **KV** | Fast global key-value store for things read often and changed rarely (settings, short links). Free: 1,000 writes a day | *"Store a site banner message in KV and show it on the guestbook page."* |
| **R2** ⚠️ needs a card | File/object storage, no egress fees. Asks for a payment card and **bills** past 10 GB / 1M uploads a month | *"Let guestbook posts attach one image, stored in R2, max 2 MB."* |
| **Workers AI** | Run LLMs, embeddings, image models at the edge. Free: 10,000 "neurons" a day, then errors (a few big models need the paid plan) | *"Add an MCP tool that summarises the guestbook with a Workers AI model."* |
| **Cron Triggers** | Scheduled jobs | *"Every day at 08:00 UTC, delete guestbook messages older than 30 days."* |
| **Queues / Workflows** | Background and multi-step durable jobs | *"Send a webhook to me for every new message, with retries, via a Queue."* |
| **Durable Objects** | Real-time state, WebSockets, per-room coordination | *"Make the guestbook live-update for all open tabs using a Durable Object with the WebSocket Hibernation API."* (Hibernation matters: open connections that don't hibernate use up the free allowance) |
| **Turnstile** | Invisible CAPTCHA | *"Protect the guestbook form with Turnstile."* |
| **Access** ⚠️ card at sign-up | Login for anything. Needs Zero Trust, whose Free plan asks for a card but doesn't charge | *"Put Cloudflare Access in front of an /admin page that can delete messages."* |

Before you start any of these, ask your AI to check the cost first:

> 💬 Before writing code, look up the Free plan limits for <product> in the Cloudflare docs. Tell me in
> plain words whether this could cost money or ask for a card, and what happens if I hit the limit.

## Project ideas (mix and match)

1. **Link shortener**: Worker + KV, with an MCP tool so your AI can create short links for you.
2. **Home dashboard**: a Worker page that shows status from home services. Reuse the capstone's Workers VPC
   bridge (no domain, no card) and the login from tutorial 3b.
3. **Personal knowledge MCP**: keep notes in D1, add Workers AI embeddings, and expose `search_notes` to your
   AI. (Vectorize can make search faster: check its free allowance first. Skip R2, it needs a card.)
4. **Webhook inbox**: catch GitHub/Stripe webhooks, store in D1, browse them on a page. Have the AI check the
   webhook signature so strangers can't fill your database, and keep only the latest few hundred.

## Good habits for shipping

- **Previews before prod.** Ask: *"Make a preview deploy of this project with `cf previews deploy` and give me
  the URL."* You get a test address; your live site doesn't change.
- **Git-connected builds.** Dashboard → Worker → Settings → Builds, so every push deploys.
- **Logs.** Ask: *"Turn on observability and show me the live logs of <name> while I click around."*
- **Secrets.** `cf workers secrets update` (prod) and `.dev.vars` (local). Never in code.
- **Costs.** Dashboard → **Billing** / Workers **Metrics**. The free plan has daily limits and returns errors instead of charging you.
  Everything in the table above has a free allowance. R2 needs a card on file and Access asks for one at
  sign-up. Moving to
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
