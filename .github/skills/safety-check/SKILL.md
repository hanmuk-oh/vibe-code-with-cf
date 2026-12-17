---
name: safety-check
description: "Review a project for beginner safety problems before publishing: leaked secrets, exposed private data, open MCP tools, unsafe forms, missing login, risky live-database changes. Use before deploying, or when the learner asks is this safe or did I leak anything."
---

# Safety check

The learner is a beginner, probably not technical, often on Windows with PowerShell 7 in VS Code.
Use plain language and explain any jargon in one short phrase. Follow the rules in AGENTS.md.

Check the project the learner named (or ask) and report ✅ / ⚠️ in plain words. Don't change files
without asking.

1. **Secrets**: search the project for API keys, tokens, passwords, client secrets, private keys
   (`sk-`, `ghp_`, `AKIA`, `-----BEGIN`, `secret`, `password`, `token`). They must be in `.dev.vars`
   (local), `.env.production` (used with `cf deploy --secrets-file`) or `cf workers secrets` (live), and the
   files must be git-ignored. Run `git status` to make
   sure no secret file is about to be committed.
2. **Private data**: is anything personal shown publicly that shouldn't be?
3. **MCP servers**: any tool that writes, deletes, sends or costs money must sit behind a login
   (**add-oauth** skill). Read-only public tools are OK.
4. **Forms and databases**: user input escaped in HTML (`textContent`), SQL uses prepared statements,
   reasonable length limits.
5. **Home tunnels**: either no published address at all (Workers VPC, capstone Road A) or every published
   address behind Cloudflare Access; quick tunnels only for short tests; tunnel tokens not in git.
6. **Cost**: no R2 or other paid bindings, no paid AI model, public write endpoints have limits (spam would
   use up the free daily quota). On the free plan this pauses the site, it never bills, but say so.
7. Summarise: what's fine, what to fix before publishing, and offer to fix one item at a time.
