import { useSyncExternalStore } from "react";

// Tiny localStorage-backed store: progress survives closing the browser, no account needed.
type State = {
  done: Record<string, number[]>; // tutorial slug → finished step indexes
  checks: Record<string, boolean>; // checklist items ticked
  last?: string; // last visited route hash
  ai?: string; // which AI assistant the reader uses (see AIS in content.ts)
};

const KEY = "vibe-code-guide:v1";
const listeners = new Set<() => void>();

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    const saved = raw ? JSON.parse(raw) : null;
    if (saved && typeof saved === "object") {
      return {
        ...saved,
        done: saved.done && typeof saved.done === "object" ? saved.done : {},
        checks: saved.checks && typeof saved.checks === "object" ? saved.checks : {},
      };
    }
  } catch {
    /* private mode or corrupted: start fresh */
  }
  return { done: {}, checks: {} };
}

let state = load();

function update(fn: (s: State) => State) {
  state = fn(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage full or blocked: keep in memory */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

// Keep several open tabs in step: another tab saved progress → reload it here.
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    state = load();
    listeners.forEach((l) => l());
  });
}

export function useStore() {
  return useSyncExternalStore(subscribe, () => state);
}

export function markDone(slug: string, step: number) {
  update((s) => {
    const list = s.done[slug] ?? [];
    if (list.includes(step)) return s;
    return { ...s, done: { ...s.done, [slug]: [...list, step] } };
  });
}

export function toggleCheck(key: string) {
  update((s) => ({ ...s, checks: { ...s.checks, [key]: !s.checks[key] } }));
}

export function setLast(hash: string) {
  if (state.last === hash) return;
  update((s) => ({ ...s, last: hash }));
}

export function setAi(ai: string) {
  update((s) => ({ ...s, ai }));
}

export function resetProgress() {
  update((s) => ({ done: {}, checks: {}, ai: s.ai }));
}
