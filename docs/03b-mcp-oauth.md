# 3b · Add a login (OAuth) to your MCP server

**Goal:** only **you** (and people you allow) can use your MCP server, from **ChatGPT, Claude,
Grok, or any AI app** that supports MCP. When you connect it, a login window pops up:
*"Sign in with GitHub → Allow"*, and then it just works.
**Time:** 1–2 hours. **Needs:** tutorial 3 finished, and a GitHub account.
**You learn:** what OAuth is, Cloudflare's OAuth library, consent screens, allowlists, secrets,
connecting to different AI apps.

> ⚠️ **Do this before your MCP server can read private data or change anything.** Without it, anyone
> who finds the URL can use your tools.

---

## OAuth in plain words

Think of a **hotel key card**:

1. The AI app (Claude/ChatGPT/…) tries to open your MCP server's door. It's locked (**401**).
2. The lock says *"get a key card at reception"* and points to your **login server**.
3. At reception you **prove who you are** (sign in with GitHub) and **approve** the app
   (*"Allow ChatGPT to use my tools?"*).
4. Reception gives the app a **key card (access token)** that opens **only your MCP server's door**.
5. The app uses the card on every request. Your tools know **who** is calling.

You build two small Workers:

![OAuth as a hotel key card, in five steps](images/oauth.svg)

| Piece | Cloudflare term | What it does |
|-------|-----------------|--------------|
| `my-auth` Worker | **Authorization server** (`OAuthAuthorizationServer`) | Login, consent, issues tokens |
| Your MCP Worker | **Resource server** (`OAuthResourceServer`) | Rejects requests without a valid token |
| GitHub / Google | **Upstream identity provider** | Proves who you are (you never store passwords) |
| KV namespace `OAUTH_KV` | Storage (a small key→value store) | Remembers apps, grants, and tokens |
| Service Binding | Worker-to-Worker link | MCP Worker asks `my-auth` "is this token valid?" privately |

All of this comes from Cloudflare's **Workers OAuth Provider** library
(`@cloudflare/workers-oauth-provider`, v1.x).

> Seen other tutorials that use `McpAgent`? That's the older style. Ignore them and follow this page.

> 💸 **Free-plan note.** Each login and token refresh saves a few small records in KV, which allows
> 1,000 saves a day for free. That's plenty for you and a few apps. If it ever runs out, logins fail
> until midnight UTC. You are never charged.

---

## Which AI apps can log in?

