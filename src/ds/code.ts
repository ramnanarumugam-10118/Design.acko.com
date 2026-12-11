import type { Value } from "./types";

/**
 * Write a JSX tag as text, for playground code.
 * - Props equal to their default are left out.
 * - `true` prints as a bare prop, `false` is left out (or `name={false}` when the default is true).
 * - A string wrapped in braces, e.g. "{<ArrowRight />}", prints as-is: name={<ArrowRight />}.
 */
export function jsx(tag: string, props: Record<string, Value | undefined>, children?: string, defaults: Record<string, Value> = {}): string {
  const parts: string[] = [];
  for (const [name, value] of Object.entries(props)) {
    if (value === undefined || value === "" || value === defaults[name]) continue;
    if (value === true) parts.push(name);
    else if (value === false) {
      if (defaults[name] === true) parts.push(`${name}={false}`);
    } else if (value.startsWith("{") && value.endsWith("}")) parts.push(`${name}=${value}`);
    else parts.push(`${name}="${value}"`);
  }
  const open = parts.length > 3 ? `<${tag}\n  ${parts.join("\n  ")}\n` : `<${tag}${parts.length ? " " + parts.join(" ") : ""}`;
  const multi = parts.length > 3;
  if (children === undefined || children === "") return `${open}${multi ? "/>" : " />"}`;
  return multi ? `${open}>\n  ${children}\n</${tag}>` : `${open}>${children}</${tag}>`;
}

/** Put an import line (or several) above a snippet. */
export function withImport(importLine: string, body: string): string {
  return `${importLine}\n\n${body}`;
}
