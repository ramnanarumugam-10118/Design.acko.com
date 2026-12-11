import type { CategoryId, ComponentDoc } from "../types";
import { CATEGORIES } from "../types";
import { button } from "./button";
import { display } from "./display";
import { forms } from "./forms";
import { structure } from "./structure";

const ORDER: CategoryId[] = CATEGORIES.map((c) => c.id);

/** Every component page, grouped by category, then A to Z. */
export const COMPONENTS: ComponentDoc[] = [button, ...forms, ...display, ...structure].sort(
  (a, b) => ORDER.indexOf(a.category) - ORDER.indexOf(b.category) || a.name.localeCompare(b.name),
);

/** How many component pages there are: all of them, the ones that come from an Umbrella package,
    and the ones built for this site because the installed packages don't have them. */
export const COMPONENT_COUNTS = {
  total: COMPONENTS.length,
  packaged: COMPONENTS.filter((c) => c.pkg !== null).length,
  local: COMPONENTS.filter((c) => c.pkg === null).length,
  /** Names of the ones with no package, A to Z: "Steps, Table, Tabs, Toast". */
  localNames: COMPONENTS.filter((c) => c.pkg === null)
    .map((c) => c.name)
    .sort()
    .join(", "),
};

/** The one sentence the site uses for how many components there are. */
export const COMPONENT_COUNT_LINE = `${COMPONENT_COUNTS.packaged} components you can install today, plus ${COMPONENT_COUNTS.local} that are shown here but not packaged yet (${COMPONENT_COUNTS.localNames})`;

export function findComponent(slug: string | undefined): ComponentDoc | undefined {
  return COMPONENTS.find((c) => c.slug === slug);
}

export function inCategory(id: CategoryId): ComponentDoc[] {
  return COMPONENTS.filter((c) => c.category === id);
}
