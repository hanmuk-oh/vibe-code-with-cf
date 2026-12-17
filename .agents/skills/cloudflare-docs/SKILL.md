---
name: cloudflare-docs
description: "Look up current Cloudflare documentation and translate Wrangler commands from other guides into the cf CLI, instead of guessing from memory. Use when the learner asks how do I do X on Cloudflare, shares a Wrangler command or tutorial, or Cloudflare code is about to be written."
---

# Look it up in Cloudflare's docs

The learner is a beginner, probably not technical, often on Windows with PowerShell 7 in VS Code.
Use plain language and explain any jargon in one short phrase. Follow the rules in AGENTS.md.

1. Search the **live** docs: use the `cloudflare-docs` MCP server if your tool has it, otherwise run
   `cf docs search "<what they want to do>"`. Read the most relevant page(s).
2. For commands, find the `cf` command with `cf cli search "<task in plain words>"` and check it with
   `<command> --help`. Wrangler commands from other guides must be translated using
   https://developers.cloudflare.com/cf/wrangler/reference/ — never from memory, and don't mix Wrangler
   and `cf` in one project.
3. Explain the answer in plain words with a link to the page. Mention if a feature is beta or paid.
4. Before running any command you haven't run before, show it with `--dry-run` first.