Each AI app introduces itself to your login server automatically. There are two ways apps do that
(called *CIMD* and *DCR*; you don't need to know the details), and we turn on **both** so every app works:

| AI app | Logs in with OAuth? | Notes |
|--------|---------------------|-------|
| **Claude** (claude.ai, Desktop, Code) | ✅ Yes | Settings → Connectors → *Add custom connector* |
| **Codex** (ChatGPT in VS Code) | ✅ Yes | Added in `.codex/config.toml`, then you log in once |
| **GitHub Copilot** (VS Code) | ✅ Yes | Added in `.mcp.json`; VS Code opens the login |
| **ChatGPT** | ✅ Yes (developer mode) | Custom connectors aren't offered on every ChatGPT plan |
| **Grok** | ⚠️ Maybe | grok.com → Connectors → *New Connector → Custom*. If its login doesn't work, use [Plan B](#plan-b-api-key-for-apps-without-oauth) |
| **MCP Inspector** | ✅ Yes | Great for testing |
| Cursor, VS Code, others | Usually ✅ | Most current MCP clients follow the MCP OAuth spec |

AI apps change these screens often. If a menu name below doesn't match, search the app's help for
"custom MCP connector".

---

## Step 1: Choose names and write down your URLs

You need both URLs before you create anything. Fill these in (`<you>` is your workers.dev subdomain;
see any earlier deploy output):

| | Value |
|---|---|
| Login Worker name | `my-auth` (its folder is `projects/03b-auth-server`, but the Worker and URL are named `my-auth`) |
| **ISSUER** (login Worker URL) | `https://my-auth.<you>.workers.dev` |
| **MCP_SERVER_URL** (your MCP endpoint) | `https://03-mcp-server.<you>.workers.dev/mcp` |
| GitHub callback URL | `https://my-auth.<you>.workers.dev/callback` |
| Your GitHub username (allowlist) | `<your-github-login>` |

## Step 2: Create a GitHub OAuth App

This is how your login server asks GitHub *"who is this person?"*.

1. Go to **https://github.com/settings/developers** → **OAuth Apps** → **New OAuth App**.
2. Fill in:
   - **Application name:** `My MCP login`
   - **Homepage URL:** your ISSUER URL
   - **Authorization callback URL:** your GitHub callback URL (from step 1)
3. **Register application** → **Generate a new client secret**.
4. Copy the **Client ID** and **Client secret** into a password manager or notepad.
   The secret is shown **once**. **Never** paste it into a chat, a file in git, or a screenshot.

> Prefer **Google** login (e.g. to use Google APIs in your tools later)? Same idea: Google Cloud
> Console → *APIs & Services → Credentials → OAuth client ID (Web application)*, with the same
> callback URL. Tell your AI "use Google instead of GitHub" in step 3.

## Step 3: Build the login Worker (`my-auth`)

Ask your AI:

> 💬 Create a new project with `cf init projects/03b-auth-server` (npm), Worker name `my-auth`.
> Install @cloudflare/workers-oauth-provider@latest and hono.
> Build an OAuth **authorization server** for my MCP server following Cloudflare's current docs
> (use the cloudflare-docs MCP: "MCP Authorization" and "Securing MCP servers"):
> - `OAuthAuthorizationServer` with issuer = env.ISSUER, resources = [env.MCP_SERVER_URL],
>   scopes ["mcp:read", "mcp:write"], `clientIdMetadataDocumentEnabled: true`, AND
>   `clientRegistrationEndpoint: "/oauth/register"` (so both ChatGPT and older clients work)
> - a consent page using the library's consent helpers (describeConsent / beginConsent / approveConsent / denyConsent)
> - "Sign in with GitHub" using beginUpstream / finishUpstream with PKCE, callback at /callback
> - an **allowlist**: env.ALLOWED_GITHUB_LOGINS (comma-separated). If it's empty, refuse everyone.
>   If the GitHub login is not on the list, show a clear "not allowed" page and do NOT call completeAuthorization
> - a **named** export `export class AuthServer extends WorkerEntrypoint` with `fetch` and `validateToken`
>   (the MCP server's Service Binding calls it by that name), and use it as the default export too
> - bindings in cloudflare.config.ts: KV `OAUTH_KV`, vars ISSUER and MCP_SERVER_URL and ALLOWED_GITHUB_LOGINS,
>   and the `global_fetch_strictly_public` compatibility flag. Create the KV namespace OAUTH_KV for me
>   (ask me first) and put its id in the config
> - access tokens that last a few hours, with refresh tokens, so apps don't log in over and over
> - secrets GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET are read from env, never written in code
>   (I'll put them in `.env.production` and deploy with `--secrets-file`)
> Explain each part in simple words when you're done.

Then have it check its own work on the 5 security-critical parts:

> 💬 Show me, in plain words, where each of these is handled, quoting the line: (1) the KV binding is named
> exactly OAUTH_KV; (2) the allowlist check runs before completeAuthorization() and an empty list refuses
> everyone; (3) the consent page uses the library's consent helpers; (4) the GitHub token in props is never
> logged or returned by a tool; (5) no secret values are written in any .ts file.

Every answer should be a clear "yes, here". If one isn't, ask it to fix that part.

The allowlist part should look roughly like this:

```ts
const allowed = (env.ALLOWED_GITHUB_LOGINS ?? "")
  .split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
if (allowed.length === 0) return new Response("Login is not configured.", { status: 503 });
if (!allowed.includes(user.login.toLowerCase())) {
  return new Response(`GitHub user ${user.login} is not allowed.`, { status: 403 });
}
// only now:
const { redirectTo } = await oauth.completeAuthorization({ request: original, userId: String(user.id),
  metadata: {}, scope: original.scope, props: { login: user.login } });
```

## Step 4: Lock your MCP server

Ask your AI:

> 💬 In projects/03-mcp-server, make the server an OAuth **resource server** following Cloudflare's
> "MCP Authorization" docs:
> - add a Service Binding `AUTH_SERVER` to the Worker `my-auth`, entrypoint `AuthServer`, in cloudflare.config.ts
> - add var MCP_SERVER_URL and AUTH_SERVER_URL (= ISSUER)
> - read env at the top level with `import { env } from "cloudflare:workers"`
> - wrap the existing `createMcpHandler` in `OAuthResourceServer` with
>   `validateToken: (env) => env.AUTH_SERVER.validateToken`
> - require scope `mcp:read` for everything; tools that change data also need `mcp:write`
>   (use `insufficientScope`)
> - add a `whoami` tool that returns the signed-in GitHub login using `getMcpAuthContext()`

The heart of it (from Cloudflare's docs):

```ts
import { env } from "cloudflare:workers";   // lets the config below read your vars

export default new OAuthResourceServer<Env, AuthProps>({
  resourceMetadata: {
    resource: env.MCP_SERVER_URL,            // tokens for any other server are rejected
    authorization_servers: [env.AUTH_SERVER_URL],
  },
  requiredScopes: ["mcp:read"],
  validateToken: (env) => env.AUTH_SERVER.validateToken,
  handler: {
    fetch(request, env, ctx) {
      if (!ctx.auth.scope.includes("mcp:read")) return insufficientScope(ctx.auth, ["mcp:read"]);
      return mcpHandler(request, env, ctx);  // tools read the user via getMcpAuthContext()
    },
  },
});
```

## Step 5: Secrets

In VS Code, create a new file `projects/03b-auth-server/.env.production` (the `.env.*` files are
already git-ignored, so they never go to GitHub) and paste in the two values from your GitHub OAuth App:

```
GITHUB_CLIENT_ID=paste-here
GITHUB_CLIENT_SECRET=paste-here
```

Save it. **Type the values into the file yourself. Don't paste them into the AI chat.**
The next step uploads them to Cloudflare as encrypted secrets with `cf deploy --secrets-file .env.production`
(the deploy skill does this for you when it sees the file).

## Step 6: Deploy (login Worker first!)

The MCP server links to `my-auth`, so `my-auth` must exist first.

```
/deploy 03b-auth-server
/deploy 03-mcp-server
```

(In Codex type `$deploy` instead of `/deploy`.) By hand, inside `projects/03b-auth-server`, the first
command is `cf deploy --secrets-file .env.production`.

> Testing OAuth on your own computer means running two Workers together plus a second GitHub OAuth
> App with `http://localhost` callbacks. That's an advanced setup. For learning, test on the deployed
> versions. Ask your AI if you want the local setup.

## Step 7: Test with MCP Inspector

```powershell
npx @modelcontextprotocol/inspector@latest
```

1. Transport **Streamable HTTP**, URL = your MCP_SERVER_URL → **Connect**.
2. You should be sent through: **consent page → GitHub → back**. (Use the Inspector's auth/OAuth settings if it doesn't start automatically.)
3. **List Tools** → run `whoami` → it shows your GitHub username. ✅
4. **Negative test:** ask your AI *"Temporarily set ALLOWED_GITHUB_LOGINS in my-auth to `nobody-test`
   and redeploy."* Log in again: you must be refused. ✅ Then ask it to put your username back and redeploy.

## Step 8: Connect your AI apps

**Claude (claude.ai / Desktop):** Settings → **Connectors** → **Add custom connector** → paste the
MCP_SERVER_URL → **Connect** → log in → Allow.

**Claude Code:** add the server to `.mcp.json` as in
[tutorial 3, step 5](03-mcp-server.md#step-5-deploy--connect-your-ai). Then type `/mcp` in Claude Code,
pick `my-tools`, and choose **Authenticate**.

**Codex (ChatGPT in VS Code):** add the server to `.codex/config.toml` exactly as in
[tutorial 3, step 5](03-mcp-server.md#step-5-deploy--connect-your-ai). Start a new Codex chat and ask it
to use `my-tools`; it opens the login in your browser. If it doesn't, ask Codex:
*"help me log in to the my-tools MCP server"*.

**GitHub Copilot (VS Code):** add the server to `.mcp.json` as in tutorial 3, step 5. VS Code shows a
sign-in prompt for `my-tools` → **Allow** → log in in the browser.

**Grok Build:** ask it to add the server (tutorial 3, step 5). It asks you to log in the first time
it uses a tool.

**ChatGPT:** Settings → **Apps & Connectors** → **Advanced settings** → turn on **Developer mode** →
**Create** (custom connector) → paste the MCP_SERVER_URL → Authentication: **OAuth** → Create →
log in → Allow. (Custom connectors need a ChatGPT plan that offers developer mode, and some workspaces
need an admin to allow them. If yours doesn't, use Codex in VS Code instead.)

**Grok:** grok.com → **Connectors** → **New Connector** → **Custom** → paste the MCP_SERVER_URL →
complete the login if it offers one. If Grok can't complete OAuth with your server, use Plan B.

Ask each app: *"Use my-tools whoami"*. It should answer with your GitHub username.

---

## Plan B: API key for apps without OAuth

Some apps and APIs (e.g. xAI's API "remote MCP" tool) send a fixed **bearer token** header instead
of doing a login flow. You can offer a *second* door that accepts a long random key:

> 💬 In projects/03-mcp-server, add a separate route `/mcp-key` that only accepts
> `Authorization: Bearer <MCP_API_KEY>` (secret from `.env.production`, compared in constant time).
> Check `/mcp-key` FIRST in the Worker's fetch, before OAuthResourceServer sees the request
> (otherwise it demands an OAuth login).
> On success, call createMcpHandler with `{ route: "/mcp-key", authContext: { props: { login: "api-key" } } }`.
> Read-only tools only on this route. Generate a strong random key with a PowerShell command that writes it
> straight into .env.production as MCP_API_KEY without printing it, and never show the key in this chat.

Treat that key like a password: anyone who has it can use those tools. Rotate it if it leaks
(set a new secret value and redeploy).

---

## Security checklist ✅

- [ ] Allowlist contains only people you trust, and an empty list refuses everyone
- [ ] Consent page shows **which app** and **where tokens go** before you click Allow
- [ ] Read vs. write tools are split by scope (`mcp:read` / `mcp:write`)
- [ ] No secrets in code, chats, screenshots, or git (`git status` lists no `.dev.vars` or `.env.production`)
- [ ] Tools never return or log tokens (`props`)
- [ ] Not-allowed accounts are refused (you tested it)

## Troubleshooting

| Problem | Likely cause / fix |
|---------|--------------------|
| GitHub says **"redirect_uri is not associated"** | The callback URL in the GitHub OAuth App must match exactly: `https://my-auth.<you>.workers.dev/callback` |
| AI app: "server does not implement OAuth" | MCP_SERVER_URL var doesn't match the URL you pasted (including `/mcp`), or the MCP Worker wasn't redeployed |
| Deploying the MCP server fails about `AUTH_SERVER` | Deploy `my-auth` first. Names must match (`my-auth`, entrypoint `AuthServer`) |
| `invalid_token` / always 401 after login | ISSUER/AUTH_SERVER_URL mismatch between the two Workers, or old token: remove and re-add the connector |
| ChatGPT: "Failed to resolve OAuth client" | Make sure both `clientIdMetadataDocumentEnabled` and `clientRegistrationEndpoint` are on, and the `global_fetch_strictly_public` flag is set. Then delete and re-create the connector |
| Logged in but `whoami` is empty | `props` not passed in `completeAuthorization()`, or the tool doesn't read `getMcpAuthContext()` |

## Learn more

- Cloudflare: [MCP Authorization](https://developers.cloudflare.com/agents/model-context-protocol/protocol/authorization/) ·
  [Securing MCP servers](https://developers.cloudflare.com/agents/model-context-protocol/guides/securing-mcp-server/) ·
  [Workers OAuth Provider 1.x](https://developers.cloudflare.com/changelog/post/2026-10-01-workers-oauth-provider-1x/)
- No-code alternative: [Secure MCP servers with Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/access-controls/ai-controls/secure-mcp-servers/)
- OpenAI: [Authentication for ChatGPT apps/plugins](https://developers.openai.com/plugins/build/auth)
- xAI: [Grok connectors](https://docs.x.ai/grok/connectors) · [Remote MCP (API)](https://docs.x.ai/developers/tools/remote-mcp)

Next → [4 · Tunnel to your home server](04-tunnel-home-server.md)
