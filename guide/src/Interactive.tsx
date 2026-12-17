import { useEffect, useState } from "react";
import { AIS, getAi, routeHash, cleanStepTitle, promptsOf, skillFor, subheadsOf, type Tutorial } from "./content";
import { CopyButton, PromptMarkdown } from "./Markdown";
import { PixelIcon } from "./PixelIcon";
import { setAi, useStore } from "./store";

/* ---------- "Which AI do you use?" ---------- */

const AI_NOTES: Record<string, string> = {
  chatgpt: "ChatGPT Go, Plus or Pro. Uses the Codex extension in VS Code.",
  claude: "Claude Pro or Max. Uses the Claude Code extension.",
  copilot: "A free GitHub account is enough to start.",
  grok: "SuperGrok or X Premium+. Grok Build runs in the VS Code terminal.",
};

export function AiPicker({ compact = false }: { compact?: boolean }) {
  const { ai } = useStore();
  if (compact) {
    return (
      <label className="ai-compact">
        <span className="sr-only">My AI assistant</span>
        <PixelIcon name="chat" size={16} />
        <select value={ai ?? ""} onChange={(e) => setAi(e.target.value)}>
          <option value="" disabled>
            Pick your AI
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
      {AIS.map((a) => {
        const on = ai === a.id;
        return (
          <button
            key={a.id}
            type="button"
            role="radio"
            aria-checked={on}
            className={`ai-choice ${on ? "is-active" : ""}`}
            onClick={() => setAi(a.id)}
          >
            <span className="ai-tick" aria-hidden="true">
              {on && <PixelIcon name="check" size={14} />}
            </span>
            <span className="ai-name">{a.name}</span>
            <span className="ai-note">{AI_NOTES[a.id]}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- the right-hand pane: your AI chat + "did it work?" ---------- */

function helpMessage(tutorial: Tutorial, step: number) {
  const title = cleanStepTitle(tutorial.steps[step].title);
  return `I'm following the "Vibe Code with Cloudflare" course in this folder: tutorial ${tutorial.num} (${tutorial.short}), step "${title}". I'm stuck.

What I did:
What I expected:
What I see instead (error message or describe the screen):

Please explain what's wrong in plain words and fix it one step at a time. Ask before running anything that changes live infrastructure.`;
}

export function MissionPane({
  tutorial,
  step,
  nextHref,
  nextName,
  onNext,
}: {
  tutorial: Tutorial;
  step: number;
  nextHref: string;
  nextName: string;
  onNext: () => void;
}) {
  const { ai } = useStore();
  const [stuck, setStuck] = useState(false);
  useEffect(() => setStuck(false), [tutorial, step]);

  const who = getAi(ai);
  const name = who?.short ?? "your AI";
  const prompts = promptsOf(tutorial.steps[step].body);
  const troubleshooting = tutorial.steps.findIndex((s) => /troubleshoot/i.test(s.title));
  const help = helpMessage(tutorial, step);
  const subheads = subheadsOf(tutorial.steps[step]);

  return (
    <aside className={`mission ${prompts.length ? "has-prompts" : "no-prompts"}`} aria-label={`${name} chat`}>
      <div className="mission-tabs">
        <span className="mission-tab">
          <PixelIcon name="chat" size={16} /> {who ? `${who.short} chat` : "AI chat"}
        </span>
      </div>

      <div className="mission-body" aria-live="polite">
        {stuck ? (
          <div className="help">
            <p className="help-lead">Stuck? That's normal. It's how everyone learns.</p>
            <div className="chat-msg is-help">
              <div className="chat-meta">
                <span>
                  You <PixelIcon name="right" size={10} /> {name}
                </span>
                <span>Help message</span>
              </div>
              <pre className="chat-pre">{help}</pre>
              <CopyButton text={help} label="Copy help message" />
            </div>
            <ol className="help-steps">
              <li>Paste it into {who?.where ?? "your AI chat"} and fill in the three lines.</li>
              <li>Add a screenshot: Windows key + Shift + S (Mac: Cmd + Ctrl + Shift + 4), then paste.</li>
              {troubleshooting > -1 && troubleshooting !== step && (
                <li>
                  Or check this tutorial's <a href={routeHash(tutorial.slug, troubleshooting)}>troubleshooting list</a>.
                </li>
              )}
            </ol>
          </div>
        ) : prompts.length ? (
          <ol className="chat-log" aria-label="Prompts for this step">
            {prompts.map((p, i) => {
              const copy = p
                .split("\n")
                .map((l) => skillFor(l, ai))
                .join("\n");
              return (
                <li key={i} id={`chat-prompt-${i + 1}`} className="chat-msg">
                  <div className="chat-meta">
                    <span>
                      You <PixelIcon name="right" size={10} /> {name}
                    </span>
                    <span>
                      Prompt {i + 1}
                      {prompts.length > 1 ? ` of ${prompts.length}` : ""}
                    </span>
                  </div>
                  <div className="chat-text">
                    <PromptMarkdown source={p} />
                  </div>
                  <CopyButton text={copy} label="Copy prompt" />
                </li>
              );
            })}
          </ol>
        ) : (
          <div className="chat-empty">
            <PixelIcon name="chat" size={32} />
            <p>
              <strong>Nothing to paste into {name} here.</strong>
              <br />
              Read the step, then do it in VS Code.
            </p>
            {subheads.length > 1 && (
              <>
                <p className="in-step-h">In this step</p>
                <ol className="in-step">
                  {subheads.map((h) => (
                    <li key={h.anchor}>
                      <a href={routeHash(tutorial.slug, step, h.anchor)}>
                        <PixelIcon name="right" size={12} /> {h.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </>
            )}
          </div>
        )}
      </div>

      <div className="mission-foot">
        <p className="diw-q">{stuck ? "Sorted it out?" : "Did this step work?"}</p>
        <div className="diw-actions">
          {stuck ? (
            <button type="button" className="btn btn-frame" onClick={() => setStuck(false)}>
              Never mind
            </button>
          ) : (
            <button type="button" className="btn btn-frame" onClick={() => setStuck(true)}>
              <PixelIcon name="help" size={14} /> Help me
            </button>
          )}
          <a className="btn btn-sky" href={nextHref} onClick={onNext}>
            {stuck ? "Fixed it!" : "It worked!"} <PixelIcon name="right" size={14} />
          </a>
        </div>
        <p className="diw-next">Next: {nextName}</p>
      </div>
    </aside>
  );
}

/* ---------- home page: a looping "what vibe coding looks like" demo ---------- */

const SCRIPT = [
  { you: "Make my homepage say hello to visitors, with a big friendly title.", ai: "Edited public/index.html. Refresh the preview to see it.", theme: "plain" },
  { you: "Add a dark mode button that remembers my choice.", ai: "Added a moon button and saved the choice in the browser. Try it!", theme: "dark" },
  { you: "deploy", ai: "Ready to publish to vibe-site.workers.dev. Go ahead? → Yes", theme: "live" },
];

export function VibeDemo() {
  const { ai } = useStore();
  const name = getAi(ai)?.short ?? "AI";
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const raw = SCRIPT[i];
  const line = { ...raw, you: raw.you === "deploy" ? (ai === "chatgpt" ? "$deploy" : "/deploy") : raw.you };

  useEffect(() => {
    if (paused) return;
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
  }, [typed, i, line.you.length, reduce, paused]);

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
          <button type="button" className="demo-pause" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
            {paused ? "Play" : "Pause"}
          </button>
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
            <div className="demo-url">{theme === "live" ? "https://vibe-site.workers.dev" : "localhost:3000"}</div>
            <div className="demo-page">
              {theme === "empty" ? (
                <p className="demo-empty">My website</p>
              ) : (
                <>
                  <p className="demo-h">Hello, visitor!</p>
                  <p className="demo-p">Welcome to my little corner of the internet.</p>
                  {(theme === "dark" || theme === "live") && <span className="demo-moon" aria-hidden="true" />}
                  {theme === "live" && <span className="demo-live">LIVE</span>}
                </>
              )}
            </div>
          </div>
          <div className="demo-chat">
            <b>{name.toUpperCase()} CHAT</b>
            <div className="demo-msg you">
              {line.you.slice(0, Math.min(typed, line.you.length))}
              {!doneTyping && !paused && <span className="caret" />}
            </div>
            {showReply && <div className="demo-msg bot">{line.ai}</div>}
          </div>
        </div>
      </div>
      <figcaption>
        <span className={i === 0 ? "is-on" : ""}>1 Describe</span>
        <span className={i === 1 ? "is-on" : ""}>2 Look &amp; tweak</span>
        <span className={i === 2 ? "is-on" : ""}>3 Publish</span>
      </figcaption>
    </figure>
  );
}
