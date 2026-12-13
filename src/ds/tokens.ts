import raw from "@acko/tokens/tokens.css?raw";

/* Reads Umbrella's own token file, so every name and value on the Foundations
   pages is exactly what the packages ship. Nothing here is typed by hand. */

export type Layer = "semantic" | "component" | "brand" | "foundation" | "typography" | "shadow" | "primitive";

export const LAYERS: { id: Layer; label: string; help: string }[] = [
  { id: "semantic", label: "By job", help: "Named for what they do. Use these." },
  { id: "component", label: "Component", help: "Set inside a component. Rarely needed by hand." },
  { id: "foundation", label: "Space, radius, motion", help: "Spacing, radius, borders, layers and timing." },
  { id: "typography", label: "Type", help: "Font sizes, line heights and weights." },
  { id: "shadow", label: "Shadow", help: "Shadows and blur." },
  { id: "brand", label: "Brand", help: "The brand's own colours. Feed the tokens named by job." },
  { id: "primitive", label: "Base palette", help: "Raw colours. Never use these directly." },
];

export interface Token {
  /** With the two dashes, e.g. "--textPrimary". */
  name: string;
  /** As written in the file (light theme), e.g. "var(--solidGrey750)". */
  value: string;
  /** As written for the dark theme, when it differs. */
  dark?: string;
  layer: Layer;
  /** The sub-heading it sits under in the file, e.g. "surface/page". */
  group: string;
}

const BANNERS: [RegExp, Layer | "dark" | "skip"][] = [
  [/PRIMITIVE TOKENS/, "primitive"],
  [/TYPOGRAPHY FOUNDATION/, "typography"],
  [/BRAND TOKENS/, "brand"],
  [/FOUNDATION TOKENS/, "foundation"],
  [/SEMANTIC TOKENS.*LIGHT/, "semantic"],
  [/SEMANTIC TOKENS.*DARK/, "dark"],
  [/SHADOW STYLES/, "shadow"],
  [/COMPONENT TOKENS/, "component"],
];

