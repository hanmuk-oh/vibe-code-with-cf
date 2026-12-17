# 7 · Capstone: ChatGPT talks to your home server

**Goal:** ask ChatGPT *"how's my home computer doing?"* or *"add 'buy milk' to my home notes"*, and
have it **really** reach a small service running on **your own computer or VPS**, safely:

![ChatGPT logs in with OAuth to your MCP Worker on Cloudflare. The Worker reaches your home service through a Cloudflare Tunnel, either privately with Workers VPC or with an Access service token](images/capstone.svg)

**ChatGPT → (OAuth login) → your MCP Worker → (Workers VPC *or* a service token) → Cloudflare Tunnel → your home service**

Every arrow is something you've built in an earlier tutorial. This one connects them.
**Time:** 1–2 hours. **You need:** tutorials 3 and 3b done (an MCP server with a login), and
`cloudflared` installed (tutorial 0).

> 🧑‍🏫 As before: paste the 💬 prompts into your AI, one at a time. Code blocks show roughly what to expect.

---

## What you'll build, and which road to take

| Piece | What it is | Where it runs |
|-------|------------|---------------|
| **Home API** (`projects/07-home-api`) | A tiny service: your computer's status + a notes list | **Your** PC, a Raspberry Pi, or a VPS |
| **Tunnel** | `cloudflared` keeps an outgoing connection to Cloudflare. No router ports opened | Same machine as the Home API |
| **The bridge** | How the Worker is allowed through the tunnel (pick one below) | Cloudflare |
| **MCP Worker** (`projects/03-mcp-server`) | Your MCP server from tutorial 3, with new **home tools** | Cloudflare |
| **Login** (`my-auth`) | The OAuth login from tutorial 3b. Only *you* can use the tools | Cloudflare |

**Pick your bridge:**

| | **A · Workers VPC** *(recommended)* | **B · Access service token** |
|---|---|---|
| Needs your own domain? | **No** | Yes (`home-api.yourdomain.com`) |
| Is the home service on the public internet? | **No.** Only your Worker can reach it | Yes, but locked behind Cloudflare Access |
| Status | Beta (free on all plans; details may change) | Stable |
| Extra requirement | Tunnel must allow outgoing **UDP 7844** (most home networks do) | A domain on Cloudflare |
| Cost | **$0, no card** | A domain (about $5–11/year). Zero Trust Free asks for a card but doesn't charge |

No domain? Take **A**. Already have a domain, or A doesn't work on your network? Take **B**.

> 🔐 Three locks protect your home: **(1)** only you can log in to the MCP server (OAuth allowlist),
> **(2)** only your Worker can get through the bridge (VPC binding or service token), **(3)** the home
> API itself checks a secret key. Even if one lock fails, the others hold.

---

## Step 1: Run the home API on your machine

The starter is ready in `projects/07-home-api`. It needs only Node.js (no installs).

On the machine that will be your "home server" (your PC is fine to start), open a terminal in the
course folder:

```powershell
cd projects/07-home-api
npm run make-key
npm start
```

`make-key` creates a long random password in `projects/07-home-api/.home-api-key` (git-ignored).
`npm start` prints `✓ Home API running at http://127.0.0.1:8765`. Leave it running.

Test it in a **second terminal** (the **+** in the terminal panel):

```powershell
$key = Get-Content projects/07-home-api/.home-api-key
Invoke-RestMethod http://127.0.0.1:8765/status -Headers @{ "X-Home-Key" = $key }
```

You see your computer's name, uptime and free memory. ✅ Without the header you get **401**: that's lock 3.

<details><summary>🐧 Using a VPS or Raspberry Pi instead?</summary>

Let your AI do the server work:

> 💬 Help me copy projects/07-home-api to my server at <its address> (I log in as <user>), install Node 24
> there, run make-key.mjs, and set it up to start at boot using home-api.service.example. Show each command
> and ask before running it.

Install the tunnel connector in step 2 on **that** machine too.
</details>

