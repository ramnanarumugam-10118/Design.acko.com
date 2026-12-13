import { Fragment, useMemo, useState, type ComponentType, type ReactNode } from "react";
import { Alert } from "@acko/alert";
import { Button } from "@acko/button";
import { Chip } from "@acko/chip";
import * as Icons from "@acko/icons";
import { TextInput } from "@acko/text-input";
import { TEXT_STYLES, Typography } from "@acko/typography";
import type { TextStyle } from "@acko/typography";
import { FOUNDATIONS } from "../ds/foundations";
import { LAYERS, TOKENS, hasToken, isColor, resolve, source, textStyleSpec, toPx, tokensIn, tokensNamed, type Layer, type Token } from "../ds/tokens";
import { DS_VERSION } from "../lib/site";
import { A, Bullets, Code, DoDont, Ic, LinkCard, P, Section, Small } from "../ui/basics";
import { CodeBlock, copyText } from "../ui/feedback";
import { Page, type Crumb } from "../ui/page";
import { DataTable } from "../ui/table";

const OWNER = "Design system team";
const UPDATED = "11 Dec 2026";

function crumbs(label?: string): Crumb[] {
  return label
    ? [{ label: "Design system", to: "ds" }, { label: "Foundations", to: "foundations" }, { label }]
    : [{ label: "Design system", to: "ds" }, { label: "Foundations" }];
}

/** A token name that may wrap only between its words: --surfaceStatus|Success|Subtle. */
function TokenName({ name }: { name: string }) {
  const words = name.split(/(?=[A-Z])/);
  return (
    <span className="ad-token-name">
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && <wbr />}
          {word}
        </Fragment>
      ))}
    </span>
  );
}

function copyName(name: string) {
  void copyText(`var(${name})`, `${name} copied`);
}

/** "#7c3aed" → "#7C3AED"; "rgba(0, 0, 0, 0.04)" → "black 4%". */
function pretty(value: string): string {
  if (value.startsWith("#")) return value.toUpperCase();
  const rgba = value.match(/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,/\s]+([\d.]+))?\s*\)$/);
  if (!rgba) return value.length > 22 ? value.slice(0, 20) + "…" : value;
  const hex = "#" + [rgba[1], rgba[2], rgba[3]].map((n) => Number(n).toString(16).padStart(2, "0")).join("").toUpperCase();
  const base = hex === "#000000" ? "Black" : hex === "#FFFFFF" ? "White" : hex;
  return rgba[4] !== undefined && Number(rgba[4]) < 1 ? `${base} ${Math.round(Number(rgba[4]) * 100)}%` : base;
}

/** A base colour's step, as people say it: "--solidPurple600" → "600", "--solidGreyWhite" → "White". */
function stepOf(name: string): string {
  return name.replace(/^--solid[A-Z][a-z]+/, "");
}

/** "--solidPurple600" → "Purple 600"; "--solidGreyWhite" → "White". */
function stepName(name: string): string {
  const hue = name.match(/^--solid([A-Z][a-z]+)/)?.[1] ?? "";
  const step = stepOf(name);
  return /^(White|Black)$/.test(step) ? step : `${hue} ${step}`;
}

