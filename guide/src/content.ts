import GithubSlugger from "github-slugger";

// The Markdown files in /docs are the single source of truth. The guide only re-presents them.
const docs = import.meta.glob("../../docs/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const imageUrls = import.meta.glob("../../docs/images/*", {
  query: "?url",
  import: "default",
  eager: true,
}) as Record<string, string>;

export const REPO_URL = "https://github.com/hanmuk-oh/vibe-code-with-cf";
export const LAST_CHECKED = "18 December 2026";

/** The AI assistants the course supports. `id` matches `<details data-ai="…">` blocks in the docs. */
export interface Ai {
  id: string;
  name: string;
  short: string;
  where: string;
  mark: string;
}

export const AIS: Ai[] = [
  { id: "chatgpt", name: "ChatGPT (Codex)", short: "Codex", where: "the Codex panel", mark: "◎" },
  { id: "claude", name: "Claude (Claude Code)", short: "Claude", where: "the Claude panel", mark: "✳" },
  { id: "copilot", name: "GitHub Copilot", short: "Copilot", where: "the Copilot Chat panel", mark: "◈" },
  { id: "grok", name: "Grok", short: "Grok", where: "your Grok chat", mark: "✕" },
];

/** The course's skills. In Codex they're called with `$name`, everywhere else with `/name`. */
export const SKILLS = [
  "check-setup", "new-website", "new-app", "new-mcp", "add-oauth", "deploy", "fix-error",
  "save-checkpoint", "undo", "explain-project", "make-it-look-good", "safety-check",
  "cloudflare-docs", "backup-to-github",
];

export function skillFor(text: string, ai?: string) {
  if (ai !== "chatgpt") return text;
  return text.replace(/^\/([a-z-]+)(?=\s|$)/, (m, name: string) => (SKILLS.includes(name) ? "$" + name : m));
}

export function getAi(id?: string) {
  return AIS.find((a) => a.id === id);
}

export interface TutorialMeta {
  slug: string;
  file: string;
  num: string;
  emoji: string;
  short: string;
  time: string;
  outcome: string;
}

export const META: TutorialMeta[] = [
  { slug: "setup", file: "00-setup.md", num: "0", emoji: "🧰", short: "Get set up", time: "45 min", outcome: "A computer ready to build, with your AI inside VS Code" },
  { slug: "website", file: "01-static-website.md", num: "1", emoji: "🌐", short: "Build a website", time: "30 min", outcome: "Your own website, live on the internet" },
  { slug: "web-app", file: "02-web-app.md", num: "2", emoji: "📝", short: "Build a web app", time: "1–2 h", outcome: "A guestbook that saves messages in a database" },
  { slug: "mcp", file: "03-mcp-server.md", num: "3", emoji: "🤖", short: "Build an MCP server", time: "1 h", outcome: "Your own tools that your AI can use" },
  { slug: "oauth", file: "03b-mcp-oauth.md", num: "3b", emoji: "🔐", short: "Add a login (OAuth)", time: "1–2 h", outcome: "Only you can use your tools, from ChatGPT, Claude, Grok…" },
  { slug: "tunnel", file: "04-tunnel-home-server.md", num: "4", emoji: "🏠", short: "Reach your home server", time: "1 h", outcome: "A service at home, safely reachable from anywhere" },
  { slug: "next", file: "05-next-steps.md", num: "5", emoji: "🧭", short: "Where to go next", time: "browse", outcome: "Ideas and building blocks to combine" },
  { slug: "your-own", file: "06-build-your-own.md", num: "6", emoji: "✨", short: "Build your own", time: "∞", outcome: "Your own idea, live on the internet" },
  { slug: "capstone", file: "07-capstone-home-ai.md", num: "7", emoji: "🏆", short: "Capstone: AI → home", time: "1–2 h", outcome: "ChatGPT safely uses a service on your own computer or VPS" },
];

export interface Step {
  title: string;
  slug: string;
  body: string;
  /** Heading slugs inside this step, so links like `file.md#some-heading` can find it. */
  anchors: string[];
}

export interface Tutorial extends TutorialMeta {
  title: string;
  steps: Step[];
}

function parse(meta: TutorialMeta, md: string): Tutorial {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const slugger = new GithubSlugger();
  const steps: Step[] = [];
  let title = meta.short;
  let current: Step = { title: "Overview", slug: "overview", body: "", anchors: [] };
  let buffer: string[] = [];
  let inFence = false;

  const flush = () => {
    current.body = buffer.join("\n").trim();
    if (current.body || current.slug !== "overview") steps.push(current);
    buffer = [];
  };

  for (const line of lines) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    if (!inFence) {
      const heading = /^(#{1,4})\s+(.*)$/.exec(line);
      if (heading) {
        const text = heading[2].trim();
        const slug = slugger.slug(text);
        if (heading[1].length === 1) {
          title = text;
          continue;
        }
        if (heading[1].length === 2) {
          flush();
          current = { title: text, slug, body: "", anchors: [slug] };
          continue;
        }
        current.anchors.push(slug);
      }
      // Horizontal rules and "Next →" footers are replaced by the guide's own navigation.
      if (/^-{3,}\s*$/.test(line) || /^Next →/.test(line)) continue;
    }
    buffer.push(line);
  }
  flush();

  return { ...meta, title: title.replace(/^\S+\s+·\s+/, ""), steps };
}

export const TUTORIALS: Tutorial[] = META.map((meta) => {
  const md = docs[`../../docs/${meta.file}`];
  if (!md) throw new Error(`Missing docs/${meta.file}`);
  return parse(meta, md);
});

export function getTutorial(slug: string) {
  return TUTORIALS.find((t) => t.slug === slug);
}

/** "Step 4: Publish it 🚀" → "Publish it 🚀" (the guide shows its own step numbers). */
export function cleanStepTitle(title: string) {
  return title
    .replace(/^Step\s+\d+[A-Z]?\s*[:·-]\s*/i, "")
    .replace(/[`*]/g, "")
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export function imageUrl(src: string) {
  const name = src.replace(/^(\.\/)?images\//, "");
  return imageUrls[`../../docs/images/${name}`] ?? src;
}

export type ResolvedLink =
  | { kind: "internal"; hash: string }
  | { kind: "external"; href: string };

export function routeHash(slug: string, step: number, anchor?: string) {
  return `#/${slug}/${step + 1}${anchor ? `?a=${encodeURIComponent(anchor)}` : ""}`;
}

function findAnchor(tutorial: Tutorial, anchor: string) {
  const step = tutorial.steps.findIndex((s) => s.anchors.includes(anchor));
  return step === -1 ? 0 : step;
}

/** Turns links written for GitHub (relative .md files, repo files, #anchors) into guide routes. */
export function resolveLink(href: string, tutorial: Tutorial): ResolvedLink {
  if (/^(https?:|mailto:)/.test(href)) return { kind: "external", href };
  if (href.startsWith("#")) {
    const anchor = decodeURIComponent(href.slice(1));
    return { kind: "internal", hash: routeHash(tutorial.slug, findAnchor(tutorial, anchor), anchor) };
  }
  const url = new URL(href, "https://repo.local/docs/");
  const anchor = url.hash ? decodeURIComponent(url.hash.slice(1)) : undefined;
  const match = url.pathname.match(/^\/docs\/([^/]+\.md)$/);
  const target = match && TUTORIALS.find((t) => t.file === match[1]);
  if (target) {
    const step = anchor ? findAnchor(target, anchor) : 0;
    return { kind: "internal", hash: routeHash(target.slug, step, anchor) };
  }
  const path = url.pathname.replace(/^\//, "");
  const isFolder = !/\.[a-z0-9]+$/i.test(path);
  return { kind: "external", href: `${REPO_URL}/${isFolder ? "tree" : "blob"}/main/${path}${url.hash}` };
}

/** The `> 💬` prompts of one step, in document order, as Markdown (without the `>` and the emoji). */
export function promptsOf(body: string): string[] {
  const out: string[] = [];
  let inFence = false;
  let current: string[] | null = null;
  for (const line of body.split("\n")) {
    if (/^\s*```/.test(line) && !current) inFence = !inFence;
    if (inFence) continue;
    const quoted = /^\s*>\s?(.*)$/.exec(line);
    if (current) {
      if (quoted) {
        current.push(quoted[1]);
        continue;
      }
      out.push(current.join("\n").trim());
      current = null;
    }
    if (quoted && /^\s*💬/.test(quoted[1])) current = [quoted[1].replace(/^\s*💬\s*/, "")];
  }
  if (current) out.push(current.join("\n").trim());
  return out;
}

export const XP_PER_STEP = 10;

/** The `###` sub-headings of a step, with the anchors the page gives them. */
export function subheadsOf(step: Step): { title: string; anchor: string }[] {
  const titles: string[] = [];
  let inFence = false;
  for (const line of step.body.split("\n")) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    const m = !inFence && /^#{3,4}\s+(.*)$/.exec(line);
    if (m) titles.push(m[1].trim());
  }
  return titles.map((title, i) => ({ title: cleanStepTitle(title), anchor: step.anchors[i + 1] ?? "" })).filter((h) => h.anchor);
}
