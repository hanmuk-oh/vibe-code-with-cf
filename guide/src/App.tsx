import { useEffect, useRef, useState } from "react";
import {
  LAST_CHECKED,
  REPO_URL,
  TUTORIALS,
  XP_PER_STEP,
  cleanStepTitle,
  getTutorial,
  routeHash,
  type Tutorial,
} from "./content";
import { Markdown } from "./Markdown";
import { AiPicker, MissionPane, VibeDemo } from "./Interactive";
import { PixelIcon } from "./PixelIcon";
import { CourseMap, CourseMapVertical } from "./CourseMap";
import { markDone, resetProgress, setLast, useStore } from "./store";

/* ---------- routing: #/<tutorial>/<step>?a=<anchor> ---------- */

type Route = { page: "home" } | { page: "tutorial"; tutorial: Tutorial; step: number; anchor?: string };

function parseHash(hash: string): Route {
  const m = /^#\/([\w-]+)(?:\/(\d+))?(?:\?a=([^&]+))?/.exec(hash);
  const tutorial = m && getTutorial(m[1]);
  if (!tutorial) return { page: "home" };
  const step = Math.min(Math.max(Number(m[2] ?? 1) - 1, 0), tutorial.steps.length - 1);
  return { page: "tutorial", tutorial, step, anchor: m[3] ? decodeURIComponent(m[3]) : undefined };
}