/** How bright a colour is, 0 to 1, for picking text that can be read on it. */
function luminance(hex: string): number {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return 1;
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: number, b: number): number {
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

/* ── Landing ──────────────────────────────────────────────── */

const ACCENTS = ["Purple", "Orange", "Blue", "Green", "Pink"];

const THUMBS: Record<string, ReactNode> = {
  color: (
    <>
      {ACCENTS.map((c) => (
        <span key={c} className="ad-pv-bar" style={{ background: `var(--surfaceAccent${c})` }} />
      ))}
    </>
  ),
  typography: (
    <Typography as="span" textStyle="display-xl">
      Aa
    </Typography>
  ),
  spacing: (
    <span className="flex items-end gap-8">
      {[8, 16, 24, 40].map((n) => (
        <span key={n} className="ad-pv-box" style={{ width: `var(--spacing${n})`, height: `var(--spacing${n})` }} />
      ))}
    </span>
  ),
  radius: (
    <>
      {["Lg", "3xl", "Full"].map((r) => (
        <span key={r} className="ad-pv-shape" style={{ borderRadius: `var(--radius${r})` }} />
      ))}
    </>
  ),
  elevation: (
    <span className="ad-pv-stage" data-theme="light">
      {["Xs", "M", "Xl"].map((s) => (
        <span key={s} className="ad-pv-card" style={{ boxShadow: `var(--shadow${s})` }} />
      ))}
    </span>
  ),
  motion: (
    <span className="ad-pv-trail">
      <span />
      <span />
      <span />
      <span />
    </span>
  ),
  icons: (
    <span className="ad-pv-icons flex gap-12">
      {[Icons.Car, Icons.Family, Icons.Verify, Icons.PolicyDocument].map((Icon, i) => (
        <Ic key={i} size={24}>
          <Icon />
        </Ic>
      ))}
    </span>
  ),
  tokens: <span className="ad-token-name">--textPrimary</span>,
};

function FoundationsHome() {
  return (
    <Page
      title="Foundations"
      lead="The basic choices behind every ACKO screen: colour, type, spacing and more. Each one is a named token, so nothing is made up."
      crumbs={crumbs()}
      owner={OWNER}
      updated={UPDATED}
    >
      <div className="grid grid-cols-4 gap-16">
        {FOUNDATIONS.map((f) => (
          <LinkCard key={f.id} as="h2" to={`foundations/${f.id}`} title={f.label} desc={f.desc} media={THUMBS[f.id]} />
        ))}
      </div>
      <Alert variant="info" title="Where these values come from">
        Token names and values on these pages are read from Umbrella's own token file (@acko/tokens v{DS_VERSION}), the same one the components use. The notes on where to use each one are written by hand from the design
        system's rules. Designers see the same names in the Umbrella library in Figma.
      </Alert>
    </Page>
  );
}

/* ── Colour ───────────────────────────────────────────────── */

type Use = [name: string, use: string];

const COLOR_GROUPS: { id: string; title: string; lead?: string; items: Use[] }[] = [
  {
    id: "surfaces",
    title: "Pages and surfaces",
    items: [
      ["--surfacePagePrimary", "The page background"],
      ["--surfacePageSecondary", "A band that sets one section apart"],
      ["--surfaceCardDefault", "Cards, panels and menus"],
      ["--surfaceCardSubtle", "Quiet fills: table headers, code, placeholders"],
      ["--surfaceCardHover", "A row or card under the pointer"],
      ["--surfaceCardActive", "A row or card being pressed"],
      ["--surfaceInputDefault", "The inside of a text field"],
      ["--surfacePageInverse", "Dark panels and tooltips"],
      ["--surfaceOverlayDefault", "The dim layer behind a dialog or drawer"],
    ],
  },
  {
    id: "text",
    title: "Text and icons",
    items: [
      ["--textPrimary", "Headings and body text"],
      ["--textSecondary", "Supporting text and labels"],
      ["--textTertiary", "Placeholders and hints. Too light for body text"],
      ["--textDisabled", "Text that can't be used right now"],
      ["--textInverse", "Text on dark panels"],
      ["--textLinkDefault", "Links"],
      ["--textBrandDefault", "Brand-coloured text and selected items"],
      ["--textBrandOnBrand", "Text on a brand-coloured fill"],
      ["--iconBrand", "Brand-coloured icons"],
    ],
  },
  {
    id: "brand",
    title: "Brand and actions",
    items: [
      ["--surfaceActionDefault", "Primary buttons"],
      ["--surfaceActionHover", "A primary button under the pointer"],
      ["--surfaceActionActive", "A primary button being pressed"],
      ["--textActionLabel", "The label on a primary button"],
      ["--surfaceBrandStrong", "Solid brand fills"],
      ["--surfaceBrandLight", "Soft brand fills"],
      ["--surfaceBrandSubtle", "Selected rows and gentle highlights"],
      ["--surfaceControlSelected", "A ticked checkbox, a chosen radio, a switch that is on"],
      ["--borderBrandDefault", "Brand-coloured outlines"],
      ["--borderFocus", "The focus ring. Never remove it"],
    ],
  },
  {
    id: "status",
    title: "Status",
    lead: "Green, orange, red and purple each mean one thing: success, warning, error and information. Don't use them for decoration.",
    items: [
      ["--surfaceStatusSuccess", "Success: solid"],
      ["--surfaceStatusSuccessSubtle", "Success: behind a message"],
      ["--textStatusSuccess", "Success: text"],
      ["--surfaceStatusWarning", "Warning: solid"],
      ["--surfaceStatusWarningSubtle", "Warning: behind a message"],
      ["--textStatusWarning", "Warning: text"],
      ["--surfaceStatusError", "Error: solid"],
      ["--surfaceStatusErrorSubtle", "Error: behind a message"],
      ["--textStatusError", "Error: text"],
      ["--surfaceStatusInfo", "Information: solid"],
      ["--surfaceStatusInfoSubtle", "Information: behind a message"],
      ["--textStatusInfo", "Information: text"],
    ],
  },
  {
    id: "danger",
    title: "Removing things",
    items: [
      ["--surfaceDangerDefault", "A button that removes something"],
      ["--surfaceDangerStrong", "A button for something that can't be undone"],
      ["--textDangerLabel", "The label on a remove button"],
      ["--borderStatusError", "The outline of a field with an error"],
    ],
  },
  {
    id: "borders",
    title: "Borders and fields",
    items: [
      ["--borderDefaultSoft", "Card edges and dividers"],
      ["--borderDefaultMedium", "Stronger dividers"],
      ["--borderDefaultStrong", "Outlines that must be seen"],
      ["--borderControlDefault", "Checkbox, radio and field outlines"],
      ["--borderDefaultSelected", "A selected card or option"],
      ["--borderDefaultDisabled", "Switched-off outlines"],
    ],
  },
  {
    id: "accents",
    title: "Accents",
    lead: "For badges, tags and illustrations. Each colour has a solid and a soft version.",
    items: ["Purple", "Green", "Blue", "Orange", "Red", "Pink", "Grey"].flatMap((c): Use[] => [
      [`--surfaceAccent${c}`, `${c}: solid`],
      [`--surfaceAccent${c}Subtle`, `${c}: soft`],
      [`--textAccent${c}`, `${c}: text`],
    ]),
  },
];

/** A token card: the colour first (light on the left, dark on the right, each tagged with the
    base colour it uses), then what it is for, then its name. */
function Swatch({ name, use }: { name: string; use: string }) {
  if (!hasToken(name)) return null;
  const sides = (["light", "dark"] as const).map((theme) => {
    const raw = resolve(name, theme);
    const value = pretty(raw);
    const from = source(name, theme);
    // Only the solid colours are drawn in the base palette, so only those are named by step.
    const step = from && from.name.startsWith("--solid") ? stepName(from.name) : null;
    return { theme, raw, value, step };
  });
  return (
    <button type="button" className="ad-swatch" onClick={() => copyName(name)} aria-label={`${name}. ${use}. ${sides.map((s) => `${s.theme}: ${s.step ?? s.value}`).join(", ")}. Copy the name.`}>
      <span className="ad-swatch-pair">
        {sides.map(({ theme, raw, value, step }) => (
          <span key={theme} className="ad-swatch-half" data-theme={theme} title={step ? `${step}, ${value}` : value}>
            {/* The value for this theme, read from the token file. A plain var() would show the light
                colour in both halves for tokens that are only set once, at the top of the page. */}
            <span className="ad-swatch-fill" style={{ background: raw || `var(${name})` }} />
            <span className="ad-swatch-tag">{step ?? value}</span>
          </span>
        ))}
      </span>
      <span className="ad-swatch-text">
        <Typography as="span" textStyle="label-md-medium">
          {use}
        </Typography>
        <TokenName name={name} />
      </span>
    </button>
  );
}

/** The most steps one strip holds in a single row. A longer colour (grey) runs over two rows. */
const RAMP_MAX = 13;

function Palette() {
  const hues = useMemo(() => {
    const groups = new Map<string, Token[]>();
    // The main palette (purple, grey, green…) first, then the supporting hues.
    for (const family of [/^Main Palette/, /^Solid Colors/]) {
      for (const token of tokensIn("primitive", family)) {
        const hue = token.group.replace(/^[A-Za-z ]+:\s*/, "");
        groups.set(hue, [...(groups.get(hue) ?? []), token]);
      }
    }
    return Array.from(groups.entries());
  }, []);

  return (
    <div className="flex flex-col gap-24">
      {hues.map(([hue, tokens]) => {
        // The number and hex on each step are set in the lightest or the darkest step of the same
        // colour, whichever stands out more against it.
        const first = tokens[0];
        const last = tokens[tokens.length - 1];
        const [light, dark] = luminance(first.value) >= luminance(last.value) ? [first, last] : [last, first];
        const cols = tokens.length > RAMP_MAX ? Math.ceil(tokens.length / 2) : tokens.length;
        return (
          <div key={hue} className="ad-hue">
            <div className="flex items-baseline gap-8">
              <Typography as="h3" textStyle="label-md-medium">
                {hue}
              </Typography>
              <Typography as="span" textStyle="helper-sm-regular" color="secondary">
                {tokens.length} colours
              </Typography>
            </div>
            <div className="ad-hue-ramp" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
              {tokens.map((token) => {
                const own = luminance(token.value);
                const ink = contrast(own, luminance(light.value)) >= contrast(own, luminance(dark.value)) ? light : dark;
                return (
                  <button
                    key={token.name}
                    type="button"
                    className="ad-ramp"
                    style={{ background: `var(${token.name})`, color: `var(${ink.name})` }}
                    title={token.name}
                    aria-label={`${stepName(token.name)}, ${pretty(token.value)}. Copy the name.`}
                    onClick={() => copyName(token.name)}
                  >
                    <span className="acko-text-label-sm-semibold">{stepOf(token.name)}</span>
                    <span className="acko-text-label-xs-regular">{pretty(token.value)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Colour() {
  return (
    <Page
      title="Colour"
      lead="Pick a colour by its job, not by how it looks. The base palette comes first, then the tokens made from it. Each token card shows the colour it uses in light mode on the left and in dark mode on the right. Click one to copy its name."
      crumbs={crumbs("Colour")}
      owner={OWNER}
      updated={UPDATED}
      toc={[{ id: "palette", label: "Base palette" }, ...COLOR_GROUPS.map((g) => ({ id: g.id, label: g.title }))]}
    >
      <Section id="palette" title="Base palette" lead="The raw colours every token below is made from, each with its step and hex. Don't use these directly: a raw colour doesn't change in dark mode, a token named by its job does.">
        <Palette />
      </Section>
      {COLOR_GROUPS.map((group) => (
        <Section key={group.id} id={group.id} title={group.title} lead={group.lead}>
          <div className="grid grid-cols-3 gap-12">
            {group.items.map(([name, use]) => (
              <Swatch key={name} name={name} use={use} />
            ))}
          </div>
        </Section>
      ))}
    </Page>
  );
}

/* ── Typography ───────────────────────────────────────────── */

const FAMILIES: { id: string; label: string; use: string; sample: string }[] = [
  { id: "display", label: "Display", use: "Big statements on landing pages. One per screen.", sample: "Made simple" },
  { id: "heading", label: "Heading", use: "Page and section titles.", sample: "Your car policy" },
  { id: "body", label: "Body", use: "Reading text.", sample: "Your claim is approved. Money reaches your account in 2 days." },
  { id: "label", label: "Label", use: "Short text inside buttons, fields, menus and tables.", sample: "Renew now" },
  { id: "helper", label: "Helper", use: "Hints and errors under a field.", sample: "We'll text you before it renews." },
  { id: "article", label: "Article", use: "Long reading: guides and policy wording.", sample: "A claim is a request to ACKO to pay for a loss your policy covers." },
];

function stylesOf(family: string): TextStyle[] {
  return TEXT_STYLES.filter((s) => s.startsWith(family + "-"));
}

function TryType() {
  const [text, setText] = useState("Insurance made simple");
  const [family, setFamily] = useState("heading");
  const [style, setStyle] = useState<TextStyle>("heading-xl");
  const shown = text || "Insurance made simple";
  const code = `import { Typography } from "@acko/typography";\n\n<Typography textStyle="${style}">${shown}</Typography>`;

  return (
    <div className="ad-frame">
      <div className="ad-play">
        <div className="ad-canvas">
          <span className={`acko-text-${style} text-center`}>{shown}</span>
        </div>
        <div className="ad-controls">
          <div className="ad-controls-col">
            <div className="flex flex-col gap-8" role="group" aria-label="Kind of text">
              <Typography textStyle="label-sm-medium" color="secondary">
                Kind of text
              </Typography>
              <div className="flex flex-wrap gap-6">
                {FAMILIES.map((f) => (
                  <Chip
                    key={f.id}
                    size="sm"
                    label={f.label}
                    selected={family === f.id}
                    onSelect={() => {
                      setFamily(f.id);
                      setStyle(stylesOf(f.id)[0]);
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-8" role="group" aria-label="Text style">
              <Typography textStyle="label-sm-medium" color="secondary">
                Style · {textStyleSpec(style)}
              </Typography>
              <div className="flex flex-wrap gap-6">
                {stylesOf(family).map((s) => (
                  <Chip key={s} size="sm" label={s.replace(family + "-", "")} selected={style === s} onSelect={() => setStyle(s)} />
                ))}
              </div>
            </div>
          </div>
          <div className="ad-controls-col">
            <TextInput size="sm" label="Your text" value={text} onChange={(e) => setText(e.target.value)} />
          </div>
        </div>
      </div>
      <CodeBlock code={code} solo={false} copyLabel="Copy code" />
    </div>
  );
}

/** What each size is for, from ACKO's typography guideline. Sizes it says nothing about are left out. */
const STYLE_USE: Record<string, string> = {
  "display-2xl": "Largest hero heading",
  "display-xl": "Main hero heading",
  "display-lg": "Second hero heading",
  "display-md": "Smaller hero heading",
  "heading-2xl": "Page section title",
  "heading-xl": "Sub-section title",
  "heading-lg": "Card title",
  "heading-md": "Small card title or step title",
  "heading-sm": "List group heading",
  "body-lg": "Lead paragraph or subtitle",
  "body-md": "Default body text. Medium for emphasis and alert titles",
  "body-sm": "Small supporting text",
  "label-3xl": "Large amounts, like ₹2,094",
  "label-lg": "Large label",
  "label-md": "Default label",
  "label-sm": "Small label",
  "label-xs": "Badges, counters and tiny labels only",
  "helper-sm": "Fine print, timestamps, hints under a field",
  "helper-xs": "Badges, counters and tiny labels only",
  "article-md": "Policy wording, terms, help articles",
};

/** [do, don't], from ACKO's typography guideline. */
const TYPE_RULES: [string, string][] = [
  ["Pick the ready-made text style closest to what you need.", "Set a size, weight or line height by hand."],
  ["Use Medium to stress words in body text. Keep Semibold for strong emphasis.", "Use bold. No text style has it."],
  ["Keep reading text at 14px or more, and labels and supporting text at 12px or more.", "Use the 10px styles for anything but badges, counters and tiny labels."],
  ["Show what matters most with size and weight.", "Rely on colour alone to show what matters."],
  ["Write in sentence case: “Get a free quote”.", "Use capitals for emphasis: “Get a FREE quote”."],
  ["Keep text the same weight when the pointer is over it.", "Change the weight on hover. The text jumps."],
];

/** The styles of one kind, largest first, with the weights of one size together: body-md → regular, medium, semibold. */
function sizesOf(family: string): { base: string; styles: TextStyle[] }[] {
  const sizes = new Map<string, TextStyle[]>();
  for (const style of stylesOf(family)) {
    const base = style.replace(/-(regular|medium|semibold)$/, "");
    sizes.set(base, [...(sizes.get(base) ?? []), style]);
  }
  return Array.from(sizes, ([base, styles]) => ({ base, styles })).reverse();
}

function Typo() {
  const sizes = tokensNamed(/^--typefaceSize/);
  const lines = tokensNamed(/^--typefaceLineHeight/);
  const weights = [...tokensNamed(/^--typefaceWeight/)].sort((a, b) => Number(a.value) - Number(b.value));
  return (
    <Page
      title="Typography"
      lead="One typeface everywhere: Euclid Circular B. Pick a ready-made text style. Never set a size or a weight by hand."
      crumbs={crumbs("Typography")}
      owner={OWNER}
      updated={UPDATED}
      toc={[
        { id: "typeface", label: "Typeface" },
        { id: "styles", label: "Text styles" },
        ...FAMILIES.map((f) => ({ id: `type-${f.id}`, label: f.label, level: 3 as const })),
        { id: "try", label: "Try it" },
        { id: "rules", label: "Rules" },
        { id: "scale", label: "Size scale" },
      ]}
    >
      <Section id="typeface" title="Typeface" lead="Euclid Circular B, in three weights. There is no bold: Semibold is the heaviest. Click a weight to copy its token.">
        <div className="ad-weights">
          {weights.map((w) => {
            const label = w.name.replace("--typefaceWeight", "");
            const style = `label-lg-${label.toLowerCase()}` as TextStyle;
            return (
              <button key={w.name} type="button" className="ad-weight" onClick={() => copyName(w.name)} aria-label={`${label}, ${w.value}. Copy the token.`}>
                <span className="ad-weight-aa acko-text-display-xl" style={{ fontWeight: `var(${w.name})` }} aria-hidden="true">
                  Aa
                </span>
                <Typography as="span" textStyle={(TEXT_STYLES as readonly string[]).includes(style) ? style : "label-lg-regular"}>
                  {label} · {w.value}
                </Typography>
                <TokenName name={w.name} />
              </button>
            );
          })}
        </div>
        <Small>
          The font itself is the token <Code>--brandTypefaceFont</Code>. Brand rules for fonts in marketing live in <A to="brand-guidelines">Brand guidelines</A>.
        </Small>
      </Section>

      <Section id="styles" title="Text styles" lead={`${TEXT_STYLES.length} styles in six kinds, largest first. Size is the font size over the line height, in pixels. Click a sample to copy its style name.`}>
        <div className="flex flex-col gap-32">
          {FAMILIES.map((family) => {
            const wraps = family.id === "body" || family.id === "article";
            return (
              <Section key={family.id} id={`type-${family.id}`} title={family.label} lead={family.use} level={3}>
                <DataTable
                  className="ad-type-table"
                  head={["Preview", "Style", "Size", "Use it for"]}
                  rows={sizesOf(family.id).map(({ base, styles }) => [
                    <span className="flex flex-wrap items-end gap-x-24 gap-y-12">
                      {styles.map((style) => {
                        const spec = textStyleSpec(style);
                        return (
                          <button key={style} type="button" className="ad-sample ad-focus" onClick={() => void copyText(style, `${style} copied`)} aria-label={`${style}, ${spec}. Copy the name.`}>
                            <Typography as="span" textStyle={style} className={wraps ? undefined : "ad-type-sample"}>
                              {family.sample}
                            </Typography>
                            <span className="ad-sample-cap acko-text-helper-sm-regular">{spec.split(" · ")[1] ?? ""}</span>
                          </button>
                        );
                      })}
                    </span>,
                    <span className="ad-token-name whitespace-nowrap">{base}</span>,
                    <span className="whitespace-nowrap">{textStyleSpec(styles[0]).split(" · ")[0]}</span>,
                    STYLE_USE[base] ?? "",
                  ])}
                />
              </Section>
            );
          })}
        </div>
      </Section>

      <Section id="try" title="Try it" lead="Type your own words, pick a style, copy the code.">
        <TryType />
      </Section>

      <Section id="rules" title="Rules">
        <DoDont pairs={TYPE_RULES} />
      </Section>

      <Section id="scale" title="Size scale" lead="The sizes and line heights the text styles are built from. You should not need these: use a text style.">
        <div className="grid grid-cols-2 items-start gap-16">
          <DataTable head={["Font size", "Pixels"]} rows={sizes.map((t) => [<Code>{t.name}</Code>, `${toPx(t.value) ?? t.value}`])} />
          <DataTable head={["Line height", "Pixels"]} rows={lines.map((t) => [<Code>{t.name}</Code>, `${toPx(t.value) ?? t.value}`])} />
        </div>
      </Section>
    </Page>
  );
}

/* ── Spacing ──────────────────────────────────────────────── */

/** Which gap goes between what, from ACKO's spacing guideline. Two tokens mean a range. */
const GAPS: { between: string; tokens: string[] }[] = [
  { between: "An icon and the text beside it", tokens: ["--spacing8"] },
  { between: "Buttons in a group", tokens: ["--spacing12"] },
  { between: "Things inside a card or a form group", tokens: ["--spacing16", "--spacing24"] },
  { between: "A section heading and its content", tokens: ["--spacing32"] },
  { between: "Sections of a page", tokens: ["--spacing48", "--spacing64"] },
];

function Spacing() {
  const steps = tokensNamed(/^--spacing\d+$/);
  const borders = tokensNamed(/^--border(None|Hairline|Control|Heavy)$/);
  const px = (name: string) => name.replace("--spacing", "");
  return (
    <Page
      title="Spacing"
      lead="Spacing comes from one scale. If a size is not on this page, it does not exist in ACKO."
      crumbs={crumbs("Spacing")}
      owner={OWNER}
      updated={UPDATED}
      toc={[
        { id: "scale", label: "Spacing scale" },
        { id: "gaps", label: "Which gap goes where" },
        { id: "borders", label: "Border widths" },
        { id: "layout", label: "Page layout" },
        { id: "breakpoints", label: "Screen widths" },
      ]}
    >
      <Section
        id="scale"
        title="Spacing scale"
        lead={
          <>
            {steps.length} sizes in pixels, for gaps, padding and small sizes. The token is <Code>--spacing</Code> plus the number: <Code>--spacing16</Code> is 16px. Click a size to copy its token.
          </>
        }
      >
        <div className="ad-stairs">
          {steps.map((t) => (
            <button key={t.name} type="button" className="ad-stair" onClick={() => copyName(t.name)} aria-label={`${px(t.name)} pixels, ${t.name}. Copy the token.`}>
              <span className="ad-stair-well">
                <span className="ad-stair-bar" style={{ height: `var(${t.name})` }} />
              </span>
              <span className="acko-text-label-sm-medium">{px(t.name)}</span>
            </button>
          ))}
        </div>
        <Small>
          In an ACKO project the number in a layout class is the pixel value: <Code>gap-16</Code> is a 16px gap, <Code>p-24</Code> is 24px of padding.
        </Small>
      </Section>

      <Section id="gaps" title="Which gap goes where" lead="Things that belong together sit closer. Things that don't sit further apart. Where there is a range, the drawing shows the smaller size.">
        <DataTable
          head={["Gap", "Between", "Size", "Token"]}
          rows={GAPS.map(({ between, tokens }) => [
            <span className="ad-gap" style={{ gap: `var(${tokens[0]})` }} aria-hidden="true">
              <span />
              <span />
            </span>,
            between,
            <span className="whitespace-nowrap">{tokens.map(px).join(" to ")}px</span>,
            <span className="whitespace-nowrap">
              {tokens.map((name, i) => (
                <Fragment key={name}>
                  {i > 0 && " to "}
                  <Code>{name}</Code>
                </Fragment>
              ))}
            </span>,
          ])}
        />
      </Section>

      <Section id="borders" title="Border widths">
        <DataTable
          head={["Line", "Width", "Token", "Use it for"]}
          rows={borders.map((t) => [<span className="ad-line" style={{ borderTopWidth: `var(${t.name})` }} aria-hidden="true" />, `${toPx(t.value) ?? 0}px`, <Code>{t.name}</Code>, BORDER_USE[t.name] ?? ""])}
        />
      </Section>

      <Section id="layout" title="Page layout" lead="How wide the content is, and how much room it keeps at the sides.">
        <DataTable
          head={["What", "Phone", "Tablet", "Desktop"]}
          rows={[
            ["Space at each side of the page", "16px", "32px", "40px"],
            ["Widest the content gets", "Full width", "Full width", "1280px, centred"],
            ["Cards in a row", "1", "2 to 3", "2 to 3"],
            [
              "Gap between cards in a row or grid",
              <>
                16px <Code>--spacing16</Code>
              </>,
              <>
                16px <Code>--spacing16</Code>
              </>,
              <>
                24px <Code>--spacing24</Code>
              </>,
            ],
            [
              "Smallest gap allowed between two cards",
              <>
                12px <Code>--spacing12</Code>
              </>,
              <>
                12px <Code>--spacing12</Code>
              </>,
              <>
                12px <Code>--spacing12</Code>
              </>,
            ],
          ]}
        />
        <Bullets items={["A background band may run edge to edge. Its content still keeps the side space.", "Cards in a row are the same height, with the action pinned to the bottom.", "Never put a card inside a card."]} />
      </Section>

      <Section id="breakpoints" title="Screen widths" lead="Design the phone first, then add to it as the screen gets wider.">
        <DataTable
          head={["Name", "From", "Typical device"]}
          rows={[
            ["Phone", "0", "Phones"],
            ["Tablet", "600px", "Tablets"],
            ["Desktop", "1024px", "Laptops and monitors"],
          ]}
        />
      </Section>
    </Page>
  );
}

const BORDER_USE: Record<string, string> = {
  "--borderNone": "No border",
  "--borderHairline": "Card edges and dividers",
  "--borderControl": "Checkbox, radio and selected outlines",
  "--borderHeavy": "A strong marker, like the top edge of a do or don't card",
};

/* ── Radius ───────────────────────────────────────────────── */

const RADIUS_USE: Record<string, string> = {
  "--radiusZero": "Square corners",
  "--radiusSm": "Small checkboxes, loading-placeholder text, small shapes tucked inside others",
  "--radiusMd": "Checkboxes, options in a dropdown",
  "--radiusLg": "Alerts, the calendar panel",
  "--radiusXl": "No set use yet",
  "--radius2xl": "Text areas, one-time-code boxes",
  "--radius3xl": "Dropdown menus, tables, the card's own note and inset picture",
  "--radius4xl": "Dialogs and drawers",
  "--radius5xl": "Cards",
  "--radius6xl": "Extra-large surfaces",
  "--radius7xl": "Extra-large surfaces",
  "--radius8xl": "Extra-large surfaces",
  "--radius9xl": "Extra-large surfaces",
  "--radiusFull": "Buttons, fields, dropdowns, badges, chips",
};

function Radius() {
  const radii = tokensNamed(/^--radius/);
  const sizeOf = (t: Token) => (t.name === "--radiusFull" ? "Fully round" : `${toPx(t.value) ?? 0}px`);
  return (
    <Page
      title="Radius"
      lead="How round corners are. Always choose from this set."
      crumbs={crumbs("Radius")}
      owner={OWNER}
      updated={UPDATED}
      toc={[
        { id: "scale", label: "Radius scale" },
        { id: "where", label: "Which radius goes where" },
        { id: "nested", label: "A shape inside a shape" },
      ]}
    >
      <Section id="scale" title="Radius scale" lead="Each drawing is one corner of a shape, so the big sizes can be told apart. Click a corner to copy its token.">
        <div className="ad-corners">
          {radii.map((t) => (
            <button key={t.name} type="button" className="ad-corner" onClick={() => copyName(t.name)} aria-label={`${t.name}, ${sizeOf(t)}. Copy the token.`}>
              <span className="ad-corner-tile" style={{ borderTopLeftRadius: `var(${t.name})` }} />
              <span className="acko-text-label-md-semibold">{t.name === "--radiusFull" ? "Full" : sizeOf(t)}</span>
              <span className="ad-token-name ad-corner-name">{t.name}</span>
            </button>
          ))}
        </div>
      </Section>

      <Section id="where" title="Which radius goes where" lead="Taken from the components themselves.">
        <DataTable head={["Size", "Token", "Use it for"]} rows={radii.map((t) => [<span className="whitespace-nowrap">{sizeOf(t)}</span>, <Code>{t.name}</Code>, RADIUS_USE[t.name] ?? ""])} />
      </Section>

      <Section id="nested" title="A shape inside a shape">
        <P>When you put a shape inside a rounded one, its radius is the outer radius minus the padding between them. A card is 24px round. With 16px of padding, a picture you place inside it is 24 − 16 = 8px round.</P>
        <div className="ad-panel flex flex-wrap items-center gap-32">
          <div className="ad-nest" aria-hidden="true">
            <span className="ad-nest-inner" />
          </div>
          <div className="flex min-w-0 grow flex-col gap-12">
            <DataTable
              head={["Padding inside the card", "Inner radius", "Token"]}
              rows={(
                [
                  ["12px", "24 − 12 = 12px", "--radius2xl"],
                  ["16px, what a card body uses", "24 − 16 = 8px", "--radiusLg"],
                  ["24px", "24 − 24 = 0px", "--radiusZero"],
                ] as const
              ).map(([pad, inner, token]) => [pad, inner, <Code>{token}</Code>])}
            />
          </div>
        </div>
        <Bullets items={["Buttons, badges and avatars keep their own round shape wherever they sit.", "The card's own note and inset picture ship at 16px. Leave them as they are."]} />
      </Section>
    </Page>
  );
}

/* ── Elevation ────────────────────────────────────────────── */

function ShadowGrid({ tokens, inner }: { tokens: Token[]; inner?: boolean }) {
  return (
    <div className="ad-shadow-grid" data-theme="light">
      {tokens.map((t) => (
        <button key={t.name} type="button" className="ad-shadow-cell ad-focus" onClick={() => copyName(t.name)} aria-label={`${t.name}. Copy the name.`}>
          <span className="ad-shadow-tile" data-inner={inner} style={{ boxShadow: `var(${t.name})` }} />
          <TokenName name={t.name} />
        </button>
      ))}
    </div>
  );
}

function Elevation() {
  const shadows = tokensNamed(/^--shadow(Xs|S|M|L|Xl)$/);
  const levels = tokensNamed(/^--elevationE[1-5]$/);
  const inner = tokensNamed(/^--shadowInner/);
  const layers = tokensNamed(/^--z[A-Z]/);
  return (
    <Page
      title="Elevation"
      lead="Shadows show what sits above what. Focus rings show where the keyboard is."
      crumbs={crumbs("Elevation")}
      owner={OWNER}
      updated={UPDATED}
      toc={[
        { id: "shadows", label: "Drop shadows" },
        { id: "levels", label: "Elevation levels" },
        { id: "inner", label: "Inner shadows" },
        { id: "focus", label: "Focus rings" },
        { id: "where", label: "Which level goes where" },
        { id: "layers", label: "Stacking order" },
      ]}
    >
      <Section id="shadows" title="Drop shadows" lead="Soft, wide shadows for cards. Click one to copy its token.">
        <ShadowGrid tokens={shadows} />
        <Small>Shadows are always drawn here on a light surface, where they can be seen. They are the same in dark, so on a dark surface rely on a lighter surface and a soft border, not a heavier shadow.</Small>
      </Section>
      <Section id="levels" title="Elevation levels" lead="Tighter shadows for things that float: menus, dialogs, drawers.">
        <ShadowGrid tokens={levels} />
      </Section>
      <Section id="inner" title="Inner shadows" lead={`Shadows that fall inside a shape.${new Set(inner.map((t) => t.value)).size === 1 ? " All of them carry the same value today." : ""}`}>
        <ShadowGrid tokens={inner} inner />
      </Section>
      <Section id="focus" title="Focus rings" lead="Never remove these. People who use a keyboard depend on them.">
        <div className="ad-panel flex items-center gap-24">
          <span className="ad-focus-demo" />
          <div className="flex flex-col gap-4">
            <span className="ad-token-name">--borderFocus</span>
            <Typography textStyle="body-md-regular" color="secondary">
              A 2px ring around whatever the keyboard is on. Press Tab on this page to see it.
            </Typography>
          </div>
        </div>
        <CodeBlock code={`box-shadow: 0 0 0 2px var(--borderFocus);`} label="Focus ring" />
      </Section>
      <Section id="where" title="Which level goes where" lead="Taken from the components themselves.">
        <DataTable
          head={["Level", "Token", "Use it for"]}
          rows={(
            [
              ["On the page", "none", "Sections and outlined cards"],
              ["Resting", "--shadowXs", "Main cards"],
              ["Just above", "--elevationPopover", "Small pop-ups, like a hint"],
              ["Floating", "--elevationModal", "Dropdown menus and drawers"],
              ["Above everything", "--shadowL", "Dialogs"],
            ] as const
          ).map(([level, token, use]) => {
            const same = sameAs(token);
            return [
              level,
              token === "none" ? (
                "none"
              ) : (
                <>
                  <Code>{token}</Code>
                  {same && (
                    <>
                      {" "}
                      the same shadow as <Code>{same}</Code>
                    </>
                  )}
                </>
              ),
              use,
            ];
          })}
        />
      </Section>
      <Section id="layers" title="Stacking order" lead="Only these five layers exist. Never type a layer number of your own.">
        <DataTable head={["Token", "Value", "Use it for"]} rows={layers.map((t) => [<Code>{t.name}</Code>, t.value, LAYER_USE[t.name] ?? ""])} />
      </Section>
    </Page>
  );
}

/** The token a token points at, when its value is just another token: "--elevationPopover" → "--elevationE2". */
function sameAs(name: string): string | undefined {
  const token = TOKENS.find((t) => t.name === name);
  return token?.value.match(/^var\((--[A-Za-z0-9]+)\)$/)?.[1];
}

const LAYER_USE: Record<string, string> = {
  "--zDropdown": "Menus and dropdowns",
  "--zSticky": "A header or bar that stays put while the page scrolls",
  "--zModal": "Dialogs and drawers",
  "--zToast": "Toasts",
  "--zTooltip": "Tooltips",
};

/* ── Motion ───────────────────────────────────────────────── */

const DURATION_USE: Record<string, string> = {
  "--durationInstant": "No movement at all",
  "--durationFast": "A button being pressed",
  "--durationBase": "Colour changes, small things appearing",
  "--durationSlow": "Menus, accordions, tabs",
  "--durationSlower": "Pages, drawers and dialogs opening",
};

const EASING_USE: Record<string, string> = {
  "--easingStandard": "Most changes on screen",
  "--easingDecelerate": "Things arriving: fast, then gently to a stop",
  "--easingAccelerate": "Things leaving: slow, then quickly away",
  "--easingLinear": "Loaders and progress only",
  "--easingSpring": "A small playful settle. Use rarely",
  "--easeOutCubic": "A softer arrival",
};

/** What moves, how long it takes to arrive and to leave (milliseconds, from the motion guideline), and a note. */
const COMMON_MOVES: [string, [number, number], [number, number] | null, string?][] = [
  ["A page, drawer or dialog", [500, 600], [350, 450]],
  ["A dropdown or menu", [240, 320], [180, 240]],
  ["A tooltip", [180, 240], [140, 200]],
  ["A toast", [240, 300], [180, 240]],
  ["An accordion or tab change", [220, 320], [220, 320]],
  ["A button being pressed", [80, 100], [80, 100]],
  ["Parts of a page appearing", [260, 340], null, "One after another, 50–60 ms apart, each rising 12–24px as it fades in"],
];

/** A range from the guideline, and the duration token inside it, read from the token file. */
function Range({ range: [from, to], durations }: { range: [number, number]; durations: Token[] }) {
  const inside = durations.filter((t) => {
    const ms = parseFloat(t.value);
    return ms >= from && ms <= to;
  });
  return (
    <span className="flex flex-col items-start gap-4 whitespace-nowrap">
      <span>
        {from}–{to} ms
      </span>
      {inside.length ? (
        inside.map((t) => <Code key={t.name}>{t.name}</Code>)
      ) : (
        <Typography as="span" textStyle="helper-sm-regular" color="secondary">
          No token in this range yet
        </Typography>
      )}
    </span>
  );
}

function MotionRow({ token, use, duration, easing, play }: { token: Token; use: string; duration: string; easing: string; play: boolean }) {
  const [self, setSelf] = useState(false);
  const active = play !== self;
  return (
    <button type="button" className="ad-row ad-motion-row ad-cols-motion" data-play={active} onClick={() => setSelf((s) => !s)} aria-label={`${token.name}, ${token.value}. ${use}. Play.`}>
      <span className="ad-track">
        <span className="ad-runner-rail" style={{ transitionDuration: `var(${duration})`, transitionTimingFunction: `var(${easing})` }}>
          <span className="ad-runner" />
        </span>
      </span>
      <span className="flex min-w-0 flex-col gap-2">
        <TokenName name={token.name} />
        <Typography as="span" textStyle="helper-sm-regular" color="secondary">
          {token.value}
        </Typography>
      </span>
      <Typography as="span" textStyle="body-md-regular" color="secondary">
        {use}
      </Typography>
    </button>
  );
}

function Motion() {
  const [speed, setSpeed] = useState(false);
  const [ease, setEase] = useState(false);
  const durations = tokensNamed(/^--duration/);
  const easings = tokensNamed(/^--eas(ing|e)[A-Z]/);
  return (
    <Page
      title="Motion"
      lead="Short, calm movement that shows where something came from or went. Press play to see each one."
      crumbs={crumbs("Motion")}
      owner={OWNER}
      updated={UPDATED}
      toc={[
        { id: "speed", label: "Speed" },
        { id: "easing", label: "Easing" },
        { id: "common", label: "Common movements" },
        { id: "rules", label: "Rules" },
      ]}
    >
      <Section
        id="speed"
        title="Speed"
        lead="Each dot moves at its own speed. Click a row to play just that one."
        aside={
          <Button variant="secondary" size="xs" onClick={() => setSpeed((s) => !s)}>
            Play all
          </Button>
        }
      >
        <div className="ad-frame">
          {durations.map((t) => (
            <MotionRow key={t.name} token={t} use={DURATION_USE[t.name] ?? ""} duration={t.name} easing="--easingStandard" play={speed} />
          ))}
        </div>
      </Section>

      <Section
        id="easing"
        title="Easing"
        lead="Easing is how a movement speeds up and slows down. Each dot takes half a second."
        aside={
          <Button variant="secondary" size="xs" onClick={() => setEase((s) => !s)}>
            Play all
          </Button>
        }
      >
        <div className="ad-frame">
          {easings.map((t) => (
            <MotionRow key={t.name} token={t} use={EASING_USE[t.name] ?? ""} duration="--durationSlower" easing={t.name} play={ease} />
          ))}
        </div>
      </Section>

      <Section id="common" title="Common movements" lead="How long each kind of change takes, from ACKO's motion guideline. Under each range is the duration token that falls inside it.">
        <DataTable
          head={["What moves", "Arriving", "Leaving"]}
          rows={COMMON_MOVES.map(([what, arrive, leave, note]) => [
            <>
              {what}
              {note && (
                <Typography as="span" textStyle="helper-sm-regular" color="secondary" className="block">
                  {note}
                </Typography>
              )}
            </>,
            <Range range={arrive} durations={durations} />,
            leave ? <Range range={leave} durations={durations} /> : "–",
          ])}
        />
        <Bullets
          items={[
            <>
              Things arriving ease out: fast, then gently to a stop (<Code>--easingDecelerate</Code>).
            </>,
            <>
              Things leaving ease in: slow, then quickly away (<Code>--easingAccelerate</Code>).
            </>,
            <>
              Changes in place, like an accordion or a tab, ease in and out (<Code>--easingStandard</Code>).
            </>,
          ]}
        />
      </Section>

      <Section id="rules" title="Rules">
        <Bullets
          items={[
            "Move things by sliding and fading. Don't animate size or position in the layout: it stutters.",
            "Steady, even movement (linear) is only for loaders, progress bars and timers.",
            "If someone has asked their device for less motion, fade only: no travel, 100–200 ms.",
            "Name the thing that changes. Never animate “everything”.",
          ]}
        />
      </Section>
    </Page>
  );
}

/* ── Icons ────────────────────────────────────────────────── */

const ICONS: [string, ComponentType][] = Object.entries(Icons as unknown as Record<string, ComponentType>)
  .filter(([name, icon]) => /^[A-Z]/.test(name) && icon != null)
  .sort((a, b) => a[0].localeCompare(b[0]));

/** "CarAccidentCover" → "car accident cover", so plain words find it. */
function words(name: string): string {
  return name.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase();
}

function IconsPage() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = q ? ICONS.filter(([name]) => name.toLowerCase().includes(q.replace(/\s+/g, "")) || q.split(/\s+/).every((w) => words(name).includes(w))) : ICONS;
  return (
    <Page
      title="Icons"
      lead="ACKO uses its own icon set and nothing else. Search, then click an icon to copy its name."
      crumbs={crumbs("Icons")}
      owner={OWNER}
      updated={UPDATED}
      toc={[
        { id: "all", label: "All icons" },
        { id: "use", label: "Using an icon" },
      ]}
      actions={
        <div className="w-360">
          <TextInput inputType="search" size="sm" aria-label="Search icons" placeholder={`Search ${ICONS.length} icons, e.g. car, claim, arrow`} leftIcon={<Icons.Magnifier />} value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      }
    >
      <Section id="all" title={q ? `${shown.length} of ${ICONS.length} icons` : `${ICONS.length} icons`}>
        {shown.length === 0 ? (
          <Small>
            No icon matches “{query.trim()}”. Try a simpler word, or <A to="request">ask for a new icon</A>.
          </Small>
        ) : (
          <div className="grid grid-cols-6 gap-8" aria-live="polite">
            {shown.map(([name, Icon]) => (
              <button key={name} type="button" className="ad-icon-cell" title={name} onClick={() => void copyText(name, `${name} copied`)} aria-label={`${words(name)}. Copy the name ${name}.`}>
                <Ic size={24}>
                  <Icon />
                </Ic>
                <Typography as="span" textStyle="helper-sm-regular">
                  {name.split(/(?=[A-Z])|(?<=[a-z])(?=[0-9])/).map((part, i) => (
                    <Fragment key={i}>
                      {i > 0 && <wbr />}
                      {part}
                    </Fragment>
                  ))}
                </Typography>
              </button>
            ))}
          </div>
        )}
      </Section>

      <Section id="use" title="Using an icon">
        <Bullets
          items={[
            "Icons come only from @acko/icons. No other icon set, no drawing your own.",
            "Three sizes: 16, 24 and 32. The wrapper sets the size, never the icon itself.",
            "Inside a button or a badge, pass the icon as it is. The component sizes it.",
            "Arrows mean go or act. Chevrons mean open or reveal.",
            "An icon on its own needs a name a screen reader can say. An icon next to its label does not.",
          ]}
        />
        <CodeBlock
          code={`import { ArrowRight } from "@acko/icons";\nimport { Button } from "@acko/button";\n\n<Button iconRight={<ArrowRight />}>Continue</Button>\n\n{/* On its own: the wrapper sets the size */}\n<span className="inline-flex size-24 shrink-0 [&_svg]:size-full" aria-hidden="true">\n  <ArrowRight />\n</span>`}
          label="Icon code"
        />
      </Section>
    </Page>
  );
}

/* ── All tokens ───────────────────────────────────────────── */

const PAGE_SIZE = 120;

function TokenRow({ token }: { token: Token }) {
  const light = resolve(token.name, "light");
  const dark = resolve(token.name, "dark");
  const colour = isColor(light);
  const layer = LAYERS.find((l) => l.id === token.layer)?.label ?? "";
  const points = token.value.startsWith("var(");
  return (
    <button type="button" className="ad-row ad-cols-token" onClick={() => copyName(token.name)} aria-label={`${token.name}. Copy the name.`}>
      {colour ? <span className="ad-dot" style={{ background: `var(${token.name})` }} /> : <span />}
      <TokenName name={token.name} />
      <Typography as="span" textStyle="body-md-regular" color="secondary" className="min-w-0 break-words">
        {points ? `${token.value.slice(4, -1)} → ` : ""}
        {colour ? pretty(light) : light.length > 48 ? light.slice(0, 46) + "…" : light}
        {colour && dark !== light ? ` · dark ${pretty(dark)}` : ""}
      </Typography>
      <Typography as="span" textStyle="helper-sm-regular" color="secondary" align="right">
        {layer}
        {token.group ? ` · ${token.group}` : ""}
      </Typography>
    </button>
  );
}

function AllTokens() {
  const [query, setQuery] = useState("");
  const [layer, setLayer] = useState<Layer | "all">("semantic");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const q = query.trim().toLowerCase();

  const found = useMemo(() => {
    const parts = q.split(/\s+/).filter(Boolean);
    return TOKENS.filter((t) => {
      if (layer !== "all" && t.layer !== layer) return false;
      if (!parts.length) return true;
      const text = `${t.name} ${t.group} ${t.value}`.toLowerCase();
      return parts.every((p) => text.includes(p));
    });
  }, [q, layer]);

  const help = layer === "all" ? "Every token in Umbrella." : (LAYERS.find((l) => l.id === layer)?.help ?? "");

  return (
    <Page
      title="All tokens"
      lead="Every token in one list. Search by name or by job, such as “error” or “border”. Click a row to copy the name."
      crumbs={crumbs("All tokens")}
      owner={OWNER}
      updated={UPDATED}
      actions={
        <div className="w-360">
          <TextInput
            inputType="search"
            size="sm"
            aria-label="Search tokens"
            placeholder="Search tokens"
            leftIcon={<Icons.Magnifier />}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(PAGE_SIZE);
            }}
          />
        </div>
      }
    >
      <section className="flex flex-col gap-16">
        <div className="flex flex-wrap gap-8" role="group" aria-label="Kind of token">
          {LAYERS.map((l) => (
            <Chip
              key={l.id}
              size="sm"
              label={l.label}
              selected={layer === l.id}
              onSelect={() => {
                setLayer(l.id);
                setLimit(PAGE_SIZE);
              }}
            />
          ))}
          <Chip
            size="sm"
            label="Everything"
            selected={layer === "all"}
            onSelect={() => {
              setLayer("all");
              setLimit(PAGE_SIZE);
            }}
          />
        </div>
        <Typography as="p" textStyle="body-md-regular" color="secondary" aria-live="polite">
          {found.length} of {TOKENS.length} tokens. {help} Values show the light theme first.
        </Typography>
        {found.length === 0 ? (
          <Small>No token matches “{query.trim()}” here. Try “Everything”, or a shorter word.</Small>
        ) : (
          <div className="ad-frame">
            {found.slice(0, limit).map((t) => (
              <TokenRow key={t.name} token={t} />
            ))}
          </div>
        )}
        {found.length > limit && (
          <div>
            <Button variant="secondary" size="sm" onClick={() => setLimit((n) => n + PAGE_SIZE)}>
              Show {Math.min(PAGE_SIZE, found.length - limit)} more
            </Button>
          </div>
        )}
      </section>
    </Page>
  );
}

/* ── Router ───────────────────────────────────────────────── */

export function Foundations({ page }: { page?: string }) {
  switch (page) {
    case "color":
      return <Colour />;
    case "typography":
      return <Typo />;
    case "spacing":
      return <Spacing />;
    case "radius":
      return <Radius />;
    case "elevation":
      return <Elevation />;
    case "motion":
      return <Motion />;
    case "icons":
      return <IconsPage />;
    case "tokens":
      return <AllTokens />;
    default:
      return <FoundationsHome />;
  }
}
