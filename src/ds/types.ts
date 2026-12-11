import type { ReactNode } from "react";

/* The shape of one component page in Design system → Components.
   Every entry in src/ds/registry/ is a ComponentDoc. */

export type CategoryId = "forms" | "display" | "feedback" | "overlays" | "navigation" | "layout";

export const CATEGORIES: { id: CategoryId; label: string; lead: string }[] = [
  { id: "forms", label: "Forms and input", lead: "Collect choices, text and dates." },
  { id: "display", label: "Data display", lead: "Show people, values and groups of information." },
  { id: "feedback", label: "Messages and feedback", lead: "Tell people what happened or what is happening." },
  { id: "overlays", label: "Overlays", lead: "Layers that open above the page." },
  { id: "navigation", label: "Navigation", lead: "Move between places and views." },
  { id: "layout", label: "Layout", lead: "Structure, grouping and dividers." },
];

export type Value = string | boolean;
export type Values = Record<string, Value>;

/** One setting in a playground's "Try it" panel. */
export type Control =
  | { kind: "choice"; id: string; label: string; options: string[]; initial: string }
  | { kind: "text"; id: string; label: string; initial: string }
  | { kind: "bool"; id: string; label: string; initial: boolean };

export interface Playground {
  controls: Control[];
  /** The live component for the current settings. */
  render: (v: Values) => ReactNode;
  /** The code for the current settings. Changes as the settings change. */
  code: (v: Values) => string;
  /** The preview stretches to the canvas width (inputs, tables). */
  fill?: boolean;
}

export interface Example {
  id: string;
  title: string;
  /** One line under the title, only if the example needs explaining. */
  note?: string;
  /** Exactly the code that `render` runs, as a person would write it. */
  code: string;
  render: () => ReactNode;
  fill?: boolean;
  /** The example opens over the whole page (dialog, drawer). The theme and width switches can't apply to it, so the bar says so instead. */
  overlay?: boolean;
}

export interface PropRow {
  prop: string;
  /** Allowed values, or a short description in plain words, e.g. ["text"], ["an icon"]. */
  choices: string[];
  /** Default value, or "–" when there is none. */
  fallback: string;
  note?: string;
}

/** Another part that ships in the same package and is explained on this component's page.
    The finder and the Components filter list it, and open this page. */
export interface Part {
  /** Name as designers say it: "Date input". */
  name: string;
  /** Name in code: "DateInput". */
  tag: string;
  summary: string;
  keywords: string;
  preview?: () => ReactNode;
  fit?: "tall" | "wide";
}

export interface ComponentDoc {
  /** Address: #components/{slug}. Lower case, hyphens. */
  slug: string;
  /** Name as designers say it, sentence case: "Text input". */
  name: string;
  /** Name in code: "TextInput". */
  tag: string;
  /** npm package, or null when the component is built in this site and can't be installed yet. */
  pkg: string | null;
  /** Only when pkg is null. True when @acko/css ships working styles for it, so the page offers plain markup
      with the official class names to copy. Left out when nothing can be used yet: the page then offers no code. */
  markup?: boolean;
  /** For a markup component: the stylesheet line a project needs. */
  styleImport?: string;
  /** For built-here components: the file it lives in. Kept for whoever maintains this site; never shown as something to import. */
  source?: string;
  /** Other parts from the same package that this page covers. */
  parts?: Part[];
  /** Stylesheet in @acko/css to read the tokens from, without ".css". Defaults to the slug. */
  css?: string;
  category: CategoryId;
  /** One plain sentence: what it does for the person using the product. */
  summary: string;
  /** Plain words people might search with, space separated. */
  keywords: string;
  /** A small, still picture of the component for index cards. No interaction. */
  preview: () => ReactNode;
  /** Set when the picture is taller or wider than an index card, so the card shrinks it more. */
  fit?: "tall" | "wide";
  playground?: Playground;
  examples: Example[];
  /** Usage. */
  when: string[];
  notFor: string[];
  choose?: string[];
  /** [do, don't] pairs. */
  pairs: [string, string][];
  a11y: string[];
  /** Code. The import line is empty for a built-here component: there is nothing to import yet. */
  importLine: string;
  /** One line under the Options table, for anything the table leaves out. */
  propsNote?: string;
  props: PropRow[];
  compose: string[];
  /** Token names for built-here components. Package components are read from their stylesheet. */
  tokens?: string[];
}
