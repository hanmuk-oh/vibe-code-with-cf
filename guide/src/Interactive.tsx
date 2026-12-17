import { useEffect, useState } from "react";
import { AIS, getAi, routeHash, cleanStepTitle, type Tutorial } from "./content";
import { setAi, useStore } from "./store";

/* ---------- "Which AI do you use?" ---------- */

export function AiPicker({ compact = false }: { compact?: boolean }) {
  const { ai } = useStore();
  if (compact) {
    return (
      <label className="ai-compact">
        <span>My AI:</span>
        <select value={ai ?? ""} onChange={(e) => setAi(e.target.value)}>
          <option value="" disabled>
            choose…
          </option>
          {AIS.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <div className="ai-picker" role="radiogroup" aria-label="Which AI assistant will you use?">
      {AIS.map((a) => (
        <button
          key={a.id}
          type="button"
          role="radio"
          aria-checked={ai === a.id}
          className={`ai-choice ${ai === a.id ? "is-active" : ""}`}
          onClick={() => setAi(a.id)}
        >
          <span className="ai-mark" aria-hidden="true">
            {a.mark}
          </span>
          <span className="ai-name">{a.name}</span>
          <span className="ai-note">{AI_NOTES[a.id]}</span>
        </button>
      ))}
    </div>
  );
}

const AI_NOTES: Record<string, string> = {
  chatgpt: "ChatGPT Go, Plus or Pro. Uses the Codex extension.",
  claude: "Claude Pro or Max. Uses the Claude Code extension.",
  copilot: "Free GitHub account is enough to start.",
  grok: "SuperGrok or X Premium+. Grok Build runs in the VS Code terminal.",
};

/* ---------- end of every step: did it work? ---------- */

export function DidItWork({
  tutorial,
  step,
  nextHref,
  nextLabel,
  onNext,
}: {
  tutorial: Tutorial;
  step: number;
  nextHref: string;
  nextLabel: string;
  onNext: () => void;
}) {
  const [stuck, setStuck] = useState(false);
  const [copied, setCopied] = useState(false);
  const { ai } = useStore();
  useEffect(() => {
    setStuck(false);
    setCopied(false);
  }, [tutorial, step]);

  const title = cleanStepTitle(tutorial.steps[step].title);
  const help = `I'm following the "Vibe Code with Cloudflare" course in this folder: tutorial ${tutorial.num} (${tutorial.short}), step "${title}". I'm stuck.

What I did:
What I expected:
What I see instead (error message or describe the screen):

Please explain what's wrong in plain words and fix it one step at a time. Ask before running anything that changes live infrastructure.`;
  const troubleshooting = tutorial.steps.findIndex((s) => /troubleshoot/i.test(s.title));

  return (
    <section className="did-it-work" aria-label="Check your progress">
      {!stuck ? (
        <>
          <p className="diw-q">
            <span aria-hidden="true">✋</span> Did this step work?
          </p>
          <div className="diw-actions">
            <a className="btn btn-primary" href={nextHref} onClick={onNext}>
              {nextLabel}
            </a>
            <button type="button" className="btn btn-ghost" onClick={() => setStuck(true)}>
              Not quite, help me
            </button>
          </div>
        </>
      ) : (
        <div className="diw-help">
          <p className="diw-q">No problem. That's normal, and it's how everyone learns.</p>
          <ol>
            <li>
              Copy this message, paste it into {getAi(ai)?.where ?? "your AI chat"}, and fill in the three lines:
              <div className="diw-prompt">
                <pre>{help}</pre>
                <button
                  type="button"
                  className={`copy ${copied ? "is-copied" : ""}`}
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(help);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    } catch {
                      /* select manually */
                    }
                  }}
                >
                  {copied ? "✓ Copied" : "Copy help message"}
                </button>
              </div>
            </li>
            <li>A screenshot helps a lot: on Windows press Windows key + Shift + S (Mac: Cmd + Ctrl + Shift + 4), then paste it into the chat.</li>
            {troubleshooting > -1 && troubleshooting !== step && (
              <li>
                Or check the <a href={routeHash(tutorial.slug, troubleshooting)}>troubleshooting list for this tutorial</a>.
              </li>
            )}
          </ol>
          <div className="diw-actions">
            <a className="btn btn-primary" href={nextHref} onClick={onNext}>
              Fixed it! {nextLabel.replace(/^Yes[,!]\s*/, "").replace(/^n/, "N")}
            </a>
            <button type="button" className="btn btn-ghost" onClick={() => setStuck(false)}>
              Never mind
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------- home page: a looping "what vibe coding looks like" demo ---------- */

const SCRIPT = [
  { you: "Make my homepage say hello to visitors, with a big friendly title.", ai: "Edited public/index.html. Refresh the preview to see it.", theme: "plain" },
  { you: "Add a dark mode button that remembers my choice.", ai: "Added a 🌙 button and saved the choice in the browser. Try it!", theme: "dark" },
  { you: "deploy", ai: "Ready to publish to vibe-site.workers.dev. Go ahead? → Yes", theme: "live" },
];

export function VibeDemo() {
  const { ai } = useStore();
  const name = getAi(ai)?.short ?? "AI";
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState(0);
  const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const raw = SCRIPT[i];
  const line = { ...raw, you: raw.you === "deploy" ? (ai === "chatgpt" ? "$deploy" : "/deploy") : raw.you };

  useEffect(() => {
    if (reduce) {
      setTyped(line.you.length + 40);
      const t = setTimeout(() => setI((n) => (n + 1) % SCRIPT.length), 5000);
      return () => clearTimeout(t);
    }
    if (typed < line.you.length + 40) {
      const t = setTimeout(() => setTyped((n) => n + 1), typed < line.you.length ? 38 : 60);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setTyped(0);
      setI((n) => (n + 1) % SCRIPT.length);
    }, 1600);
    return () => clearTimeout(t);
  }, [typed, i, line.you.length, reduce]);

  const doneTyping = typed >= line.you.length;
  const showReply = typed >= line.you.length + 14;
  const applied = typed >= line.you.length + 26;
  const theme = applied ? line.theme : i === 0 ? "empty" : SCRIPT[i - 1].theme;

  return (
    <figure className="demo" aria-label="Animation: you type a request, the AI edits the website, the preview updates">
      <div className="demo-window">
        <div className="demo-titlebar">
          <span className="demo-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>vibe-code-with-cf · Visual Studio Code</span>
        </div>
        <div className="demo-body">
          <div className="demo-files" aria-hidden="true">
            <b>EXPLORER</b>
            <span>▾ projects</span>
            <span className="in">▾ 01-website</span>
            <span className="in2">▾ public</span>
            <span className={`in3 ${showReply && !applied ? "is-editing" : ""}`}>index.html</span>
            <span className="in3">style.css</span>
          </div>
          <div className={`demo-preview theme-${theme}`}>
            <div className="demo-url">{theme === "live" ? "🔒 vibe-site.workers.dev" : "localhost:3000"}</div>
            <div className="demo-page">
              {theme === "empty" ? (
                <p className="demo-empty">My website</p>
              ) : (
                <>
                  <p className="demo-h">Hello, visitor 👋</p>
                  <p className="demo-p">Welcome to my little corner of the internet.</p>
                  {(theme === "dark" || theme === "live") && <span className="demo-moon">🌙</span>}
                  {theme === "live" && <span className="demo-live">● LIVE</span>}
                </>
              )}
            </div>
          </div>
          <div className="demo-chat">
            <b>{name.toUpperCase()} CHAT</b>
            <div className="demo-msg you">
              {line.you.slice(0, Math.min(typed, line.you.length))}
              {!doneTyping && <span className="caret" />}
            </div>
            {showReply && <div className="demo-msg bot">{line.ai}</div>}
          </div>
        </div>
      </div>
      <figcaption>
        <span className={i === 0 ? "is-on" : ""}>1 · Describe</span>
        <span className={i === 1 ? "is-on" : ""}>2 · Look &amp; tweak</span>
        <span className={i === 2 ? "is-on" : ""}>3 · Publish</span>
      </figcaption>
    </figure>
  );
}