function useRoute() {
  const [route, setRoute] = useState(() => parseHash(location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseHash(location.hash));
    addEventListener("hashchange", onChange);
    return () => removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

/* ---------- shared bits ---------- */

function doneCount(done: Record<string, number[]>, t: Tutorial) {
  return Math.min(done[t.slug]?.length ?? 0, t.steps.length);
}

function useXp() {
  const { done } = useStore();
  return TUTORIALS.reduce((sum, t) => sum + doneCount(done, t), 0) * XP_PER_STEP;
}

function Meter({ value, label }: { value: number; label: string }) {
  return (
    <span className="meter" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} aria-label={label}>
      <span style={{ transform: `scaleX(${value / 100})` }} />
    </span>
  );
}

function Brand() {
  return (
    <a href="#/" className="brand">
      <PixelIcon name="logo" size={28} />
      <span className="brand-name">
        Vibe Code <span className="brand-soft">with Cloudflare</span>
      </span>
    </a>
  );
}

function XpChip() {
  const xp = useXp();
  const prev = useRef(xp);
  const [gain, setGain] = useState(0);
  useEffect(() => {
    if (xp > prev.current) {
      setGain(xp - prev.current);
      const t = setTimeout(() => setGain(0), 1200);
      prev.current = xp;
      return () => clearTimeout(t);
    }
    prev.current = xp;
  }, [xp]);
  return (
    <span className={`xp-chip ${gain ? "is-earning" : ""}`} title="Experience points: 10 for every step you finish">
      {gain > 0 && (
        <span className="xp-pop" aria-hidden="true">
          +{gain}
        </span>
      )}
      <PixelIcon name="xp" size={16} />
      <span>
        {xp} <abbr title="experience points">XP</abbr>
      </span>
    </span>
  );
}

function TopBar({ tutorial, step }: { tutorial?: Tutorial; step?: number }) {
  const pct = tutorial && step != null ? Math.round(((step + 1) / tutorial.steps.length) * 100) : 0;
  return (
    <header className="topbar">
      <Brand />
      {tutorial && step != null && (
        <div className="crumbs">
          <nav aria-label="You are here" className="crumb-trail">
            <a href={routeHash(tutorial.slug, 0)}>{tutorial.short}</a>
            <span aria-hidden="true">/</span>
            <span className="crumb-step">{cleanStepTitle(tutorial.steps[step].title)}</span>
          </nav>
          <Meter value={pct} label={`Step ${step + 1} of ${tutorial.steps.length}`} />
          <span className="crumb-pct" aria-hidden="true">
            {pct}%
          </span>
        </div>
      )}
      <div className="topbar-end">
        <XpChip />
        <AiPicker compact />
        <a className="top-link" href={REPO_URL} target="_blank" rel="noreferrer">
          GitHub <PixelIcon name="out" size={12} />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </header>
  );
}

/* ---------- home ---------- */

function LevelRow({ t, index }: { t: Tutorial; index: number }) {
  const { done } = useStore();
  const count = doneCount(done, t);
  const pct = Math.round((count / t.steps.length) * 100);
  const state = count === 0 ? "Start" : count >= t.steps.length ? "Replay" : "Continue";
  const resume = count > 0 && count < t.steps.length ? Math.min(count, t.steps.length - 1) : 0;
  return (
    <li className={`level ${count >= t.steps.length ? "is-cleared" : ""}`} style={{ ["--i" as string]: index }}>
      <a href={routeHash(t.slug, resume)} className="level-link">
        <span className="level-icon">
          <PixelIcon name={t.slug} size={36} />
          <span className="level-badge" aria-hidden="true">
            {t.num}
          </span>
        </span>
        <span className="level-main">
          <span className="level-title">
            <span className="sr-only">Tutorial {t.num}: </span>
            {t.short}
          </span>
          <span className="level-outcome">{t.outcome}</span>
        </span>
        <span className="level-side">
          <span className="level-meta">
            {t.time} · {t.steps.length} steps
          </span>
          <Meter value={pct} label={`${t.short}: ${pct}% done`} />
          <span className="level-cta">
            {state} <PixelIcon name="right" size={14} />
          </span>
        </span>
      </a>
    </li>
  );
}

function Home() {
  const { done, last, ai } = useStore();
  const started = Object.values(done).some((d) => d.length > 0);
  useEffect(() => {
    document.title = "Vibe Code with Cloudflare: build and ship by chatting with your AI";
  }, []);
  return (
    <>
      <TopBar />
      <main className="home" id="main-content" tabIndex={-1}>
        <section className="hero">
          <div className="hero-copy">
            <h1>
              Build it by chatting.
              <br />
              <span className="hero-hl">Ship it for real.</span>
            </h1>
            <p className="lede">
              A free, step-by-step course for people who have never coded. You tell an AI assistant what you want, it
              builds it, you check it, and Cloudflare puts it on the internet. ChatGPT, Claude, Copilot or Grok all work.
            </p>
            <div className="hero-actions">
              <a className="btn btn-sun" href={started && last ? last : "#/setup/1"}>
                {started ? "Continue where you left off" : "Start the course"} <PixelIcon name="right" size={16} />
              </a>
              <a className="btn btn-line" href="#levels">
                See all 9 tutorials
              </a>
            </div>
            <ul className="hero-facts">
              <li>No coding experience needed</li>
              <li>Windows-friendly</li>
              <li>$0 on Cloudflare, no domain to buy</li>
            </ul>
          </div>
          <div className="hero-demo">
            <VibeDemo />
          </div>
        </section>

        <section className="band" aria-labelledby="pick-ai-h">
          <div className="band-head">
            <h2 id="pick-ai-h">Pick your AI</h2>
            <p>
              The guide shows the steps for the assistant you use. Change it any time from the top bar.
              {ai ? "" : " Already pay for ChatGPT? Start with Codex."}
            </p>
          </div>
          <AiPicker />
        </section>

        <section className="band" id="levels" aria-labelledby="levels-h" tabIndex={-1}>
          <div className="band-head">
            <h2 id="levels-h">The course</h2>
            <p>Each tutorial builds on the last. Finish a step, press Next, collect XP. Your progress stays in this browser.</p>
          </div>
          <div className="map-frame">
            <CourseMap />
          </div>
          <CourseMapVertical />
          <ol className="levels">
            {TUTORIALS.map((t, i) => (
              <LevelRow key={t.slug} t={t} index={i} />
            ))}
          </ol>
        </section>

        <section className="band rules" aria-labelledby="rules-h">
          <h2 id="rules-h">Three rules of the game</h2>
          <ul className="rule-list">
            <li>
              <span className="rule-icon">
                <PixelIcon name="chat" size={28} />
              </span>
              <strong>You don't type code.</strong> You tell the AI what you want in plain words, like "add a dark mode
              button".
            </li>
            <li>
              <span className="rule-icon">
                <PixelIcon name="check" size={28} accent="var(--mint)" />
              </span>
              <strong>You check every step.</strong> Look at it on your own computer first. Something off? Just say so.
            </li>
            <li>
              <span className="rule-icon">
                <PixelIcon name="oauth" size={28} />
              </span>
              <strong>Nothing goes live without your yes.</strong> Publishing always asks first. Cloudflare's free plan
              covers the whole course, and a busy day pauses your site instead of billing you.
            </li>
          </ul>
        </section>

        <footer className="footer">
          <p>
            Prefer plain text? Every page comes from the{" "}
            <a href={`${REPO_URL}/tree/main/docs`} target="_blank" rel="noreferrer">
              Markdown files on GitHub
            </a>
            . Checked against Cloudflare's docs on {LAST_CHECKED}. An independent course, not made by Cloudflare.{" "}
            <button className="linklike" onClick={() => confirm("Reset all progress and XP?") && resetProgress()}>
              Reset progress
            </button>
          </p>
        </footer>
      </main>
    </>
  );
}

/* ---------- tutorial player ---------- */

function StepsDrawer({
  current,
  step,
  open,
  onClose,
}: {
  current: Tutorial;
  step: number;
  open: boolean;
  onClose: () => void;
}) {
  const { done } = useStore();
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open, onClose]);
  return (
    <>
      <div className={`scrim ${open ? "is-open" : ""}`} onClick={onClose} aria-hidden="true" />
      <aside id="steps-drawer" className={`drawer ${open ? "is-open" : ""}`} aria-label="Course contents" aria-hidden={!open}>
        <div className="drawer-head">
          <a href="#/" className="drawer-home">
            <PixelIcon name="left" size={14} /> All tutorials
          </a>
          <button ref={closeRef} className="icon-btn" onClick={onClose} aria-label="Close steps">
            <PixelIcon name="close" size={18} />
          </button>
        </div>
        <ol className="toc">
          {TUTORIALS.map((t) => {
            const isCurrent = t.slug === current.slug;
            const cleared = doneCount(done, t) >= t.steps.length;
            return (
              <li key={t.slug} className={isCurrent ? "is-current" : ""}>
                <a href={routeHash(t.slug, 0)} className="toc-tutorial">
                  <PixelIcon name={cleared ? "check" : t.slug} size={22} />
                  <span>
                    <span className="toc-num">{t.num} ·</span> {t.short}
                  </span>
                </a>
                {isCurrent && (
                  <ol className="toc-steps">
                    {t.steps.map((s, i) => {
                      const isDone = done[t.slug]?.includes(i);
                      return (
                        <li key={s.slug}>
                          <a
                            href={routeHash(t.slug, i)}
                            className={`${i === step ? "is-active" : ""} ${isDone ? "is-done" : ""}`}
                            aria-current={i === step ? "step" : undefined}
                          >
                            <span className="dot" aria-hidden="true">
                              {isDone ? <PixelIcon name="check" size={12} /> : i + 1}
                            </span>
                            {cleanStepTitle(s.title)}
                            {isDone && <span className="sr-only"> (done)</span>}
                          </a>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </li>
            );
          })}
        </ol>
      </aside>
    </>
  );
}

function TutorialPage({ tutorial, step, anchor }: { tutorial: Tutorial; step: number; anchor?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { done } = useStore();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const current = tutorial.steps[step];
  const index = TUTORIALS.indexOf(tutorial);
  const nextTutorial = TUTORIALS[index + 1];
  const isLast = step === tutorial.steps.length - 1;
  const stepDone = !!done[tutorial.slug]?.includes(step);

  useEffect(() => {
    setLast(location.hash || routeHash(tutorial.slug, step));
    setMenuOpen(false);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = anchor && document.getElementById(anchor);
    if (target) target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    else window.scrollTo({ top: 0 });
    titleRef.current?.focus({ preventScroll: true });
    document.title = `${cleanStepTitle(current.title)} · ${tutorial.short} · Vibe Code with Cloudflare`;
  }, [tutorial, step, anchor, current.title]);

  const nextHref = isLast ? (nextTutorial ? routeHash(nextTutorial.slug, 0) : "#/") : routeHash(tutorial.slug, step + 1);
  const nextName = isLast
    ? nextTutorial
      ? `Next tutorial: ${nextTutorial.short}`
      : "Finish the course"
    : cleanStepTitle(tutorial.steps[step + 1].title);
  const onNext = () => markDone(tutorial.slug, step);

  return (
    <>
      <TopBar tutorial={tutorial} step={step} />
      <StepsDrawer current={tutorial} step={step} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="player">
        <main className="lesson" id="main-content" tabIndex={-1}>
          <div className="lesson-head">
            <span className="pane-label">
              <PixelIcon name={tutorial.slug} size={18} /> Tutorial {tutorial.num} · {tutorial.title}
            </span>
          </div>
          <div className="lesson-body">
            <h1 id={current.slug} className="step-title" ref={titleRef} tabIndex={-1}>
              <span className="step-no">{String(step + 1).padStart(2, "0")}.</span> {cleanStepTitle(current.title)}
            </h1>
            <Markdown key={`${tutorial.slug}-${step}`} source={current.body} tutorial={tutorial} checkKey={`${tutorial.slug}:${step}`} />
            <p className="source-note">
              Reading the Markdown instead?{" "}
              <a href={`${REPO_URL}/blob/main/docs/${tutorial.file}`} target="_blank" rel="noreferrer">
                docs/{tutorial.file}
              </a>
            </p>
          </div>
        </main>
        <MissionPane tutorial={tutorial} step={step} nextHref={nextHref} nextName={nextName} onNext={onNext} />
      </div>

      <nav className="stepbar" aria-label="Step navigation">
        <button
          className="icon-btn btn-frame"
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-controls="steps-drawer"
          aria-label="All steps"
        >
          <PixelIcon name="menu" size={20} />
        </button>
        <div className="stepbar-info">
          <strong>{cleanStepTitle(current.title)}</strong>
          <span>
            Step {step + 1} / {tutorial.steps.length}
            <span className={`xp-pill ${stepDone ? "is-earned" : ""}`}>
              {stepDone ? <PixelIcon name="check" size={10} /> : "+"}
              {XP_PER_STEP} XP
            </span>
          </span>
        </div>
        <div className="stepbar-actions">
          {step > 0 ? (
            <a className="btn btn-frame btn-back" href={routeHash(tutorial.slug, step - 1)} aria-label="Back">
              <PixelIcon name="left" size={14} />
              <span className="btn-text">Back</span>
            </a>
          ) : (
            <a className="btn btn-frame btn-back" href={index > 0 ? routeHash(TUTORIALS[index - 1].slug, 0) : "#/"} aria-label="Back">
              <PixelIcon name="left" size={14} />
              <span className="btn-text">Back</span>
            </a>
          )}
          <a className="btn btn-sun" href={nextHref} onClick={onNext}>
            Next <PixelIcon name="right" size={14} />
          </a>
        </div>
      </nav>
    </>
  );
}

export default function App() {
  const route = useRoute();
  return (
    <>
      <a
        className="skip"
        href="#/"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
      >
        Skip to content
      </a>
      {route.page === "home" ? (
        <Home />
      ) : (
        <TutorialPage tutorial={route.tutorial} step={route.step} anchor={route.anchor} />
      )}
    </>
  );
}
