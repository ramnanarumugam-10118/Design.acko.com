import { DS_VERSION } from "../lib/site";
import { CATEGORIES, type ComponentDoc } from "./types";

/* How far a component can be used today, and the text people copy into an AI tool. */

/** "package": install it and import it. "markup": no React package, but @acko/css ships working styles,
    so plain markup with the official class names works. "none": nothing can be used yet. */
export type Availability = "package" | "markup" | "none";

export function availability(doc: ComponentDoc): Availability {
  if (doc.pkg !== null) return "package";
  return doc.markup ? "markup" : "none";
}

/** True when the component has no package in the boilerplate. */
export function isLocal(doc: ComponentDoc): boolean {
  return doc.pkg === null;
}

/** The words on the badge of a component with no package. */
export function statusLabel(doc: ComponentDoc): string {
  return doc.markup ? "Styles only, no package yet" : "Not ready to use yet";
}

/** The notice on the Code tab of a component with no package, read after its label ("Not ready to use yet. Umbrella has …").
    One place, so the page and the text for AI tools say the same. */
export function statusNote(doc: ComponentDoc): string {
  return doc.markup
    ? "No React package in the boilerplate yet. The styles ship in @acko/css, so this markup works today."
    : "Umbrella has a stylesheet for this in @acko/css, but it reads token names the current tokens package no longer has, and there is no React package in the boilerplate. What you see here is built for this site from Umbrella's tokens, to show how it should look and behave.";
}

/** The short ask, for a quick job. Only for components that can be installed. */
export function promptFor(doc: ComponentDoc): string {
  return [
    `Use the ACKO ${doc.name} component to [say what you need].`,
    doc.importLine,
    "Follow the ACKO design system: Umbrella tokens only, no custom colours or sizes, icons from @acko/icons.",
  ].join("\n");
}

function list(title: string, items: string[]): string {
  return items.length ? `## ${title}\n${items.map((i) => `- ${i}`).join("\n")}\n` : "";
}

/** One working example: the playground at its starting settings, or the first example. */
function exampleFor(doc: ComponentDoc): string {
  if (doc.playground) return doc.playground.code(Object.fromEntries(doc.playground.controls.map((c) => [c.id, c.initial])));
  return doc.examples[0]?.code ?? "";
}

function guidance(doc: ComponentDoc): string[] {
  return [
    list("Use it for", doc.when),
    list("Don't use it for", doc.notFor),
    list("How to choose", doc.choose ?? []),
    list(
      "Do",
      doc.pairs.map((p) => p[0]),
    ),
    list(
      "Don't",
      doc.pairs.map((p) => p[1]),
    ),
  ];
}

/** The whole page as one document an AI tool can follow. The "For AI tools" tab shows it,
    and the button at the top of the page copies the same text. */
export function specFor(doc: ComponentDoc, tokens: string[]): string {
  const category = CATEGORIES.find((c) => c.id === doc.category)?.label ?? "";
  const tokenLine = tokens.length ? `## Tokens it uses\n${tokens.join(", ")}\n` : "";

  const state = availability(doc);

  if (state === "none") {
    return [
      `# ${doc.name}`,
      doc.summary,
      `Group: ${category}.`,
      "",
      `## ${statusLabel(doc)}\n${statusNote(doc)}\n`,
      "## Rules for AI tools\n- Don't import it: no installed @acko package has it.\n- Don't build a look-alike from other parts or from custom styles.\n- If a screen needs it, stop and say so. Tell the person to ask the design system owner, with “Request a component” on acko.design.\n- The guidance below says when this part would fit, and what to use instead when it doesn't.\n",
      ...guidance(doc),
      list("Accessibility", doc.a11y),
    ]
      .filter((part) => part !== "")
      .join("\n");
  }

  if (state === "markup") {
    const example = exampleFor(doc);
    return [
      `# ${doc.name}`,
      doc.summary,
      `Group: ${category}.`,
      "",
      `## ${statusLabel(doc)}\n${statusNote(doc)}\n`,
      doc.styleImport ? `## Stylesheet\nThe project needs this line once, with its other @acko/css imports:\n${doc.styleImport}\n` : "",
      example ? `## Markup\n${example}\n` : "",
      list("Class names", doc.props.map((p) => `${p.prop}: ${p.choices.join(", ")}${p.note ? `. ${p.note}` : ""}`)),
      ...guidance(doc),
      list("How to put it together", doc.compose),
      list("Accessibility", doc.a11y),
      tokenLine,
      "## Rules for AI tools\n- Write the markup above with the official class names. Don't import a component for it: no installed @acko package has one.\n- Don't add your own colours, borders or sizes to it.\n- Icons come only from @acko/icons.\n- If this doesn't fit, stop and say so. Don't build a look-alike.",
    ]
      .filter((part) => part !== "")
      .join("\n");
  }

  const options = doc.props.length
    ? `## Options\n| Option | Choices | Default | Note |\n|---|---|---|---|\n${doc.props.map((p) => `| ${p.prop} | ${p.choices.join(", ")} | ${p.fallback} | ${p.note ?? ""} |`).join("\n")}\n${doc.propsNote ? `${doc.propsNote}\n` : ""}`
    : "";
  const example = exampleFor(doc);
  return [
    `# ${doc.name}`,
    doc.summary,
    `Group: ${category}. Package: ${doc.pkg} v${DS_VERSION}.`,
    "",
    `## Import\n${doc.importLine}\n`,
    example ? `## Example\n${example}\n` : "",
    options,
    ...guidance(doc),
    list("How to put it together", doc.compose),
    list("Accessibility", doc.a11y),
    tokenLine,
    "## Rules for AI tools\n- Use this component as it is. Don't restyle it with className or inline styles.\n- Colours, spacing, radius and type come from Umbrella tokens only. Never write a hex value or a pixel size.\n- Icons come only from @acko/icons.\n- If this component doesn't fit, stop and say so. Don't build a look-alike.",
  ]
    .filter((part) => part !== "")
    .join("\n");
}
