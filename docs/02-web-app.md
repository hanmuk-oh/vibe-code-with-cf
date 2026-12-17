# 2 · Build a simple web application

**Goal:** a **guestbook**. Visitors leave a name and a message, and everyone sees the list.
It has a real frontend, a JSON API, and a SQL database, all in **one Worker**.
**You learn:** `cf init`, `cf dev`, Worker request handling, D1 (serverless SQLite), bindings, migrations.

**Time:** 1–2 hours. **Difference from tutorial 1:** a website only *shows* files. An *app* also
**runs code** and **remembers things** (in a database).

![The browser talks to one Worker, which serves the page and an API that reads and saves messages in a D1 database](images/web-app.svg)

> 🧑‍🏫 **How to use this tutorial:** paste the **💬 prompts** into your AI, one at a time. The
> code blocks show *roughly what it should produce*. You don't have to type them, but skim them
> so you know what's going on. Any command you can run yourself, you can also ask your AI to run.

## Step 1: Create the project

Ask your AI:

> 💬 Create a new Worker project with `cf init projects/02-guestbook` (use npm), then tell me how to run it.

Or in the terminal (**Terminal → New Terminal**):

```powershell
cf init projects/02-guestbook --package-manager npm
cd projects/02-guestbook
cf dev
```

Open http://localhost:5173 and you should see **"Hello World!"**. Stop `cf dev` with **Ctrl+C** when needed.

(Next time you can also use **Terminal → Run Task… → ▶ Run a project locally** → `02-guestbook`.)

`cf init` creates a Vite + TypeScript Worker. The files you care about:

| File | What it is |
|------|------------|
| `src/index.ts` | The Worker, which handles every request |
| `cloudflare.config.ts` | Typed config: name, bindings (database etc.) |
| `public/` | Static files served before the Worker runs (create it if missing) |
| `test/index.test.ts` | A test that runs in the real Workers runtime (`npm test`) |

Save a checkpoint: `/save-checkpoint` (Codex: `$save-checkpoint`).

## Step 2: Create the database

**D1** is Cloudflare's database: think of it as a spreadsheet the app can read and write. Let your AI
create it (it will ask before creating anything on your account):

> 💬 Create a D1 database called guestbook with `cf d1 create --name guestbook` (ask me first). Then, in
> projects/02-guestbook, add a D1 binding named DB with that database's id in cloudflare.config.ts.
> Check the cloudflare-docs MCP for the exact `bindings.d1()` syntax.

(A **binding** is the name your code uses to reach the database, here `DB`.)
> Then create a D1 migration that makes a `messages` table
> (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, body TEXT NOT NULL,
> created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP) and tell me the commands to apply it locally.

