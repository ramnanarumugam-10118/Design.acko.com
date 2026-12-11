import { useMemo, useSyncExternalStore } from "react";

export interface Route {
  /** Everything after the #, e.g. "components/button/code". */
  path: string;
  /** First segment, e.g. "components". */
  page: string;
  /** Remaining segments. */
  rest: string[];
}

function subscribe(fn: () => void): () => void {
  window.addEventListener("hashchange", fn);
  return () => window.removeEventListener("hashchange", fn);
}

function snapshot(): string {
  return window.location.hash;
}

export function parse(hash: string): Route {
  let raw = hash.replace(/^#\/?/, "");
  try {
    raw = decodeURIComponent(raw);
  } catch {
    // Keep the raw text if it is not valid encoding.
  }
  const path = raw || "home";
  const [page, ...rest] = path.split("/");
  return { path, page, rest };
}

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, snapshot, snapshot);
  return useMemo(() => parse(hash), [hash]);
}

export function go(to: string): void {
  window.location.hash = to;
}

/** Scroll to a section on the current page and move keyboard focus to it. */
export function jumpTo(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}
