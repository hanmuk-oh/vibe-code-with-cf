import { useState, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import { imageUrl, resolveLink, type Tutorial } from "./content";
import { toggleCheck, useStore } from "./store";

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

/** Blockquotes starting with 💬 are prompts to paste into Claude. Mark them and drop the emoji. */
function rehypePrompts() {
  return (tree: HastNode) => {
    const visit = (node: HastNode) => {
      if (node.type === "element" && node.tagName === "blockquote") {
        const text = firstText(node);
        if (text?.value && /^\s*💬/.test(text.value)) {
          text.value = text.value.replace(/^\s*💬\s*/, "");
          node.properties = { ...node.properties, dataPrompt: "true" };
        }
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}

/* ---------- interactive pieces ---------- */

function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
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
      {copied ? "✓ Copied" : label}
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
  const code = node?.children?.find((c) => c.tagName === "code");
  const className = (code?.properties?.className as string[] | undefined)?.join(" ") ?? "";
  const lang = /language-(\w+)/.exec(className)?.[1] ?? "";
  const text = hastText(code).replace(/\n$/, "");
  const isCommand = ["powershell", "sh", "bash", ""].includes(lang);
  return (
    <figure className={`code ${isCommand ? "is-command" : "is-source"}`}>
      <figcaption>
        <span>{LANG_LABEL[lang] ?? (lang ? lang.toUpperCase() : "Text")}</span>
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
  if (node?.properties?.dataPrompt) {
    const copyText = sourceOf(node, source) ?? hastText(node).trim();
    return (
      <div className="prompt">
        <div className="prompt-head">
          <span>
            <span aria-hidden="true">💬</span> Paste this into Claude
          </span>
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
  const key = `${checkKey}:${node?.position?.start.line ?? 0}`;
  return (
    <input
      type="checkbox"
      className="task"
      checked={!!checks[key]}
      onChange={() => toggleCheck(key)}
      aria-label="Mark as done"
    />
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
          <span className="ext" aria-label="(opens in a new tab)">↗</span>
        </a>
      );
    },
    img: ({ src = "", alt = "" }) => (
      <img className="diagram" src={imageUrl(String(src))} alt={alt} loading="lazy" />
    ),
    table: ({ children }) => (
      <div className="table-wrap">
        <table>{children}</table>
      </div>
    ),
    input: ({ node, type }) =>
      type === "checkbox" ? <Checkbox node={node as HastNode} checkKey={checkKey} /> : <input type={type} />,
  };

  return (
    <div className="md">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSlug, rehypePrompts]}
        components={components}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}