You should end up with roughly this (check the agent's work against it):

```ts
// cloudflare.config.ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "02-guestbook",
    entrypoint,
    compatibilityDate: "2026-12-17",
    env: {
      DB: bindings.d1({ id: "<DATABASE_ID>", name: "guestbook" }),
    },
    observability: { enabled: true }, // turns on logs
  },
});
```

```powershell
cf d1 migrations create create_messages          # creates migrations/0001_create_messages.sql
cf d1 migrations apply <DATABASE_ID> --local      # local dev DB
```

A **migration** is a small file that describes a change to the database's structure (here: "create a
`messages` table"). Running migrations in order rebuilds the same database anywhere.

> ⚠️ `cf d1 migrations apply` targets the **remote** (production) database unless you add `--local`.
> That's the opposite of Wrangler's default. Always type `--local` while developing.

## Step 3: Build the API

> 💬 Write the Worker in src/index.ts:
> - GET /api/messages returns the latest 50 messages as JSON, newest first
> - POST /api/messages accepts JSON {name, body}, validates (name 1–40 chars, body 1–500 chars,
>   trimmed), inserts with a prepared statement, returns 201 with the new row
> - anything else under /api returns 404 JSON
> Use `env.DB` and parameter binding (never string-concatenate SQL). Keep it in one file.

The core should look like this:

```ts
import { env } from "cloudflare:workers";

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/api/messages" && request.method === "GET") {
      const { results } = await env.DB
        .prepare("SELECT id, name, body, created_at FROM messages ORDER BY id DESC LIMIT 50")
        .all();
      return Response.json(results);
    }

    if (url.pathname === "/api/messages" && request.method === "POST") {
      const { name, body } = await request.json<{ name?: string; body?: string }>();
      // …validate…
      const row = await env.DB
        .prepare("INSERT INTO messages (name, body) VALUES (?, ?) RETURNING *")
        .bind(name, body)
        .first();
      return Response.json(row, { status: 201 });
    }

    return Response.json({ error: "not found" }, { status: 404 });
  },
} satisfies ExportedHandler;
```

**Check it works** (with `cf dev` running):

- Open http://localhost:5173/api/messages in the browser. You should see `[]` (an empty list).
- To add a message, open a **second** terminal (click the **+** at the top-right of the terminal panel) and run:

  ```powershell
  Invoke-RestMethod -Method Post -Uri http://localhost:5173/api/messages -ContentType "application/json" -Body '{"name":"Me","body":"first!"}'
  ```
  Refresh the browser: your message appears.
- Easiest of all: ask your AI *"test the API with a POST and a GET and show me the result"*.

<details><summary>🍎 Mac / 🐧 Linux</summary>

```sh
curl -X POST localhost:5173/api/messages -H 'content-type: application/json' -d '{"name":"Me","body":"first!"}'
curl localhost:5173/api/messages
```
</details>

## Step 4: Build the frontend

> 💬 Create public/index.html (+ a small CSS and JS file) for the guestbook: a form with name +
> message, and the list of messages below it. Use fetch() against /api/messages, no frameworks.
> Show "x minutes ago" times, disable the button while posting, show validation errors inline,
> and escape user content (use textContent, never innerHTML with user data).

Open http://localhost:5173, post a few messages, refresh, and they persist (local D1).

## Step 5: Harden it a bit

Pick a few of these, one prompt each:

> 💬 Add a test in test/index.test.ts that POSTs a message and then GETs it back. Run npm test.

> 💬 Add basic spam protection: reject bodies containing more than 2 links, and limit each IP
> (CF-Connecting-IP header) to 5 posts per minute using a D1 table. Check docs for a better
> Cloudflare-native option (Rate Limiting binding / Turnstile) and tell me the trade-offs first.

> 💬 Run `npm run check` and fix all lint and type errors.

## Step 6: Deploy

Easiest: use the deploy skill, **`/deploy 02-guestbook`** (Codex: **`$deploy 02-guestbook`**). It checks the code, offers to create the
table in the live database, shows a dry run, and asks before publishing.

By hand, from `projects/02-guestbook`:

```powershell
cf d1 migrations apply <DATABASE_ID>   # ⚠️ no --local = creates the table in the LIVE database
npm run check
cf deploy --dry-run
cf deploy
```

Open `https://02-guestbook.<you>.workers.dev` and sign your own guestbook. 🎉

> 💸 Anyone can post to a public guestbook. If spam bots ever use up the free daily database writes,
> posting shows an error until midnight UTC. You're never billed. Step 5's spam protection (or free
> **Turnstile**) keeps bots out.

Look at the data in production:

```powershell
cf d1 query <DATABASE_ID> --sql "SELECT * FROM messages ORDER BY id DESC LIMIT 5"
```

Or open the dashboard: **Storage & Databases → D1 → guestbook → Console**.

Live logs while you click around:

```powershell
cf observability tail --worker 02-guestbook
```

(This needs `observability: { enabled: true }` in `cloudflare.config.ts`, as in the example above, and a deploy after adding it.
No terminal? Dashboard → **Workers & Pages** → **02-guestbook** → **Logs** → **Live**.)

## ✅ Checkpoint

- [ ] API works locally (the page loads and a test post works)
- [ ] Frontend posts and lists messages
- [ ] Deployed, and production DB has your message
- [ ] At least one test passes

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| `no such table: messages` locally | You forgot `cf d1 migrations apply <ID> --local` |
| …same, but in production | You forgot the remote `cf d1 migrations apply <ID>` |
| `env.DB` is undefined / type error | Binding name in `cloudflare.config.ts` must be exactly `DB`. Restart `cf dev` |
| `cf deploy` stops talking about Wrangler | You (or the agent) created a `wrangler.jsonc`. Delete it, this project uses `cloudflare.config.ts` |

Next → [3 · MCP server](03-mcp-server.md)