function cleanGroup(text: string): string {
  return text
    .replace(/\(.*?\)/g, "")
    .replace(/\/\*$/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseTokens(css: string): Token[] {
  const lines = css.split("\n");
  const tokens: Token[] = [];
  const dark = new Map<string, string>();
  let layer: Layer | "dark" | "skip" = "skip";
  let group = "";
  let depth = 0;
  let skipRule = false;

  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (t.startsWith("/* ====")) {
      const title = (lines[i + 1] ?? "").trim();
      layer = BANNERS.find(([re]) => re.test(title))?.[1] ?? "skip";
      group = "";
      continue;
    }
    const heading = t.match(/^\/\* --- (.+?) --- \*\/$/) ?? (depth === 1 ? t.match(/^\/\* ([A-Za-z][A-Za-z ]{2,30}) \*\/$/) : null);
    if (heading) {
      group = cleanGroup(heading[1]);
      continue;
    }
    if (t.endsWith("{")) {
      depth++;
      if (depth === 1) skipRule = t.includes("data-brand") || t.startsWith("@");
      continue;
    }
    if (t === "}") {
      depth = Math.max(0, depth - 1);
      continue;
    }
    if (depth !== 1 || skipRule || layer === "skip") continue;
    const decl = t.match(/^(--[A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (!decl) continue;
    let value = decl[2];
    while (!/;\s*(\/\*.*\*\/)?\s*$/.test(value) && i + 1 < lines.length) {
      i++;
      value += " " + lines[i].trim();
    }
    value = value.replace(/;\s*(\/\*.*\*\/)?\s*$/, "").trim();
    if (layer === "dark") dark.set(decl[1], value);
    else tokens.push({ name: decl[1], value, layer, group });
  }

  for (const token of tokens) {
    const d = dark.get(token.name);
    if (d !== undefined && d !== token.value) token.dark = d;
  }
  return tokens;
}

export const TOKENS: Token[] = parseTokens(raw);

const BY_NAME = new Map(TOKENS.map((t) => [t.name, t]));

export function getToken(name: string): Token | undefined {
  return BY_NAME.get(name);
}

export function hasToken(name: string): boolean {
  return BY_NAME.has(name);
}

/** Follow var(--x) references until a real value, for one theme. */
export function resolve(name: string, theme: "light" | "dark" = "light", hops = 0): string {
  const token = BY_NAME.get(name);
  if (!token || hops > 10) return "";
  const value = theme === "dark" && token.dark !== undefined ? token.dark : token.value;
  const ref = value.match(/^var\((--[A-Za-z0-9_-]+)\)$/);
  return ref ? resolve(ref[1], theme, hops + 1) : value;
}

/** The base-palette colour a token ends at, for one theme: follows var(--x) references to the last name.
    Undefined when the value is written out in the token itself. */
export function source(name: string, theme: "light" | "dark" = "light", hops = 0): Token | undefined {
  const token = BY_NAME.get(name);
  if (!token || hops > 10) return undefined;
  const value = theme === "dark" && token.dark !== undefined ? token.dark : token.value;
  const ref = value.match(/^var\((--[A-Za-z0-9_-]+)\)$/);
  if (ref) return source(ref[1], theme, hops + 1);
  return token.layer === "primitive" ? token : undefined;
}

export function isColor(value: string): boolean {
  return /^(#|rgb|hsl|oklch)/i.test(value);
}

/** px for rem/px lengths, e.g. "0.875rem" → 14. */
export function toPx(value: string): number | null {
  const m = value.match(/^(-?[\d.]+)(px|rem)?$/);
  if (!m) return null;
  return Math.round(parseFloat(m[1]) * (m[2] === "rem" ? 16 : 1) * 100) / 100;
}

export function tokensIn(layer: Layer, group?: string | RegExp): Token[] {
  return TOKENS.filter((t) => t.layer === layer && (group === undefined || (typeof group === "string" ? t.group === group : group.test(t.group))));
}

export function tokensNamed(prefix: RegExp): Token[] {
  return TOKENS.filter((t) => prefix.test(t.name));
}

/* ── Which tokens does a component's stylesheet use? ──────── */

const SHEETS = import.meta.glob("/node_modules/@acko/css/src/*.css", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

function sheet(name: string): string {
  return SHEETS[`/node_modules/@acko/css/src/${name}.css`] ?? "";
}

export interface TokenUse {
  /** Token names that exist in the token file. */
  known: string[];
  /** Names the stylesheet reads that the token file no longer defines. */
  stale: string[];
}

export function tokensUsedBy(sheetName: string): TokenUse {
  const css = sheet(sheetName);
  const names = Array.from(new Set(Array.from(css.matchAll(/var\((--[A-Za-z0-9_-]+)/g), (m) => m[1]))).sort();
  const known: string[] = [];
  const stale: string[] = [];
  for (const name of names) {
    if (name.startsWith("--acko-") || name.startsWith("--tw-")) continue;
    if (BY_NAME.has(name)) known.push(name);
    else if (!new RegExp(`(^|[\\s;{])${name}\\s*:`).test(css) && !THEME_ONLY.test(name)) stale.push(name);
  }
  return { known, stale };
}

const WEIGHTS: Record<string, string> = { "400": "Regular", "500": "Medium", "600": "Semibold" };

/** Size, line height and weight of a text style, read from Umbrella's typography stylesheet. */
export function textStyleSpec(style: string): string {
  const rule = sheet("typography").match(new RegExp(`\\.acko-text-${style}\\s*\\{([^}]*)\\}`));
  if (!rule) return "";
  const read = (prop: string): string => {
    const decl = rule[1].match(new RegExp(`${prop}\\s*:\\s*([^;]+);`));
    if (!decl) return "";
    const value = decl[1].trim();
    const ref = value.match(/^var\((--[A-Za-z0-9_-]+)\)$/);
    return ref ? resolve(ref[1]) : value;
  };
  const size = toPx(read("font-size"));
  const line = toPx(read("line-height"));
  const weight = read("font-weight");
  return `${size ?? "?"} / ${line ?? "auto"} · ${WEIGHTS[weight] ?? weight}`;
}

/** Names that come from Tailwind's theme file rather than the token file. */
const THEME_ONLY = /^--(spacing|color-|font-|text-|radius-|shadow-|ease-|duration-|easing-|animate-|container-|breakpoint-|default-|leading-|tracking-)/;
