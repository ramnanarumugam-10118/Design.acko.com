import { BookOpen, ClipboardCheck, Edit, Home, ImageSparkle, Layers, Colour, Tasks2, Tech } from "@acko/icons";
import { FOUNDATIONS } from "../ds/foundations";
import { COMPONENTS } from "../ds/registry";
import { CATEGORIES } from "../ds/types";
import type { IconType } from "../ui/basics";

/* The menu. Same order, same items, for everyone (principle 2).
   The site map is a prototype aid, so it is not here: it opens from the Prototype settings panel. */

export interface NavItem {
  to: string;
  label: string;
  icon?: IconType;
  children?: NavItem[];
  /** A small heading inside a list of children. */
  heading?: boolean;
}

export interface NavGroup {
  label?: string;
  items: NavItem[];
}

const componentItems: NavItem[] = CATEGORIES.flatMap((category) => [
  { to: `components#${category.id}`, label: category.label, heading: true },
  ...COMPONENTS.filter((c) => c.category === category.id).map((c) => ({ to: `components/${c.slug}`, label: c.name })),
]);

export const NAV: NavGroup[] = [
  { items: [{ to: "home", label: "Home", icon: Home }] },
  {
    label: "Actions",
    items: [
      { to: "write", label: "Write copy", icon: Edit },
      { to: "image", label: "Create an image", icon: ImageSparkle },
      { to: "screen", label: "Build a screen with AI", icon: Tech },
      { to: "check", label: "Check if it can ship", icon: ClipboardCheck },
    ],
  },
  {
    label: "Rules",
    items: [
      {
        to: "rules",
        label: "Guidelines",
        icon: BookOpen,
        children: [
          { to: "rule-copy", label: "Copy rules" },
          { to: "rule-image", label: "Image rules" },
          { to: "rule-ui", label: "UI rules" },
        ],
      },
      {
        to: "how",
        label: "How we work",
        icon: Tasks2,
        children: [
          { to: "setup", label: "Getting set up" },
          { to: "roles", label: "Designer roles" },
          { to: "workflows", label: "AI workflows" },
        ],
      },
      {
        to: "ds",
        label: "Design system",
        icon: Layers,
        children: [
          { to: "foundations", label: "Foundations", children: FOUNDATIONS.map((f) => ({ to: `foundations/${f.id}`, label: f.label })) },
          { to: "components", label: "Components", children: componentItems },
          { to: "finder", label: "Component finder" },
          { to: "version", label: "Check your version" },
          { to: "request", label: "Request a component" },
          { to: "handoff", label: "Handoff and design QA" },
          { to: "plugins", label: "Plugins" },
          { to: "changelog", label: "Changelog" },
        ],
      },
      {
        to: "brand",
        label: "Brand",
        icon: Colour,
        children: [
          { to: "brand-guidelines", label: "Brand guidelines" },
          { to: "brand-kit", label: "Brand kit" },
        ],
      },
    ],
  },
];

/** The address the menu should mark for a page that has no item of its own:
    a tool's own screen belongs to the action it is opened from. */
export function menuPath(path: string): string {
  if (path === "tool/pixagen" || path.startsWith("tool/pixagen/")) return "image";
  if (path === "tool" || path.startsWith("tool/")) return "write";
  return path;
}

/** Does this menu item, or anything under it, match the address? */
export function holds(item: NavItem, path: string): boolean {
  if (item.heading) return false;
  if (path === item.to || path.startsWith(item.to + "/")) return true;
  return (item.children ?? []).some((child) => holds(child, path));
}

/** Is this exactly the page being shown? (A component's tabs count as the component.) */
export function isCurrent(item: NavItem, path: string): boolean {
  if (item.heading) return false;
  if (path === item.to) return true;
  if (!path.startsWith(item.to + "/")) return false;
  return !(item.children ?? []).some((child) => holds(child, path));
}
