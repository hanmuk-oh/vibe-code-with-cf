---
description: Start a new remote MCP server (custom tools for Claude) on Cloudflare
argument-hint: "[what tools you want Claude to have]"
---

Help the learner build their own remote MCP server. Follow docs/03-mcp-server.md as the pattern.

Tools they want: $ARGUMENTS

1. If unclear, ask what they want Claude to be able to do. Propose 1–3 tools (name, inputs, output)
   and get a yes.
2. `cf init projects/<name>`, then `npm i agents @modelcontextprotocol/server zod` in that folder.
3. Look up the current `createMcpHandler` API with the `cloudflare-docs` MCP. Use `createMcpHandler`
   from `agents/mcp/server` with `McpServer` from `@modelcontextprotocol/server`, served at `/mcp`.
   Do NOT use the deprecated `McpAgent`.
4. Implement one tool at a time. After each one, explain how to test it with
   `npx @modelcontextprotocol/inspector@latest` against `http://localhost:<port>/mcp`.
5. Warn clearly if a tool writes data, costs money, or exposes private info: the server is public
   until they add authentication (see section 6 of the tutorial).
6. Don't deploy. When ready, tell them to run `/deploy`, then show the `claude mcp add --transport http ...` command.