> 💡 The home API only listens on `127.0.0.1`: other devices on your Wi-Fi can't reach it, and neither
> can the internet. The tunnel, running on the same machine, is the only door.

## Step 2: Connect the machine with a tunnel

Create a **remotely-managed tunnel** exactly like [tutorial 4, Part B](04-tunnel-home-server.md#part-b-permanent-tunnel-with-your-domain-recommended-dashboard-managed),
steps B1–B2 only (those two steps **don't need a domain**) (dashboard → **Networking → Tunnels** → **Create a tunnel** → name it `home` →
install the connector with the token on this machine).

- **Don't** add a published route yet (that's only for road B).
- Wait until the tunnel shows **HEALTHY**.
- Copy the **Tunnel ID** (a long code like `c0ffee12-…`) from the tunnel's page. You need it next.

> Road A needs `cloudflared` **2025.7.0 or newer** (`cloudflared --version`; update with
> `winget upgrade Cloudflare.cloudflared`, then restart the PC so the tunnel service uses the new version).

## Step 3A: Road A · Workers VPC (no domain)

A **VPC Service** tells Cloudflare: *"through tunnel `home`, the address `127.0.0.1:8765` is the
home API"*. Your Worker gets a private binding to it. Nothing becomes public.

**In the dashboard** (easiest): **Workers & Pages → VPC** (or search "Workers VPC") → **VPC Services**
→ **Create**:

| Field | Value |
|-------|-------|
| Service name | `home-api` |
| Tunnel | `home` |
| Host or IP address | `127.0.0.1` |
| Ports | **Provide port values** → HTTP `8765` |

**Create service**, then copy the **Service ID**.

<details><summary>Or with the terminal (cf)</summary>

```powershell
cf workers-vpc services create --name home-api --type http --host-ipv4 127.0.0.1 --host-network-tunnel-id YOUR_TUNNEL_ID --http-port 8765 --dry-run
```

Check the preview, run it again without `--dry-run`, and copy the `id` from the result.
</details>

Then skip to **Step 4**.

## Step 3B: Road B · Service token (your domain)

Here the home API gets a public address, but Cloudflare Access only lets in requests carrying your
Worker's **service token** (a machine password with two parts: Client ID + Client Secret).

1. **Publish it.** In the tunnel → **Published application routes** → **Add**: subdomain `home-api`,
   your domain, service **HTTP** `127.0.0.1:8765`.
2. **Make a service token.** **Zero Trust → Access controls → Service credentials → Service Tokens →
   Create Service Token**. Name it `mcp-worker`. Copy the **Client ID** and **Client Secret** into a
   safe note *now* (the secret is shown only once). **Don't** paste them into the AI chat.
3. **Lock the door.** **Access → Applications → Add an application → Self-hosted**, domain
   `home-api.yourdomain.com`. Add a policy with Action **Service Auth**, Include → **Service Token** →
   `mcp-worker`. Save.
4. **Test that it's locked.** Open `https://home-api.yourdomain.com/status` in a browser: you must
   get a Cloudflare error page, **not** your data. ✅

## Step 4: Give your MCP server home tools

Now teach the MCP Worker from tutorial 3 to call the home API. Paste **one** of these, depending on
your road:

> 💬 Road A. In projects/03-mcp-server, add a Workers VPC Service binding HOME_API (bindings.vpcService
> with my service id, and remote: true so `cf dev` can reach my real home service) in cloudflare.config.ts. Look up the current Workers VPC binding
> API in Cloudflare's docs first. Add a secret HOME_API_KEY. Create a helper homeFetch(path, init) that
> calls env.HOME_API.fetch("http://127.0.0.1:8765" + path) with header X-Home-Key, a 10 second timeout,
> and a friendly error if home is offline. Then add three MCP tools: home_status (GET /status),
> home_notes (GET /notes), home_add_note (POST /notes with {text}, max 500 characters).
> home_add_note needs the mcp:write scope; the others mcp:read. Never return the key or raw errors.

