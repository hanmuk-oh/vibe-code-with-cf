import { useSyncExternalStore } from "react";

// Tiny localStorage-backed store: progress survives closing the browser, no account needed.
type State = {
  done: Record<string, number[]>; // tutorial slug → finished step indexes
  checks: Record<string, boolean>; // checklist items ticked
  last?: string; // last visited route hash
};

const KEY = "vibe-code-guide:v1";
const listeners = new Set<() => void>();

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { done: {}, checks: {}, ...JSON.parse(raw) };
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

export function useStore() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
  );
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

export function resetProgress() {
  update(() => ({ done: {}, checks: {} }));
}
