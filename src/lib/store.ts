import { useSyncExternalStore } from "react";

export type ViewId = "pm" | "des" | "dev" | "brand";

export interface User {
  email: string;
  name: string;
}

export interface State {
  user: User | null;
  /** Onboarding variant: 1 = no questions, 2 = two questions. */
  flow: "1" | "2";
  view: ViewId;
  team: string;
  /** Onboarding finished (or skipped). */
  done: boolean;
  welcomed: boolean;
  theme: "light" | "dark";
  /** "Check if it can ship" variant: A = read the answer, B = run the check. */
  ver: "A" | "B";
}

const PREFIX = "adk-";

/** The sample person: "Use sample account" on the sign-in screen signs in as them. */
export const SAMPLE_EMAIL = "kumar@acko.com";
/** The sample person's earlier address. A browser that still has it stored moves to the current one. */
const OLD_SAMPLE_EMAIL = "priya.sharma@acko.com";

const DEFAULTS: State = {
  user: null,
  flow: "1",
  view: "pm",
  team: "",
  done: false,
  welcomed: false,
  theme: "light",
  ver: "B",
};

function read(): State {
  const next: Record<string, unknown> = { ...DEFAULTS };
  for (const key of Object.keys(DEFAULTS)) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      if (raw !== null) next[key] = JSON.parse(raw);
    } catch {
      // Unreadable storage: keep the default.
    }
  }
  const state = next as unknown as State;
  if (state.user?.email === OLD_SAMPLE_EMAIL) state.user = { email: SAMPLE_EMAIL, name: nameFromEmail(SAMPLE_EMAIL) };
  return state;
}

let state = read();
const listeners = new Set<() => void>();

export function getState(): State {
  return state;
}

export function setState(patch: Partial<State>): void {
  state = { ...state, ...patch };
  for (const key of Object.keys(patch) as (keyof State)[]) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(state[key]));
    } catch {
      // Private mode: the choice lasts for this visit only.
    }
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function useStore(): State {
  return useSyncExternalStore(subscribe, getState, getState);
}

export function signOut(): void {
  setState({ user: null, done: false, welcomed: false, view: "pm", team: "" });
}

export function nameFromEmail(email: string): string {
  const first = email.split("@")[0].split(/[._-]/)[0] || "there";
  return first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
}