> 💬 Road B. In projects/03-mcp-server, add a var HOME_API_URL = https://home-api.mydomain.com (I'll tell
> you my domain) and secrets HOME_API_KEY, HOME_ACCESS_CLIENT_ID, HOME_ACCESS_CLIENT_SECRET. Create a
> helper homeFetch(path, init) that fetches HOME_API_URL + path with headers CF-Access-Client-Id,
> CF-Access-Client-Secret and X-Home-Key, a 10 second timeout, and a friendly error if home is offline
> or Access says no. Then add three MCP tools: home_status (GET /status), home_notes (GET /notes),
> home_add_note (POST /notes with {text}, max 500 characters). home_add_note needs the mcp:write scope;
> the others mcp:read. Never return secrets or raw errors.

It should look roughly like this (road A):

```ts
async function homeFetch(env: Env, path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  headers.set("X-Home-Key", env.HOME_API_KEY);
  if (init.body) headers.set("content-type", "application/json");
  const res = await env.HOME_API.fetch(`http://127.0.0.1:8765${path}`, {
    ...init,
    headers,
    signal: AbortSignal.timeout(10_000),
  });
  if (res.status === 401) throw new Error("Home rejected the key: HOME_API_KEY doesn't match .home-api-key");
  if (!res.ok) throw new Error(`Home answered ${res.status}`);
  return res.json();
}
```

**Secrets.** Open `projects/03-mcp-server/.env.production` (create it if it doesn't exist; it's
git-ignored). If it already has lines from tutorial 3b, keep them and **add** this one:

```
HOME_API_KEY=paste the text from projects/07-home-api/.home-api-key
```

Road B adds two more lines: `HOME_ACCESS_CLIENT_ID=…` and `HOME_ACCESS_CLIENT_SECRET=…`.

> 🔑 Never paste these values into the AI chat. Copy them between files yourself.

## Step 5: Deploy and test

Go to the MCP server's folder (from the course folder), then deploy with the secrets file. Look at the dry
run first:

```powershell
cd projects/03-mcp-server
cf deploy --secrets-file .env.production --dry-run
cf deploy --secrets-file .env.production
```

(Or use the deploy skill, `/deploy 03-mcp-server` (Codex: `$deploy 03-mcp-server`), and tell it to use `.env.production` for secrets.)

Test with the MCP Inspector, as in [tutorial 3b, step 7](03b-mcp-oauth.md#step-7-test-with-mcp-inspector):

```powershell
npx @modelcontextprotocol/inspector@latest
```

Log in, **List Tools**, run `home_status`. You should see your home computer's name. ✅
Then run `home_add_note` with `{"text":"hello from the cloud"}`, and check it arrived:

```powershell
$key = Get-Content ../07-home-api/.home-api-key
Invoke-RestMethod http://127.0.0.1:8765/notes -Headers @{ "X-Home-Key" = $key }
```

## Step 6: Connect ChatGPT

<details data-ai="chatgpt"><summary>ChatGPT (Codex)</summary>

**ChatGPT website or app** (Plus, Pro, Business; custom MCP servers aren't offered on every plan):
Settings → **Apps & Connectors** → **Advanced settings** → **Developer mode** on → **Create**
→ paste `https://03-mcp-server.<you>.workers.dev/mcp` → Authentication **OAuth** → log in → Allow.
In a new chat, turn on your connector and ask: *"How's my home computer doing?"*

