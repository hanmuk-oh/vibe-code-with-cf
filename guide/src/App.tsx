import { useEffect, useState } from "react";
import {
  LAST_CHECKED,
  REPO_URL,
  TUTORIALS,
  cleanStepTitle,
  getTutorial,
  imageUrl,
  routeHash,
  type Tutorial,
} from "./content";
import { Markdown } from "./Markdown";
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

function progressOf(done: Record<string, number[]>, t: Tutorial) {
  return Math.round(((done[t.slug]?.length ?? 0) / t.steps.length) * 100);
}

function Header() {
  return (
    <header className="topbar">
      <a href="#/" className="brand">
        <img src="/favicon.svg" alt="" width={28} height={28} />
        <span>
          Vibe Code <span className="brand-soft">with Cloudflare</span>
        </span>
      </a>
      <nav className="topnav">
        <a href="#/setup/1">Start</a>
        <a href={REPO_URL} target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
      </nav>
    </header>
  );
}

/* ---------- home ---------- */

function Home() {
  const { done, last } = useStore();
  const started = Object.values(done).some((d) => d.length > 0);
  return (
    <main className="home">
      <section className="hero">
        <p className="eyebrow">Free course · Windows-friendly · No coding experience needed</p>
        <h1>
          Build your own website, app and AI&nbsp;tools by <em>chatting</em>.
        </h1>
        <p className="lede">
          You describe what you want. Claude writes the code. Cloudflare puts it on the internet. This guide walks
          you through every click, one small step at a time.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={started && last ? last : "#/setup/1"}>
            {started ? "Continue where you left off →" : "Start the course →"}
          </a>
          <a className="btn btn-ghost" href="#journey">
            See what you'll build
          </a>
        </div>
      </section>

      <section className="panel">
        <h2>How vibe coding works</h2>
        <img className="diagram" src={imageUrl("images/loop.svg")} alt="Describe, build, look, check, publish, repeat" />
        <div className="three">
          <div>
            <strong>You don't type code.</strong>
            <p>You tell Claude what you want in plain words, like "add a dark mode button".</p>
          </div>
          <div>
            <strong>You check every step.</strong>
            <p>Preview on your own computer first. If something looks wrong, just say so.</p>
          </div>
          <div>
            <strong>Publishing asks first.</strong>
            <p>Nothing goes live until you say yes. Cloudflare's free plan covers it all.</p>
          </div>
        </div>
      </section>

      <section className="panel" id="journey">
        <h2 className="sr-only">Your journey</h2>
        <img className="diagram" src={imageUrl("images/course-map.svg")} alt="Course map from setup to your own project" />
        <ol className="cards">
          {TUTORIALS.map((t) => {
            const pct = progressOf(done, t);
            return (
              <li key={t.slug}>
                <a className="card" href={routeHash(t.slug, 0)}>
                  <span className="card-emoji" aria-hidden="true">
                    {t.emoji}
                  </span>
                  <span className="card-num">Tutorial {t.num}</span>
                  <span className="card-title">{t.short}</span>
                  <span className="card-outcome">{t.outcome}</span>
                  <span className="card-foot">
                    <span>⏱ {t.time}</span>
                    <span>{t.steps.length} steps</span>
                  </span>
                  <span className="bar" aria-label={`${pct}% done`}>
                    <span style={{ width: `${pct}%` }} />
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="panel plain">
        <h2>Prefer plain text?</h2>
        <p>
          Every page here comes from the Markdown files in the course repository. Open the{" "}
          <a href={`${REPO_URL}/tree/main/docs`} target="_blank" rel="noreferrer">
            docs folder on GitHub ↗
          </a>
          , or open the repository in VS Code and read them there.
        </p>
      </section>

      <footer className="footer">
        <p>
          Content checked against Cloudflare's docs on {LAST_CHECKED}. Your progress is saved in this browser only.{" "}
          <button className="linklike" onClick={() => confirm("Reset all progress?") && resetProgress()}>
            Reset progress
          </button>
        </p>
      </footer>
    </main>
  );
}

/* ---------- tutorial ---------- */

function Sidebar({ current, step, open, onClose }: { current: Tutorial; step: number; open: boolean; onClose: () => void }) {
  const { done } = useStore();
  return (
    <aside className={`sidebar ${open ? "is-open" : ""}`} aria-label="Course contents">
      <button className="sidebar-close" onClick={onClose} aria-label="Close menu">
        ✕
      </button>
      <a href="#/" className="sidebar-home">
        ← All tutorials
      </a>
      <ol className="toc">
        {TUTORIALS.map((t) => {
          const isCurrent = t.slug === current.slug;
          const finished = (done[t.slug]?.length ?? 0) >= t.steps.length;
          return (
            <li key={t.slug} className={isCurrent ? "is-current" : ""}>
              <a href={routeHash(t.slug, 0)} className="toc-tutorial">
                <span aria-hidden="true">{finished ? "✅" : t.emoji}</span>
                <span>
                  <small>Tutorial {t.num}</small>
                  {t.short}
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
                            {isDone ? "✓" : i + 1}
                          </span>
                          {cleanStepTitle(s.title)}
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
  );
}

function TutorialPage({ tutorial, step, anchor }: { tutorial: Tutorial; step: number; anchor?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const current = tutorial.steps[step];
  const index = TUTORIALS.indexOf(tutorial);
  const nextTutorial = TUTORIALS[index + 1];
  const isLast = step === tutorial.steps.length - 1;
  const pct = Math.round(((step + 1) / tutorial.steps.length) * 100);

  useEffect(() => {
    setLast(location.hash || routeHash(tutorial.slug, step));
    setMenuOpen(false);
    const target = anchor && document.getElementById(anchor);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo({ top: 0 });
    document.title = `${cleanStepTitle(current.title)} · ${tutorial.short} · Vibe Code with Cloudflare`;
  }, [tutorial, step, anchor, current.title]);

  const nextHref = isLast
    ? nextTutorial
      ? routeHash(nextTutorial.slug, 0)
      : "#/"
    : routeHash(tutorial.slug, step + 1);

  return (
    <div className="layout">
      <Sidebar current={tutorial} step={step} open={menuOpen} onClose={() => setMenuOpen(false)} />
      {menuOpen && <div className="scrim" onClick={() => setMenuOpen(false)} />}
      <main className="content">
        <div className="progress" aria-hidden="true">
          <span style={{ width: `${pct}%` }} />
        </div>
        <button className="menu-btn" onClick={() => setMenuOpen(true)}>
          ☰ Steps
        </button>
        <p className="eyebrow">
          {tutorial.emoji} Tutorial {tutorial.num}: {tutorial.title} · Step {step + 1} of {tutorial.steps.length}
        </p>
        <h1 id={current.slug} className="step-title">
          {cleanStepTitle(current.title)}
        </h1>

        <Markdown key={`${tutorial.slug}-${step}`} source={current.body} tutorial={tutorial} checkKey={`${tutorial.slug}:${step}`} />

        <nav className="stepnav" aria-label="Step navigation">
          {step > 0 ? (
            <a className="btn btn-ghost" href={routeHash(tutorial.slug, step - 1)}>
              ← Back
            </a>
          ) : (
            <span />
          )}
          <a className="btn btn-primary" href={nextHref} onClick={() => markDone(tutorial.slug, step)}>
            {isLast
              ? nextTutorial
                ? `Done! Next: ${nextTutorial.short} →`
                : "Finish the course 🎉"
              : `Next: ${cleanStepTitle(tutorial.steps[step + 1].title)} →`}
          </a>
        </nav>
        <p className="source-note">
          Reading the Markdown instead?{" "}
          <a href={`${REPO_URL}/blob/main/docs/${tutorial.file}`} target="_blank" rel="noreferrer">
            docs/{tutorial.file} ↗
          </a>
        </p>
      </main>
    </div>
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
      <Header />
      <div id="main-content" tabIndex={-1}>
        {route.page === "home" ? (
          <Home />
        ) : (
          <TutorialPage tutorial={route.tutorial} step={route.step} anchor={route.anchor} />
        )}
      </div>
    </>
  );
}
