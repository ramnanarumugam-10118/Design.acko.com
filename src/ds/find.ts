import { COMPONENTS } from "./registry";
import type { ComponentDoc, Part } from "./types";

export const STOP_WORDS = new Set(["a", "an", "the", "to", "of", "for", "in", "on", "is", "it", "do", "i", "my", "me", "can", "how", "what", "where", "with", "and", "or", "use", "need", "want", "show", "let", "lets"]);

/** One result: a component page, or another part that is explained on that page (`part` is set). */
export interface Found {
  doc: ComponentDoc;
  part?: Part;
}

/** Every component, each followed by the other parts its page covers. */
export const ENTRIES: Found[] = COMPONENTS.flatMap((doc) => [{ doc }, ...(doc.parts ?? []).map((part) => ({ doc, part }))]);

function split(text: string): string[] {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}

/** The words a result can be found by: its name, its name in code, what it does, and its search words. */
function wordsOf({ doc, part }: Found): string[] {
  const of = part ?? doc;
  return split(`${of.name} ${of.tag} ${of.summary} ${of.keywords}`);
}

/** “dates” finds “date”. */
function stem(word: string): string {
  return word.length > 3 && word.endsWith("s") ? word.slice(0, -1) : word;
}

/** Search components by name or by what they do. A search word must start a word of the component:
    “date” finds “date picker” but not “updates”. `near` means nothing matched every word and these are the closest. */
export function findComponents(query: string): { hits: Found[]; near: boolean } {
  const all = split(query);
  if (!all.length) return { hits: ENTRIES, near: false };
  const kept = all.filter((w) => w.length > 1 && !STOP_WORDS.has(w));
  const words = (kept.length ? kept : all).map(stem);
  const has = (hay: string[], word: string) => hay.some((h) => h.startsWith(word));
  const full = ENTRIES.filter((entry) => {
    const hay = wordsOf(entry);
    return words.every((w) => has(hay, w));
  });
  if (full.length) return { hits: full, near: false };
  const near = ENTRIES.filter((entry) => {
    const hay = wordsOf(entry);
    return words.some((w) => w.length > 2 && has(hay, w));
  });
  return { hits: near, near: true };
}