**ChatGPT Go, or no Developer mode?** Use **Codex in VS Code**, it's part of your ChatGPT plan.
Add your server to `.codex/config.toml` as in
[tutorial 3, step 5](03-mcp-server.md#step-5-deploy--connect-your-ai), start a new Codex chat, and
ask *"Use my-tools: how's my home computer doing?"*. Codex opens the login in your browser.

</details>

<details data-ai="claude"><summary>Claude</summary>

claude.ai / Claude Desktop: Settings → **Connectors** → **Add custom connector** → paste
`https://03-mcp-server.<you>.workers.dev/mcp` → log in → Allow. Claude Code in VS Code: add it to
`.mcp.json` as in [tutorial 3, step 5](03-mcp-server.md#step-5-deploy--connect-your-ai).

</details>

<details data-ai="copilot"><summary>GitHub Copilot</summary>

Add the server to `.mcp.json` as in [tutorial 3, step 5](03-mcp-server.md#step-5-deploy--connect-your-ai).
VS Code asks you to sign in to `my-tools` → **Allow** → log in. Use **Agent** mode.

</details>

<details data-ai="grok"><summary>Grok</summary>

grok.com → **Connectors** → **New Connector** → **Custom** → paste the `/mcp` URL and complete the
login. If Grok can't log in with OAuth, use [Plan B from tutorial 3b](03b-mcp-oauth.md#plan-b-api-key-for-apps-without-oauth)
(read-only tools only).

</details>

Try these:

- *"How's my home computer doing?"* → calls `home_status`
- *"Add 'water the plants' to my home notes."* → calls `home_add_note` (the app may ask you to confirm)
- *"What's on my home notes?"* → calls `home_notes`

🎉 **That's the whole chain**: an AI app → a login → your code on Cloudflare → a private tunnel →
a machine in your house.

## Step 7: Make it always-on

Right now it stops when you close the terminal or the PC sleeps.

- **Windows PC:** ask your AI:

  > 💬 Help me start projects/07-home-api automatically when Windows starts, using Task Scheduler: run
  > "node server.mjs" in that folder with the full path to node.exe, whether I'm logged in or not, hidden,
  > and restart it if it stops. Show me each click or command and ask before changing anything.

  To check: restart the PC, **don't** log in, and ask ChatGPT on your phone *"how's my home computer doing?"*

  Also stop the PC from sleeping: **Settings → System → Power → Sleep: Never** (when plugged in).
  The tunnel itself is already a Windows service from step 2.
- **VPS / Raspberry Pi:** use [`home-api.service.example`](../projects/07-home-api/home-api.service.example) (systemd).

## Security checklist

- [ ] The OAuth allowlist (tutorial 3b) contains **only** you
- [ ] `home_add_note` requires the `mcp:write` scope
- [ ] Road A: there is **no** published route for the home API. Road B: the browser test in step 3B is blocked
- [ ] `.home-api-key`, `.env.production` and the service token are **not** in git (`git status` doesn't list them)
- [ ] The home API listens on `127.0.0.1` only
- [ ] You know how to switch it off: stop `npm start`, or delete the tunnel in the dashboard

> Want to connect something real later, like Home Assistant? Same pattern: put its address in the VPC
> Service (or route), and give the Worker a token for it. Keep write tools behind `mcp:write`, and
> start with read-only ones.

## ✅ Checkpoint

- [ ] The home API answers on `127.0.0.1:8765` with your key, and refuses without it
- [ ] The tunnel shows **HEALTHY**
- [ ] `home_status` works in the MCP Inspector
- [ ] ChatGPT (or Codex) answers *"how's my home computer doing?"* with real data
- [ ] A note added from the AI shows up in `/notes`

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| Tool says "home is offline" | Is `npm start` still running? Is the tunnel **HEALTHY**? Is the PC asleep? |
| Road A: `ProxyError: dns_error` or timeouts | The tunnel must use QUIC: allow outgoing **UDP 7844** on your firewall/router, and don't force `--protocol http2`. Update `cloudflared` |
| Road A: permission error creating the VPC Service | You need the **Connectivity Directory Admin** role (account owners have it) |
| Road B: tool gets a login page or **403** | Policy action must be **Service Auth** (not Allow), and the token selected. Check the two secrets |
| **401** from the home API | `HOME_API_KEY` in `.env.production` doesn't match `.home-api-key`. Fix it and deploy again |
| ChatGPT doesn't show the new tools | Refresh the connector (Settings → Apps & Connectors), or start a new chat |

🏁 **You finished the course.** You now have every building block. Ideas for what to build next:
[5 · Where to go next](05-next-steps.md) · [6 · Build your own](06-build-your-own.md).
