import { useState, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import { getAi, imageUrl, resolveLink, skillFor, type Tutorial } from "./content";
import { setAi, toggleCheck, useStore } from "./store";
import { PixelIcon } from "./PixelIcon";

/* ---------- small hast helpers ---------- */

type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
  position?: { start: { line: number; offset?: number }; end: { offset?: number } };
};

function hastText(node: HastNode | undefined): string {
  if (!node) return "";
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(hastText).join("");
}

function firstText(node: HastNode): HastNode | undefined {
  for (const child of node.children ?? []) {
    if (child.type === "text" && child.value?.trim()) return child;
    const found = firstText(child);
    if (found) return found;
  }
  return undefined;
}

/** Blockquotes starting with 💬 are prompts to paste into the learner's AI assistant. Mark them and drop the emoji. */
function rehypePrompts() {
  return (tree: HastNode) => {
    let n = 0;
    const visit = (node: HastNode) => {
      if (node.type === "element" && /^h[2-4]$/.test(node.tagName ?? "")) {
        const text = firstText(node);
        if (text?.value) text.value = text.value.replace(/^[\s\p{Extended_Pictographic}\uFE0F\u200D]+/u, "");
      }
      if (node.type === "element" && node.tagName === "p") {
        const kids = node.children ?? [];
        const first = kids[0];
        // "💡 **Tips**": drop the emoji before a bold label
        if (first?.type === "text" && first.value && kids[1]?.tagName === "strong" && /^[\s\p{Extended_Pictographic}\uFE0F\u200D]+$/u.test(first.value)) {
          first.value = "";
        }
        const lead = kids.find((c) => c.type !== "text" || c.value?.trim());
        if (lead?.type === "element" && lead.tagName === "strong") {
          const text = firstText(lead);
          if (text?.value) text.value = text.value.replace(/^[\s\p{Extended_Pictographic}\uFE0F\u200D]+/u, "");
        }
      }
      if (node.type === "element" && node.tagName === "blockquote") {
        const text = firstText(node);
        if (text?.value && /^\s*💬/.test(text.value)) {
          text.value = text.value.replace(/^\s*💬\s*/, "");
          node.properties = { ...node.properties, dataPrompt: String(++n) };
        }
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}

/** Give each task-list checkbox a stable key from its own item text (positions are lost after rehype-raw). */
function rehypeTaskKeys() {
  return (tree: HastNode) => {
    const seen = new Map<string, number>();
    const visit = (node: HastNode) => {
      if (node.type === "element" && node.tagName === "li") {
        const input = node.children?.find((c) => c.tagName === "input" && c.properties?.type === "checkbox");
        if (input) {
          const base = hastText(node).trim().toLowerCase().replace(/\s+/g, " ").slice(0, 80);
          const n = seen.get(base) ?? 0;
          seen.set(base, n + 1);
          input.properties = { ...input.properties, dataTaskKey: n ? `${base}#${n}` : base };
        }
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}

/**
 * `<details data-ai="chatgpt">` blocks are per-assistant instructions. On GitHub they are collapsible;
 * here consecutive ones are grouped into one tab set that follows the reader's chosen assistant.
 */
function rehypeAiTabs() {
  const isAi = (n: HastNode) => n.type === "element" && n.tagName === "details" && !!n.properties?.dataAi;
  const isBlank = (n: HastNode) => n.type === "text" && !n.value?.trim();
  return (tree: HastNode) => {
    const visit = (node: HastNode) => {
      const kids = node.children;
      if (!kids) return;
      const out: HastNode[] = [];
      for (let i = 0; i < kids.length; i++) {
        if (!isAi(kids[i])) {
          out.push(kids[i]);
          continue;
        }
        const group: HastNode[] = [];
        let j = i;
        while (j < kids.length && (isAi(kids[j]) || isBlank(kids[j]))) {
          if (isAi(kids[j])) group.push(kids[j]);
          j++;
        }
        out.push({
          type: "element",
          tagName: "div",
          properties: { dataAiTabs: group.map((g) => String(g.properties?.dataAi)).join(" ") },
          children: group,
        });
        i = j - 1;
      }
      node.children = out;
      // Don't re-visit a wrapper we just made (that would wrap its tabs again, forever).
      out.forEach((n) => (n.properties?.dataAiTabs ? n.children?.forEach(visit) : visit(n)));
    };
    visit(tree);
  };
}

function AiTabs({ ids, children }: { ids: string[]; children: ReactNode }) {
  const { ai } = useStore();
  const panels = (Array.isArray(children) ? children : [children]).filter(Boolean);
  const active = ids.includes(ai ?? "") ? ai! : ids[0];
  return (
    <div className="ai-tabs">
      <div className="ai-tablist" role="tablist" aria-label="Choose your AI assistant">
        {ids.map((id) => {
          const a = getAi(id);
          return (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={id === active}
              className={id === active ? "is-active" : ""}
              onClick={() => setAi(id)}
            >
              {a?.short ?? id}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" className="ai-panel">
        {panels[ids.indexOf(active)]}
      </div>
    </div>
  );
}

/* ---------- interactive pieces ---------- */

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={`copy ${copied ? "is-copied" : ""}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          /* clipboard blocked: user can still select the text */
        }
      }}
    >
      <PixelIcon name={copied ? "check" : "copy"} size={14} />
      <span aria-live="polite">{copied ? "Copied!" : label}</span>
    </button>
  );
}

const LANG_LABEL: Record<string, string> = {
  powershell: "PowerShell (Windows terminal)",
  sh: "Terminal (Mac / Linux / any)",
  bash: "Terminal",
  ts: "TypeScript code",
  js: "JavaScript code",
  json: "JSON",
  jsonc: "JSON",
  yml: "YAML config",
  yaml: "YAML config",
};

function CodeBlock({ node }: { node?: HastNode }) {
  const { ai } = useStore();
  const code = node?.children?.find((c) => c.tagName === "code");
  const className = (code?.properties?.className as string[] | undefined)?.join(" ") ?? "";
  const lang = /language-(\w+)/.exec(className)?.[1] ?? "";
  const raw = hastText(code).replace(/\n$/, "");
  // Plain blocks hold things to type into the AI chat: show `$deploy` instead of `/deploy` for Codex.
  const text = lang === "" ? raw.split("\n").map((l) => skillFor(l, ai)).join("\n") : raw;
  const isCommand = ["powershell", "sh", "bash", ""].includes(lang);
  return (
    <figure className={`code ${isCommand ? "is-command" : "is-source"}`}>
      <figcaption>
        <span>{LANG_LABEL[lang] ?? (lang ? lang.toUpperCase() : "")}</span>
        <CopyButton text={text} />
      </figcaption>
      <pre>
        <code>{text}</code>
      </pre>
    </figure>
  );
}

function sourceOf(node: HastNode | undefined, source: string) {
  const start = node?.position?.start.offset;
  const end = node?.position?.end.offset;
  if (start == null || end == null) return undefined;
  return source
    .slice(start, end)
    .split("\n")
    .map((l) => l.replace(/^\s*>\s?/, ""))
    .join("\n")
    .replace(/^\s*💬\s*/, "")
    .trim();
}

function Quote({ node, children, source }: { node?: HastNode; children?: ReactNode; source: string }) {
  const { ai } = useStore();
  const assistant = getAi(ai)?.short ?? "your AI";
  if (node?.properties?.dataPrompt) {
    const n = String(node.properties.dataPrompt);
    const copyText = (sourceOf(node, source) ?? hastText(node).trim())
      .split("\n")
      .map((l) => skillFor(l, ai))
      .join("\n");
    return (
      <div className="prompt">
        <div className="prompt-head">
          <span className="prompt-label">
            <PixelIcon name="chat" size={16} /> Paste this into {assistant}
          </span>
          <button
            type="button"
            className="prompt-jump"
            onClick={() => {
              const el = document.getElementById(`chat-prompt-${n}`);
              if (!el) return;
              el.scrollIntoView({ block: "nearest" });
              el.classList.remove("is-flash");
              void el.offsetWidth;
              el.classList.add("is-flash");
              el.querySelector<HTMLButtonElement>(".copy")?.focus({ preventScroll: true });
            }}
          >
            Prompt {n} is in the chat pane <PixelIcon name="right" size={12} />
          </button>
          <CopyButton text={copyText} label="Copy prompt" />
        </div>
        <div className="prompt-body">{children}</div>
      </div>
    );
  }
  const text = hastText(node).trim();
  const tone = /^(⚠️|🔑)/.test(text) ? "warn" : /^(💡|🧑‍🏫)/.test(text) ? "tip" : "note";
  return <aside className={`callout callout-${tone}`}>{children}</aside>;
}

function Checkbox({ node, checkKey }: { node?: HastNode; checkKey: string }) {
  const { checks } = useStore();
  const key = `${checkKey}:${String(node?.properties?.dataTaskKey ?? "")}`;
  return (
    <input
      type="checkbox"
      className="task"
      checked={!!checks[key]}
      onChange={() => toggleCheck(key)}
      aria-label={`Done: ${String(node?.properties?.dataTaskKey ?? "").replace(/#\d+$/, "")}`}
    />
  );
}

/** Inline code. Skill names like `/deploy` become `$deploy` for Codex readers. */
function InlineCode({ children }: { children?: ReactNode }) {
  const { ai } = useStore();
  return <code>{typeof children === "string" ? skillFor(children, ai) : children}</code>;
}

/** A prompt rendered on its own (the chat pane). Skill names follow the reader's AI. */
export function PromptMarkdown({ source }: { source: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ code: ({ children }) => <InlineCode>{children}</InlineCode> }}>
      {source}
    </ReactMarkdown>
  );
}

/* ---------- renderer ---------- */


export function Markdown({ source, tutorial, checkKey }: { source: string; tutorial: Tutorial; checkKey: string }) {
  const components: Components = {
    pre: ({ node }) => <CodeBlock node={node as HastNode} />,
    blockquote: ({ node, children }) => (
      <Quote node={node as HastNode} source={source}>
        {children}
      </Quote>
    ),
    a: ({ href = "", children }) => {
      const link = resolveLink(href, tutorial);
      if (link.kind === "internal") return <a href={link.hash}>{children}</a>;
      return (
        <a href={link.href} target="_blank" rel="noreferrer">
          {children}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      );
    },
    img: ({ src = "", alt = "" }) => (
      <span className="screen">
        <img className="diagram" src={imageUrl(String(src))} alt={alt} loading="lazy" />
      </span>
    ),
    code: ({ children }) => <InlineCode>{children}</InlineCode>,
    table: ({ children }) => (
      <div className="table-wrap">
        <table>{children}</table>
      </div>
    ),
    div: ({ node, children, ...rest }) => {
      const ids = (node as HastNode)?.properties?.dataAiTabs;
      if (ids) return <AiTabs ids={String(ids).split(" ")}>{children}</AiTabs>;
      return <div {...rest}>{children}</div>;
    },
    details: ({ node, children }) => {
      if ((node as HastNode)?.properties?.dataAi) {
        // Inside tabs: drop the <summary>, show the body directly.
        const body = (Array.isArray(children) ? children : [children]).filter(
          (c) => !(typeof c === "object" && c && "type" in c && c.type === "summary"),
        );
        return <div className="ai-body">{body}</div>;
      }
      return <details>{children}</details>;
    },
    input: ({ node, type }) =>
      type === "checkbox" ? <Checkbox node={node as HastNode} checkKey={checkKey} /> : <input type={type} />,
  };

  return (
    <div className="md">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSlug, rehypePrompts, rehypeTaskKeys, rehypeAiTabs]}
        components={components}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}
