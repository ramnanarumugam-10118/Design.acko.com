import type { ViewId } from "./store";

/** The Umbrella packages this site is built with (see package.json). */
export const DS_VERSION = "4.0.3";
/** Component tokens this site shows with another Umbrella token in dark, so the controls can be seen.
    Keep in step with the "DARK THEME, INTERIM" block in src/index.css. */
export const DARK_INTERIM = [
  "--radioBorder",
  "--checkboxBorder",
  "--inputFieldBorder",
  "--textareaBorder",
  "--chipSelectorBorder",
  "--toggleFill",
  "--breadcrumbText",
  "--otpBorder",
  "--progressTrack",
  "--avatarProgressTrack",
  "--separatorLine",
];

/** Button tokens this site shows with Figma's current values, which are newer than the packages'.
    Keep in step with the "BUTTONS AS THEY ARE IN FIGMA TODAY" block in src/index.css. */
export const FIGMA_AHEAD = [
  "--buttonFillPrimaryDefault",
  "--buttonFillPrimaryHover",
  "--buttonFillPrimaryActive",
  "--buttonFillSecondaryDefault",
  "--buttonFillSecondaryHover",
  "--buttonFillSecondaryActive",
  "--buttonFillSecondaryText",
  "--buttonBorderSecondaryDefault",
];

/** The styles package is one patch ahead of the rest in the boilerplate's package.json. */
export const CSS_VERSION = "4.0.4";
export const DS_UPDATED = "1 Dec 2026";

export const VIEWS: { id: ViewId; label: string; hint: string; phrase: string }[] = [
  { id: "pm", label: "Product management and others", hint: "Product manager, analyst, ops or business team", phrase: "product management and others" },
  { id: "des", label: "Designer", hint: "Product, visual or content designer", phrase: "designers" },
  { id: "dev", label: "Developer", hint: "Frontend, mobile or full-stack engineer", phrase: "developers" },
  { id: "brand", label: "Brand and marketing", hint: "Brand, marketing or social team", phrase: "brand and marketing" },
];

export function viewPhrase(id: ViewId): string {
  return VIEWS.find((v) => v.id === id)?.phrase ?? VIEWS[0].phrase;
}

/** How a designer works with each team (sample data from the handoff). */
export const TEAMS: { name: string; model: "Embedded" | "Consultant" }[] = [
  { name: "Auto", model: "Embedded" },
  { name: "Health", model: "Embedded" },
  { name: "Travel", model: "Consultant" },
  { name: "Enterprise", model: "Consultant" },
  { name: "Growth", model: "Embedded" },
];

export function teamModel(team: string): "Embedded" | "Consultant" | null {
  return TEAMS.find((t) => t.name === team)?.model ?? null;
}

/** Who to ask, by subject. */
export const PEOPLE = [
  { name: "Content designers", about: "copy", does: "Opens a Slack message to a content designer." },
  { name: "Visual designers", about: "images and brand", does: "Opens a Slack message to a visual designer." },
  { name: "Design system team", about: "components and set-up", does: "Opens a Slack message to the design system team." },
  { name: "Design help channel", about: "screens and more", does: "Opens the design help channel in Slack." },
];

/** Dated changes to the rule and brand pages (sample entries). Home lists them, and each page
    shows its own under "What changed", so a change is always stated on the page that changed.
    A link to a change is `${page}/changes`. */
export const CHANGES: { page: string; where: string; text: string; date: string; day: string }[] = [
  { page: "rule-copy", where: "Copy rules", text: "Buttons are now 1 to 3 words, starting with a verb", date: "2 Dec 2026", day: "2 Dec" },
  { page: "rule-image", where: "Image rules", text: "New safe area for app banners", date: "28 Nov 2026", day: "28 Nov" },
  { page: "brand-guidelines", where: "Brand guidelines", text: "Logo on photos updated", date: "28 Nov 2026", day: "28 Nov" },
];

export function changesFor(page: string) {
  return CHANGES.filter((c) => c.page === page);
}

/** The line every ACKO project needs in .npmrc before it can install @acko packages. */
export const REGISTRY_LINE = "@acko:registry=http://nexus-dev.acko.in:8080/repository/quark-skill/";

/** The AI coding tools the set-up covers, as one phrase. */
export const AI_TOOLS = "Cursor or Claude Code";
