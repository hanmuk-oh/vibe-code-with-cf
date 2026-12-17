---
description: Add a login (OAuth) to one of your MCP servers so only allowed people can use it from Claude, ChatGPT, Grok…
argument-hint: "[MCP project folder, e.g. 03-mcp-server]"
---

Add OAuth to the learner's MCP server, following docs/03b-mcp-oauth.md exactly. They are a beginner.

MCP project: $ARGUMENTS (if empty, list folders in `projects/` that use `createMcpHandler` and ask).

1. Ask: GitHub or Google login? Which usernames/emails are allowed? What is their workers.dev subdomain
   (run `cf auth whoami` or look at an earlier deploy)? Then show the URL table from step 1 of the tutorial.
2. Walk them through creating the OAuth app in GitHub/Google (they click; you give the exact values).
   Never ask them to paste the client secret into the chat. Tell them to put it in `.dev.vars` or use
   `cf workers secrets update` themselves.
3. Look up the current APIs with the cloudflare-docs MCP ("MCP Authorization", "Securing MCP servers")
   before writing code. Use @cloudflare/workers-oauth-provider 1.x: `OAuthAuthorizationServer` in a separate
   Worker (`projects/<name>-auth`), `OAuthResourceServer` around `createMcpHandler`, a Service Binding
   `AUTH_SERVER` → entrypoint `AuthServer`. Enable both `clientIdMetadataDocumentEnabled` and
   `clientRegistrationEndpoint`. KV binding must be `OAUTH_KV`. Add the `global_fetch_strictly_public` flag.
4. Must-haves: library consent helpers; allowlist checked before `completeAuthorization()`; empty allowlist
   refuses everyone; read/write scopes; a `whoami` tool; tokens never logged or returned.
5. Deploy order: auth Worker first, then the MCP server. Use `/deploy`-style confirmation for each.
6. Finish with the Inspector test (including a refused login) and the connect steps for Claude and ChatGPT.
   For Grok, explain it may need the Plan B API-key route.
