import type { MouseEvent } from "react";
import { Breadcrumb } from "@acko/breadcrumb";
import type { BreadcrumbItem, BreadcrumbSize } from "@acko/breadcrumb";
import { Typography } from "@acko/typography";
import type { ComponentDoc } from "../../types";
import { block, prop } from "../display/snippet";

const IMPORT = `import { Breadcrumb } from "@acko/breadcrumb";`;

/** The sample links point at pages this site doesn't have, so pressing one here does nothing. */
const stay = (e: MouseEvent) => e.preventDefault();

const PARENTS: BreadcrumbItem[] = [
  { label: "Home", href: "/" },
  { label: "Car insurance", href: "/car" },
  { label: "Your policy", href: "/car/policy" },
];

/** The trail in the playground: the first parents, then the current page. */
function trail(levels: number, current: string, links: boolean): BreadcrumbItem[] {
  const parents = PARENTS.slice(0, levels - 1).map((item) => (links ? item : { label: item.label }));
  return [...parents, { label: current }];
}

export const breadcrumb: ComponentDoc = {
  slug: "breadcrumb",
  name: "Breadcrumb",
  tag: "Breadcrumb",
  pkg: "@acko/breadcrumb",
  category: "navigation",
  summary: "A row of links that shows where a page sits, and lets people step back up.",
  keywords: "breadcrumbs trail path location hierarchy back navigation where am i parent levels crumbs",
  preview: () => (
    <Breadcrumb
      size="md"
      items={[
        { label: "Home", href: "/" },
        { label: "Car insurance", href: "/car" },
        { label: "Renew" },
      ]}
    />
  ),

  playground: {
    controls: [
      { kind: "choice", id: "size", label: "Size", options: ["sm", "md", "lg"], initial: "sm" },
      { kind: "choice", id: "levels", label: "Levels", options: ["2", "3", "4"], initial: "3" },
      { kind: "text", id: "current", label: "Current page", initial: "Renew" },
      { kind: "bool", id: "links", label: "Parents are links", initial: true },
    ],
    render: (v) => (
      <div onClick={stay}>
        <Breadcrumb size={v.size as BreadcrumbSize} items={trail(Number(v.levels), String(v.current) || "Renew", v.links === true)} />
      </div>
    ),
    code: (v) => {
      const items = trail(Number(v.levels), String(v.current) || "Renew", v.links === true)
        .map((item) => `  { label: "${item.label}"${item.href ? `, href: "${item.href}"` : ""} },`)
        .join("\n");
      return `${IMPORT}\n\n` + block("Breadcrumb", [prop("size", v.size, "sm"), `items={[\n${items}\n]}`]);
    },
  },

  examples: [
    {
      id: "trail",
      title: "Above the page title",
      note: "The trail runs from the top level to the page you are on. The last item is the current page, and it is not a link. On a real page the title below it is the h1. Here it is an h4, because it sits inside this example.",
      code: `<div className="flex flex-col gap-8">
  <Breadcrumb
    items={[
      { label: "Home", href: "/" },
      { label: "Claims", href: "/claims" },
      { label: "Windshield repair" },
    ]}
  />
  <Typography as="h4" textStyle="heading-xl">Windshield repair</Typography>
</div>`,
      render: () => (
        <div className="flex flex-col gap-8" onClick={stay}>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Claims", href: "/claims" },
              { label: "Windshield repair" },
            ]}
          />
          <Typography as="h4" textStyle="heading-xl">
            Windshield repair
          </Typography>
        </div>
      ),
    },
    {
      id: "sizes",
      title: "Sizes",
      note: "sm is the default. Pick the size that matches the text around it.",
      code: `<div className="flex flex-col gap-16">
  <Breadcrumb
    size="sm"
    items={[
      { label: "Home", href: "/" },
      { label: "Health insurance", href: "/health" },
      { label: "Add a family member" },
    ]}
  />
  <Breadcrumb
    size="md"
    items={[
      { label: "Home", href: "/" },
      { label: "Health insurance", href: "/health" },
      { label: "Add a family member" },
    ]}
  />
  <Breadcrumb
    size="lg"
    items={[
      { label: "Home", href: "/" },
      { label: "Health insurance", href: "/health" },
      { label: "Add a family member" },
    ]}
  />
</div>`,
      render: () => (
        <div className="flex flex-col gap-16" onClick={stay}>
          <Breadcrumb
            size="sm"
            items={[
              { label: "Home", href: "/" },
              { label: "Health insurance", href: "/health" },
              { label: "Add a family member" },
            ]}
          />
          <Breadcrumb
            size="md"
            items={[
              { label: "Home", href: "/" },
              { label: "Health insurance", href: "/health" },
              { label: "Add a family member" },
            ]}
          />
          <Breadcrumb
            size="lg"
            items={[
              { label: "Home", href: "/" },
              { label: "Health insurance", href: "/health" },
              { label: "Add a family member" },
            ]}
          />
        </div>
      ),
    },
    {
      id: "no-link",
      title: "A parent that is not a link",
      note: "Leave href out and the parent shows as plain text. Use this for a level that has no page of its own.",
      code: `<Breadcrumb
  size="md"
  items={[
    { label: "Home", href: "/" },
    { label: "Travel insurance" },
    { label: "Trip to Singapore", href: "/travel/singapore" },
    { label: "Add-ons" },
  ]}
/>`,
      render: () => (
        <div onClick={stay}>
          <Breadcrumb
            size="md"
            items={[
              { label: "Home", href: "/" },
              { label: "Travel insurance" },
              { label: "Trip to Singapore", href: "/travel/singapore" },
              { label: "Add-ons" },
            ]}
          />
        </div>
      ),
    },
  ],

  when: [
    "A page that sits two or more levels deep, like Home, Claims, then one claim.",
    "Showing people where they are when they land from a link or a search.",
    "Letting people step back up a level without the browser's back button.",
  ],
  notFor: [
    "Steps in a flow, like buying a policy: use progress or steps.",
    "Switching between views of the same page: use tabs.",
    "A site with only one level: leave it out.",
  ],
  choose: [
    "Use sm above a page title. Use md or lg when the text around it is larger.",
    "Show every level from the top down to the current page, in order.",
    "Leave href off a parent only when that level has no page of its own.",
  ],
  pairs: [
    ["Use the page's own title as the label.", "Invent a different name for the same page."],
    ["End with the page you are on.", "End with a link to somewhere else."],
    ["Place it above the page title, at the top of the content.", "Put it in the middle of the page or at the bottom."],
    ["Keep the browser's back button working too.", "Use the breadcrumb as the only way back."],
  ],
  a11y: [
    "Screen readers list it as a navigation area named “Breadcrumb”, so people can jump straight to it.",
    "The last item is marked as the current page. It is text, not a link, even if you give it an href.",
    "The slashes between items are decoration and are hidden from screen readers.",
    "Each link shows a focus ring when reached with the keyboard.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "items", choices: ["a list of { label, href }"], fallback: "–", note: "Required. From the top level down. The last one is the current page." },
    { prop: "items[].label", choices: ["text"], fallback: "–", note: "The name shown." },
    { prop: "items[].href", choices: ["a link address"], fallback: "–", note: "Where the item goes. Without it, a parent shows as plain text." },
    { prop: "size", choices: ["sm", "md", "lg"], fallback: "sm" },
    { prop: "className", choices: ["layout classes"], fallback: "–", note: "Goes on the nav." },
  ],
  compose: [
    "Pass the whole path in items, in order. The component adds the slashes.",
    "Place it once per page, above the page title.",
    "It wraps onto a second line when the path is longer than the space it has.",
  ],
};
