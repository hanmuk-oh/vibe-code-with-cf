---
name: new-mcp
description: "Build a new remote MCP server (custom tools an AI assistant can use) on Cloudflare Workers in projects/. Use when the learner wants to give ChatGPT, Claude, Copilot or Grok a new tool, connect an AI to their own data, or build an MCP server."
---

# New MCP server

The learner is a beginner, probably not technical, often on Windows with PowerShell 7 in VS Code.
Use plain language and explain any jargon in one short phrase. Follow the rules in AGENTS.md. Follow `docs/03-mcp-server.md` as the pattern.

1. Use what the learner described. If unclear, ask what the AI should be able to do. Propose 1–3 tools
   (name, inputs, output) and get a yes.
2. `cf init projects/<name> --package-manager npm`, then in that folder `npm i agents @modelcontextprotocol/server zod`.
3. Look up the current `createMcpHandler` API in Cloudflare's docs first. Use `createMcpHandler` from
   `agents/mcp/server` with `McpServer` from `@modelcontextprotocol/server`, served at `/mcp`.
   Do **not** use the deprecated `McpAgent`.
4. Implement one tool at a time. After each, explain how to test it with
   `npx @modelcontextprotocol/inspector@latest` against `http://localhost:<port>/mcp`.
5. Warn clearly if a tool writes data, costs money, or exposes private information: the server is public
   until they add a login (the **add-oauth** skill).
6. Don't publish. When ready, point them to the **deploy** skill, then show how to connect it to *their*
   AI assistant (see tutorial 3, "Step 5: Deploy & connect your AI").
