import { jsx } from "../../code";
import type { Value } from "../../types";

/* Small helpers for writing playground code that has tags inside tags.
   Shared by the display and structure registries. */

/** Indent every line that has text on it. */
export function indent(text: string, by = 2): string {
  const pad = " ".repeat(by);
  return text
    .split("\n")
    .map((line) => (line ? pad + line : line))
    .join("\n");
}

/** A tag written by jsx() with other tags inside it, one per line. Empty children are left out. */
export function nest(tag: string, props: Record<string, Value | undefined>, children: string[], defaults: Record<string, Value> = {}): string {
  const mark = "__children__";
  const body = indent(children.filter(Boolean).join("\n"));
  const out = jsx(tag, props, mark, defaults);
  return out.includes(`\n  ${mark}\n`) ? out.replace(`  ${mark}`, () => body) : out.replace(mark, () => `\n${body}\n`);
}

/** Import lines in the order given, without the ones that are switched off. */
export function imports(...lines: (string | false)[]): string {
  return lines.filter(Boolean).join("\n");
}

/**
 * The source of one small component, cut out of a demos file that was imported as text
 * (import demos from "./demos.tsx?raw"). The example code and the running example are then
 * the same text, so they can't drift apart. The component must start with "export function Name("
 * at the start of a line and end with a closing brace on its own line.
 */
export function demoCode(source: string, name: string): string {
  const start = source.indexOf(`export function ${name}(`);
  const end = start < 0 ? -1 : source.indexOf("\n}\n", start);
  return end < 0 ? "" : source.slice(start + "export ".length, end + 2);
}

/** One prop as text, the way jsx() writes it. Empty when the value is empty or equal to its default. */
export function prop(name: string, value: Value | undefined, fallback?: Value): string {
  if (value === undefined || value === "" || value === fallback) return "";
  if (value === true) return name;
  if (value === false) return fallback === true ? `${name}={false}` : "";
  return value.startsWith("{") && value.endsWith("}") ? `${name}=${value}` : `${name}="${value}"`;
}

/** A tag with one prop per line, for tags whose props hold other tags. Empty props are left out. */
export function block(tag: string, props: string[], children?: string): string {
  const open = `<${tag}\n${indent(props.filter(Boolean).join("\n"))}\n`;
  return children ? `${open}>\n${indent(children)}\n</${tag}>` : `${open}/>`;
}
