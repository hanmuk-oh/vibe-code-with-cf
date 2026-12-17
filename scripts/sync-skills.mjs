// Copies the course's Agent Skills from .agents/skills/ (the master copy) to the folders other AI
// tools read, so one set of skills works in Codex, Claude Code, GitHub Copilot and Grok Build.
// Real copies, not symlinks: Git on Windows checks symlinks out as plain text files.
//
//   node scripts/sync-skills.mjs          update the copies
//   node scripts/sync-skills.mjs --check  only report differences (exit code 1 if out of sync)

import { cpSync, existsSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

const SOURCE = ".agents/skills";
const TARGETS = [".claude/skills", ".github/skills", ".grok/skills"];
const check = process.argv.includes("--check");

function files(dir, base = dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path, base) : [path.slice(base.length + 1)];
  });
}

// Only the course's own skill folders are touched. Anything else in a target folder (for example
// your personal skills in .claude/skills/) is left alone.
const skills = readdirSync(SOURCE).filter((n) => statSync(join(SOURCE, n)).isDirectory());
let drift = 0;

for (const target of TARGETS) {
  let changed = 0;
  for (const skill of skills) {
    const from = join(SOURCE, skill);
    const to = join(target, skill);
    const a = files(from).sort();
    const b = files(to).sort();
    const same =
      a.length === b.length &&
      a.every((f, i) => f === b[i] && readFileSync(join(from, f)).equals(readFileSync(join(to, f))));
    if (same) continue;
    changed++;
    if (check) {
      console.log(`✗ ${to} differs from ${from}`);
      continue;
    }
    rmSync(to, { recursive: true, force: true });
    cpSync(from, to, { recursive: true });
  }
  drift += changed;
  if (!changed) console.log(`✓ ${target}: all ${skills.length} course skills up to date`);
  else if (!check) console.log(`↻ ${target}: updated ${changed} skill(s)`);
}

if (check && drift) {
  console.log("Run: node scripts/sync-skills.mjs");
  process.exit(1);
}
