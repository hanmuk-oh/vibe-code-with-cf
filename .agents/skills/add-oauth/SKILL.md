---
name: add-oauth
description: "Add a login (OAuth) to one of the learner's MCP servers so only allowed people can use it from ChatGPT, Claude, Copilot, Grok or other AI apps. Use when the learner wants to protect, secure or lock their MCP server, or add sign-in with GitHub or Google."
---

# Add a login to an MCP server

The learner is a beginner, probably not technical, often on Windows with PowerShell 7 in VS Code.
Use plain language and explain any jargon in one short phrase. Follow the rules in AGENTS.md. Follow `docs/03b-mcp-oauth.md` exactly.

MCP project: the folder the learner named. If they didn't, list folders in `projects/` that use
`createMcpHandler` and ask.

1. Ask: GitHub or Google login? Which usernames/emails are allowed? What is their workers.dev subdomain
   (the part before `.workers.dev` in the address an earlier deploy printed; or dashboard → **Workers & Pages**,
   shown on the right)? Then show the address table from the tutorial.
2. Walk them through creating the OAuth app at GitHub/Google (they click; you give the exact values).
   **Never ask them to paste the client secret into the chat.** They type it into `.env.production`
   (used with `cf deploy --secrets-file .env.production`) themselves. It's git-ignored. We test on the deployed
   Workers; set up local OAuth testing only if they ask.
3. Look up current APIs in Cloudflare's docs ("MCP Authorization", "Securing MCP servers") before writing
   code. Use `@cloudflare/workers-oauth-provider` 1.x: `OAuthAuthorizationServer` in a separate Worker
   (`projects/03b-auth-server`, Worker name `my-auth`, as in the tutorial), `OAuthResourceServer` around `createMcpHandler`, a Service Binding
   `AUTH_SERVER` → entrypoint `AuthServer`. Enable both `clientIdMetadataDocumentEnabled` and
   `clientRegistrationEndpoint`. The KV binding must be `OAUTH_KV`; create the namespace only after they say yes. Add the
   `global_fetch_strictly_public` flag. Use access tokens that last a few hours with refresh tokens, so logins
   stay well inside the free 1,000 KV writes a day.
4. Must-haves: the library's consent helpers; the allowlist checked before `completeAuthorization()`;
   an empty allowlist refuses everyone; read/write scopes; a `whoami` tool; tokens never logged or returned.
5. Publish order: the login Worker first, then the MCP server, each with the **deploy** skill's confirmation.
6. Finish with the Inspector test (including a refused login) and the connect steps for the learner's AI app.
   If their app can't do OAuth, explain the tutorial's Plan B (API key route).
