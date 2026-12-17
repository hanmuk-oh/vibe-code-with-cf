# 3 · Build a remote MCP server

**Goal:** your own **MCP server** running on Cloudflare, so Claude (Code, Desktop, claude.ai) or any
MCP client can call *your* tools from anywhere.
**You learn:** what MCP is, the Agents SDK's `createMcpHandler`, testing with MCP Inspector,
connecting clients, reusing a D1 database, and why auth matters.

## What is MCP, in 30 seconds

The **Model Context Protocol** is a standard way to give an AI app **tools** (functions it can call),
**resources** (data it can read) and **prompts**. A *remote* MCP server is just an HTTPS endpoint
(`https://…/mcp`) that speaks the protocol over **Streamable HTTP**. A Worker fits this well: it's
global, cheap, scales to zero, and can use your D1 / KV / R2 directly.

```
Claude ──HTTP──► https://my-mcp.<you>.workers.dev/mcp ──► your tool code ──► D1 / APIs
```

> Current recommended API (Dec 2026): **`createMcpHandler`** from `agents/mcp/server`, which is stateless and
> needs no Durable Object. Older tutorials use `McpAgent`. That class is now **deprecated**, so ignore those.

**Why you'd want this:** Claude can already chat. With your own MCP server, it can also *do things
for you*: look up your data, call a service, use your home tools. You decide exactly which.

> 🧑‍🏫 As in tutorial 2: paste the quoted prompts into Claude, and the code blocks show what to expect.

## Step 1: Create the project

Ask Claude:

> Create projects/03-mcp-server with `cf init` (npm), then install agents, @modelcontextprotocol/server and zod in it.

Or in the terminal:

```powershell
cf init projects/03-mcp-server
cd projects/03-mcp-server
npm i agents @modelcontextprotocol/server zod
```

> `@modelcontextprotocol/server` is a peer dependency of `agents`. If npm warns about a version
> mismatch, install the exact version it asks for (`npm view agents peerDependencies`).

## Step 2: A first tool

Prompt the agent:

> In projects/03-mcp-server, turn src/index.ts into a stateless remote MCP server using
> createMcpHandler from "agents/mcp/server" and McpServer from "@modelcontextprotocol/server",
> served at /mcp. Look up the current API in the cloudflare-docs MCP first.
> Add one tool `roll_dice` with input {sides: int 2–100, count: int 1–10} that returns the rolls and the total.
> Any path other than /mcp should return a short plain-text description of the server.

Expected shape (this is the official pattern):

```ts
import { createMcpHandler } from "agents/mcp/server";
import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

function createServer() {
  const server = new McpServer({ name: "my-tools", version: "1.0.0" });

  server.registerTool(
    "roll_dice",
    {
      description: "Roll one or more dice",
      inputSchema: { sides: z.number().int().min(2).max(100), count: z.number().int().min(1).max(10) },
    },
    async ({ sides, count }) => {
      const rolls = Array.from({ length: count }, () => 1 + Math.floor(Math.random() * sides));
      const total = rolls.reduce((a, b) => a + b, 0);
      return { content: [{ type: "text", text: `Rolls: ${rolls.join(", ")} (total ${total})` }] };
    },
  );

  return server;
}

export default {
  fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/mcp") return createMcpHandler(createServer)(request, env, ctx);
    return new Response("my-tools MCP server, connect to /mcp");
  },
} satisfies ExportedHandler;
```

The handler builds a **fresh server per request**, so don't keep state in variables. Anything
that must persist goes in D1/KV/R2.

## Step 3: Test it locally with MCP Inspector

You need **two terminal tabs** (open a second one with **Ctrl+Shift+T**).

Tab 1, in `projects/03-mcp-server`:

```powershell
cf dev
```

Tab 2:

```powershell
npx @modelcontextprotocol/inspector@latest
```

The Inspector opens in your browser. It's a test app that pretends to be Claude.

In the Inspector: Transport **Streamable HTTP** → URL `http://localhost:5173/mcp` → **Connect** →
**List Tools** → run `roll_dice`. ✅

(Inspector and `cf dev` may both want port 5173. If so, run `cf dev --port 8788` and use that URL.)

## Step 4: Give it useful tools (vibe!)

The fun part. Some ideas, one prompt each:

> Add a tool `guestbook_latest` that returns the latest N guestbook messages. Bind this Worker to the
> SAME D1 database as projects/02-guestbook (binding DB, same id) and query it read-only.

> Add a tool `fetch_page_title` that takes a URL, fetches it, and returns the <title>. Reject
> non-http(s) URLs and anything on private IP ranges. Time out after 5 seconds.

> Add a tool `world_clock` that takes a list of IANA time zones and returns the current time in each,
> using Intl.DateTimeFormat (no external APIs).

> Add an MCP *resource* `about://me` that returns a short markdown bio, and a *prompt*
> `summarize_guestbook`. Check docs for registerResource / registerPrompt.

Retest in the Inspector after each one.

## Step 5: Deploy & connect Claude

In Claude: **`/deploy 03-mcp-server`**, or by hand:

```powershell
npm run check
cf deploy
```

You get a URL like `https://03-mcp-server.<you>.workers.dev`. Your server lives at that URL **plus `/mcp`**.
(To change the name, edit `name` in `cloudflare.config.ts` and deploy again.)

Test the live server with the Inspector (same as step 3, with the `https://…/mcp` URL).

**Claude Code** (run in the VS Code terminal):

```powershell
claude mcp add --transport http my-tools https://<your-worker>.workers.dev/mcp
```

Start a new Claude chat so it picks up the new server.

Then in Claude Code: *"Roll 3d20 with my-tools"* or *"What's the latest in my guestbook?"*

**Claude Desktop / claude.ai:** Settings → Connectors → **Add custom connector** → paste the `/mcp` URL.

## Step 6: Security (read this before adding real tools)

Right now **anyone with the URL can call your tools**. That's fine for dice. It is **not** fine for
tools that write data, spend money, or read private info.

Options, from simple to full:

1. **Keep it read-only and harmless.** Good for learning.
2. **Shared secret header.** Store a token with `cf workers secrets` and reject requests missing
   `Authorization: Bearer <token>`. Most clients let you set custom headers.
3. **Cloudflare Access** in front of the Worker (Zero Trust → Access → Applications), so only your identity gets in.
4. **Full OAuth** (the proper MCP way). Ask the agent:
   > Using the cloudflare-docs MCP, add OAuth to this MCP server following Cloudflare's
   > "remote MCP server with authentication" guide, using GitHub as the identity provider.
   > Explain each step before writing code.

## ✅ Checkpoint

- [ ] Inspector lists and runs your tools locally
- [ ] Deployed server works in the Inspector
- [ ] Claude Code calls one of your tools
- [ ] You picked a security option for anything that isn't harmless

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| Inspector: connection refused | Wrong port, or `cf dev` not running. Use the URL `cf dev` printed + `/mcp` |
| Error mentioning `node:` modules | Ask the agent to check whether the `nodejs_compat` compatibility flag is needed and add it in `cloudflare.config.ts` |
| Tutorial uses `McpAgent` / `@modelcontextprotocol/sdk` | That's the old API. Use `createMcpHandler` + `@modelcontextprotocol/server` |
| Claude doesn't see new tools | Remove and re-add the server, or restart the client. Tool lists are cached |

Next → [4 · Tunnel to your home server](04-tunnel-home-server.md)
