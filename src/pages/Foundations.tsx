import { Fragment, useMemo, useState, type ComponentType, type ReactNode } from "react";
import { Alert } from "@acko/alert";
import { Button } from "@acko/button";
import { Chip } from "@acko/chip";
import * as Icons from "@acko/icons";
import { TextInput } from "@acko/text-input";
import { TEXT_STYLES, Typography } from "@acko/typography";
import type { TextStyle } from "@acko/typography";
import { FOUNDATIONS } from "../ds/foundations";
import { LAYERS, TOKENS, hasToken, isColor, resolve, textStyleSpec, toPx, tokensIn, tokensNamed, type Layer, type Token } from "../ds/tokens";
import { DS_VERSION } from "../lib/site";
import { A, Bullets, Code, Ic, LinkCard, P, Section, Small } from "../ui/basics";
import { CodeBlock, copyText } from "../ui/feedback";
import { Page, type Crumb } from "../ui/page";
import { DataTable } from "../ui/table";

const OWNER = "Ramnan";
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

function Swatch({ name, use }: { name: string; use: string }) {
  if (!hasToken(name)) return null;
  return (
    <button type="button" className="ad-swatch" onClick={() => copyName(name)} aria-label={`${name}. ${use}. Copy the name.`}>
      <span className="ad-swatch-pair">
        {(["light", "dark"] as const).map((theme) => (
          <span key={theme} className="ad-swatch-half" data-theme={theme}>
            <span className="ad-swatch-fill" style={{ background: `var(${name})` }} />
            <span className="ad-swatch-tag">{pretty(resolve(name, theme))}</span>
          </span>
        ))}
      </span>
      <span className="ad-swatch-text">
        <TokenName name={name} />
        <Typography as="span" textStyle="body-md-regular" color="secondary">
          {use}
        </Typography>
      </span>
    </button>
  );
}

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
    <div className="flex flex-col gap-12">
      {hues.map(([hue, tokens]) => (
        <div key={hue} className="ad-cols-ramp grid items-center gap-12">
          <Typography textStyle="label-md-medium">{hue}</Typography>
          <div className="flex gap-4">
            {tokens.map((token) => (
              <button key={token.name} type="button" className="ad-ramp ad-focus" style={{ background: `var(${token.name})` }} title={`${token.name} ${pretty(token.value)}`} aria-label={`${token.name}, ${pretty(token.value)}. Copy the name.`} onClick={() => copyName(token.name)} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Colour() {
  return (
    <Page
      title="Colour"
      lead="Pick a colour by its job, not by how it looks. Each card shows the light value on the left and the dark value on the right. Click one to copy its name."
      crumbs={crumbs("Colour")}
      owner={OWNER}
      updated={UPDATED}
      toc={[...COLOR_GROUPS.map((g) => ({ id: g.id, label: g.title })), { id: "palette", label: "Base palette" }]}
    >
      {COLOR_GROUPS.map((group) => (
        <Section key={group.id} id={group.id} title={group.title} lead={group.lead}>
          <div className="grid grid-cols-3 gap-12">
            {group.items.map(([name, use]) => (
              <Swatch key={name} name={name} use={use} />
            ))}
          </div>
        </Section>
      ))}
      <Section id="palette" title="Base palette" lead="The raw colours the tokens above are made from. Don't use these directly: a raw colour doesn't change in dark mode, a token named by its job does.">
        <Palette />
      </Section>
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
          <TextInput size="sm" label="Your text" value={text} onChange={(e) => setText(e.target.value)} />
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
      </div>
      <CodeBlock code={code} solo={false} copyLabel="Copy code" />
    </div>
  );
}

function Typo() {
  const sizes = tokensNamed(/^--typefaceSize/);
  const lines = tokensNamed(/^--typefaceLineHeight/);
  const weights = tokensNamed(/^--typefaceWeight/);
  return (
    <Page
      title="Typography"
      lead="One typeface everywhere: Euclid Circular B. Pick a ready-made text style. Never set a size or a weight by hand."
      crumbs={crumbs("Typography")}
      owner={OWNER}
      updated={UPDATED}
      toc={[
        { id: "try", label: "Try it" },
        { id: "styles", label: "Text styles" },
        ...FAMILIES.map((f) => ({ id: `type-${f.id}`, label: f.label, level: 3 as const })),
        { id: "weights", label: "Weights" },
        { id: "scale", label: "Size scale" },
        { id: "typeface", label: "Typeface" },
      ]}
    >
      <Section id="try" title="Try it" lead="Type your own words, pick a style, copy the code.">
        <TryType />
      </Section>

      <Section id="styles" title="Text styles" lead={`${TEXT_STYLES.length} styles in six kinds. Each line shows the name, then size / line height · weight. Click a style to copy its name.`}>
        <div className="flex flex-col gap-32">
          {FAMILIES.map((family) => (
            <Section key={family.id} id={`type-${family.id}`} title={family.label} lead={family.use} level={3}>
              <div className="ad-frame">
                {stylesOf(family.id).map((style) => (
                  <button key={style} type="button" className="ad-row ad-cols-type" onClick={() => void copyText(style, `${style} copied`)} aria-label={`${style}, ${textStyleSpec(style)}. Copy the name.`}>
                    <span className="flex min-w-0 flex-col gap-2">
                      <span className="ad-token-name">{style}</span>
                      <Typography as="span" textStyle="helper-sm-regular" color="secondary">
                        {textStyleSpec(style)}
                      </Typography>
                    </span>
                    <Typography as="span" textStyle={style} className="ad-type-sample">
                      {family.sample}
                    </Typography>
                  </button>
                ))}
              </div>
            </Section>
          ))}
        </div>
      </Section>

      <Section id="weights" title="Weights" lead="Three weights. There is no bold: Semibold is the heaviest.">
        <DataTable
          head={["Weight", "Value", "Looks like", "Token"]}
          rows={weights.map((w) => {
            const label = w.name.replace("--typefaceWeight", "");
            const style = `label-xl-${label.toLowerCase()}` as TextStyle;
            return [
              label,
              w.value,
              <Typography as="span" textStyle={(TEXT_STYLES as readonly string[]).includes(style) ? style : "label-xl-regular"}>
                Euclid Circular B
              </Typography>,
              <Code>{w.name}</Code>,
            ];
          })}
        />
      </Section>

      <Section id="scale" title="Size scale" lead="The sizes and line heights the text styles are built from. You should not need these: use a text style.">
        <div className="grid grid-cols-2 items-start gap-16">
          <DataTable head={["Font size", "Pixels"]} rows={sizes.map((t) => [<Code>{t.name}</Code>, `${toPx(t.value) ?? t.value}`])} />
          <DataTable head={["Line height", "Pixels"]} rows={lines.map((t) => [<Code>{t.name}</Code>, `${toPx(t.value) ?? t.value}`])} />
        </div>
      </Section>

      <Section id="typeface" title="Typeface">
        <div className="ad-panel flex flex-col gap-8">
          <span className="flex flex-wrap items-baseline gap-12">
            <span className="ad-token-name">--brandTypefaceFont</span>
            <Typography as="span" textStyle="helper-sm-regular" color="secondary">
              Euclid Circular B
            </Typography>
          </span>
          <Typography as="span" textStyle="heading-2xl">
            The quick brown fox jumps over the lazy dog ₹0123456789
          </Typography>
        </div>
        <Small>
          Brand rules for fonts in marketing live in <A to="brand-guidelines">Brand guidelines</A>.
        </Small>
      </Section>
    </Page>
  );
}

/* ── Spacing ──────────────────────────────────────────────── */

function Spacing() {
  const steps = tokensNamed(/^--spacing\d+$/);
  const borders = tokensNamed(/^--border(None|Hairline|Control|Heavy)$/);
  return (
    <Page
      title="Spacing"
      lead="Spacing comes from one scale. If a size is not on this page, it does not exist in ACKO."
      crumbs={crumbs("Spacing")}
      owner={OWNER}
      updated={UPDATED}
      toc={[
        { id: "scale", label: "Spacing scale" },
        { id: "borders", label: "Border widths" },
        { id: "layout", label: "Page layout" },
        { id: "breakpoints", label: "Screen widths" },
      ]}
    >
      <Section id="scale" title="Spacing scale" lead="For gaps, padding and small sizes. Click a row to copy the token.">
        <div className="ad-frame">
          {steps.map((t) => {
            const px = toPx(t.value) ?? 0;
            return (
              <button key={t.name} type="button" className="ad-row ad-cols-scale" onClick={() => copyName(t.name)} aria-label={`${t.name}, ${px} pixels. Copy the name.`}>
                <TokenName name={t.name} />
                <Typography as="span" textStyle="body-md-regular" color="secondary">
                  {px}px
                </Typography>
                <span className="ad-bar" style={{ width: `var(${t.name})` }} />
              </button>
            );
          })}
        </div>
        <Small>
          In an ACKO project the number in a layout class is the pixel value: <Code>gap-16</Code> is a 16px gap, <Code>p-24</Code> is 24px of padding.
        </Small>
      </Section>

      <Section id="borders" title="Border widths">
        <DataTable head={["Token", "Width", "Use it for"]} rows={borders.map((t) => [<Code>{t.name}</Code>, `${toPx(t.value) ?? 0}px`, BORDER_USE[t.name] ?? ""])} />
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
  "--radius3xl": "Dropdown menus, the card's own note and inset picture",
  "--radius4xl": "Dialogs and drawers",
  "--radius5xl": "Cards",
  "--radius6xl": "Extra-large surfaces",
  "--radius7xl": "Extra-large surfaces",
  "--radius8xl": "Extra-large surfaces",
  "--radius9xl": "Extra-large surfaces",
  "--radiusFull": "Buttons, fields, badges, chips",
};

function Radius() {
  const radii = tokensNamed(/^--radius/);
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
      <Section id="scale" title="Radius scale" lead="Each drawing is one corner of a shape, so the big sizes can be told apart. Click a row to copy the token.">
        <div className="ad-frame">
          {radii.map((t) => (
            <button key={t.name} type="button" className="ad-row ad-cols-radius" onClick={() => copyName(t.name)} aria-label={`${t.name}, ${t.value}. Copy the name.`}>
              <span className="ad-radius-tile" style={{ borderTopLeftRadius: `var(${t.name})` }} />
              <TokenName name={t.name} />
              <Typography as="span" textStyle="body-md-regular" color="secondary">
                {t.name === "--radiusFull" ? "Fully round" : `${toPx(t.value) ?? 0}px`}
              </Typography>
              <Typography as="span" textStyle="body-md-regular">
                {RADIUS_USE[t.name] ?? ""}
              </Typography>
            </button>
          ))}
        </div>
      </Section>

      <Section id="where" title="Which radius goes where" lead="Taken from the components themselves.">
        <DataTable
          head={["Component", "Radius", "Token"]}
          rows={(
            [
              ["Button", "Fully round", "--radiusFull"],
              ["Text input, dropdown", "Fully round", "--radiusFull"],
              ["Badge, chip", "Fully round", "--radiusFull"],
              ["Dropdown menu", "16px", "--radius3xl"],
              ["Textarea", "12px", "--radius2xl"],
              ["Card", "24px", "--radius5xl"],
              ["The card's own note and inset picture", "16px", "--radius3xl"],
              ["Table", "16px", "--radius3xl"],
              ["Dialog, drawer", "20px", "--radius4xl"],
              ["Alert", "8px", "--radiusLg"],
              ["Checkbox", "6px (4px at the small size)", "--radiusMd"],
            ] as const
          ).map(([what, size, token]) => [what, size, <Code>{token}</Code>])}
        />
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
      <span className="flex flex-col gap-2">
        <TokenName name={token.name} />
        <Typography as="span" textStyle="helper-sm-regular" color="secondary">
          {token.value}
        </Typography>
      </span>
      <span className="ad-track">
        <span className="ad-runner-rail" style={{ transitionDuration: `var(${duration})`, transitionTimingFunction: `var(${easing})` }}>
          <span className="ad-runner" />
        </span>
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
