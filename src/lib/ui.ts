import { useSyncExternalStore } from "react";

/* Which side panel is open. Not saved: it resets on reload. */

export type Panel = "chat" | "proto" | null;

let panel: Panel = null;
const listeners = new Set<() => void>();

function subscribe(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function openPanel(next: Panel): void {
  panel = next;
  listeners.forEach((fn) => fn());
}

export function usePanel(): Panel {
  return useSyncExternalStore(
    subscribe,
    () => panel,
    () => panel,
  );
}
