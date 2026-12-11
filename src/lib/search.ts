import { FOUNDATIONS } from "../ds/foundations";
import { COMPONENT_COUNTS, COMPONENTS } from "../ds/registry";
import { DS_VERSION } from "./site";

/* Site search: pages, foundations and every component, found by plain words. */

export interface Hit {
  group: string;
  title: string;
  desc: string;
  /** An address, or "talk" to open Talk to design. */
  to: string;
  keys: string;
}

const PAGES: Hit[] = [
  { group: "Actions", title: "Write copy", desc: "Words for a screen, notification or email", to: "write", keys: "write copy text words button text button label notification push error message microcopy email subject content tool tone wording" },
  { group: "Actions", title: "Create an image", desc: "Banners, posts and illustrations", to: "image", keys: "create image picture banner visual illustration social post photo pixagen graphic creative" },
  { group: "Actions", title: "Build a screen with AI", desc: "Set up, build, check", to: "screen", keys: "build screen ui prototype design to code ai figma make page app cursor claude set up install access product designer" },
  { group: "Actions", title: "ACKO UI checker", desc: "An add-on for the Chrome browser that finds problems in a screen you built", to: "screen/check", keys: "acko ui checker chrome plugin add-on addon extension check build screen" },
  { group: "Actions", title: "Check if it can ship", desc: "Ready, needs a review, or not ready", to: "check", keys: "check ship review approve approval can i use go live launch release ok agency sign off" },
  { group: "Guidelines", title: "Copy rules", desc: "When copy needs a review by Atul", to: "rule-copy", keys: "copy rules button text voice tone jargon words review atul" },
  { group: "Guidelines", title: "Image rules", desc: "When images need a review by Fahiz", to: "rule-image", keys: "image rules picture banner safe area logo review fahiz" },
  { group: "Guidelines", title: "UI rules", desc: "When screens need a review", to: "rule-ui", keys: "ui rules screen accessibility contrast tap component changed custom" },
  { group: "How we work", title: "Getting set up", desc: "Access and first steps", to: "setup", keys: "setup set up access onboarding install first week new joiner" },
  { group: "How we work", title: "Designer roles", desc: "When each designer comes in", to: "roles", keys: "designer role embedded consultant content visual product who" },
  { group: "How we work", title: "AI workflows", desc: "From brief to shipped", to: "workflows", keys: "ai workflow process developer receive handover" },
  { group: "Design system", title: "Foundations", desc: "Colour, type, spacing and more", to: "foundations", keys: "foundations tokens basics colour color type spacing radius shadow motion icons" },
  { group: "Design system", title: "Components", desc: `${COMPONENT_COUNTS.packaged} ready-made parts to install, with live examples and code`, to: "components", keys: "components library parts widgets ui kit all list" },
  { group: "Design system", title: "Component finder", desc: "Search components by what they do", to: "finder", keys: "component finder find search library what does" },
  { group: "Design system", title: "Check your version", desc: `Latest is v${DS_VERSION}`, to: "version", keys: "version update upgrade latest library figma code npm package install command npmrc registry" },
  { group: "Design system", title: "Changelog", desc: "What changed in the design system", to: "changelog", keys: "changelog release breaking change update new renamed prop upgrade what changed" },
  { group: "Design system", title: "Request a component", desc: "Ask for something the library doesn't have", to: "request", keys: "request component new missing ask" },
  { group: "Design system", title: "Handoff and design QA", desc: "Hand a design over, then check the build", to: "handoff", keys: "handoff hand over qa design qa developer checklist plugin checker who runs" },
  { group: "Design system", title: "Plugins", desc: "Figma plugins, in progress", to: "plugins", keys: "plugin figma extension install guide" },
  { group: "Brand", title: "Brand guidelines", desc: "Logo, colour, type, voice", to: "brand-guidelines", keys: "brand guidelines logo colour color font type voice marketing what changed doc" },
  { group: "Brand", title: "Brand kit", desc: "Logos and files to download", to: "brand-kit", keys: "brand kit download logo files template deck" },
  { group: "Talk to design", title: "Who to ask", desc: "Ask a question, or go straight to a person", to: "talk", keys: "who ask human person people someone contact help talk speak support question atul fahiz ramnan designer slack channel" },
];

const INDEX: Hit[] = [
  ...PAGES,
  ...FOUNDATIONS.map((f) => ({ group: "Foundations", title: f.label, desc: f.desc, to: `foundations/${f.id}`, keys: f.keys })),
  ...COMPONENTS.map((c) => ({ group: "Components", title: c.name, desc: c.summary, to: `components/${c.slug}`, keys: `${c.tag} ${c.keywords}` })),
];

const STOP = new Set(["a", "an", "the", "i", "do", "to", "for", "of", "is", "my", "me", "can", "how", "what", "where", "it", "in", "on", "and", "or", "need", "want", "get", "this", "that", "with"]);

export function search(query: string): Hit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const words = q.split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));
  return INDEX.map((hit) => {
    const title = hit.title.toLowerCase();
    const desc = hit.desc.toLowerCase();
    const keys = hit.keys.toLowerCase();
    let score = title === q ? 20 : title.includes(q) ? 12 : keys.includes(q) ? 6 : 0;
    for (const w of words) score += title.includes(w) ? 3 : desc.includes(w) ? 2 : keys.includes(w) ? 1 : 0;
    return { hit, score };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.hit);
}

/** Results by group, Actions first. */
export function grouped(hits: Hit[]): { group: string; hits: Hit[] }[] {
  const names = Array.from(new Set(hits.map((h) => h.group)));
  const at = names.indexOf("Actions");
  if (at > 0) {
    names.splice(at, 1);
    names.unshift("Actions");
  }
  return names.map((group) => ({ group, hits: hits.filter((h) => h.group === group) }));
}
