import type { ComponentDoc } from "../../types";
import { demoCode } from "../display/snippet";
import { PolicyLists, PolicyTabs, TabsPlay, TabsPreview } from "./demos";
import demos from "./demos.tsx?raw";

export const tabs: ComponentDoc = {
  slug: "tabs",
  name: "Tabs",
  tag: "Tabs",
  pkg: null,
  source: "src/ui/tabs.tsx",
  category: "navigation",
  summary: "Switches between a few views of the same thing, showing one at a time.",
  keywords: "tab tabbed sections views switch panels segmented navigation tablist toggle between",
  preview: () => <TabsPreview />,

  playground: {
    fill: true,
    controls: [
      { kind: "choice", id: "count", label: "How many tabs", options: ["2", "3", "4", "5"], initial: "3" },
      { kind: "choice", id: "selected", label: "Selected tab", options: ["first", "second", "last"], initial: "first" },
    ],
    render: (v) => <TabsPlay key={`${v.count}-${v.selected}`} count={Number(v.count)} selected={v.selected as "first" | "second" | "last"} />,
    // Not shown: Tabs can't be used outside this site yet, so the page offers no code.
    code: () => "",
  },

  examples: [
    {
      id: "basic",
      title: "Views of one policy",
      note: "A row of tabs, with the content of the selected tab under it. Only one view shows at a time.",
      fill: true,
      code: demoCode(demos, "PolicyTabs"),
      render: () => <PolicyTabs />,
    },
    {
      id: "lists",
      title: "Two lists of the same kind",
      note: "A panel can hold any content, like a table. Only the selected panel is on the page.",
      fill: true,
      code: demoCode(demos, "PolicyLists"),
      render: () => <PolicyLists />,
    },
  ],

  when: [
    "A few views of one thing, like a policy's cover, claims and documents.",
    "Lists of the same kind, like active and expired policies.",
    "Content too long for one screen that splits into equal parts.",
  ],
  notFor: [
    "Steps that happen in order: use steps or progress.",
    "Going to a different page: use links or a breadcrumb.",
    "Questions people open one by one: use an accordion.",
  ],
  choose: [
    "Use tabs when people need only one view at a time. If they need to compare, show both on the page.",
    "Keep to between two and five tabs. With more, the row runs off a phone screen.",
  ],
  pairs: [
    ["Keep each label to one or two words: “Claims”.", "Write labels long enough to wrap onto two lines."],
    ["Start on the tab most people need.", "Start on a tab that is empty for most people."],
    ["Keep things people compare in the same tab.", "Split them across tabs, so people flip back and forth."],
    ["Give every set of tabs on a page its own idBase.", "Reuse one idBase for two sets of tabs."],
  ],
  a11y: [
    "The left and right arrow keys move between tabs and select them. Home and End jump to the first and the last.",
    "Only the selected tab takes the Tab key, so one press of Tab moves past the whole row.",
    "label names the set of tabs for screen readers. Each panel is named by its tab.",
    "The selected tab is marked as selected, not only underlined. A tab reached with the keyboard shows a focus ring.",
  ],

  importLine: "",
  props: [
    { prop: "items", choices: ["a list of { id, label }"], fallback: "–", note: "Required. One per tab, in order." },
    { prop: "value", choices: ["the id of a tab"], fallback: "–", note: "Required. The selected tab." },
    { prop: "onChange", choices: ["a function"], fallback: "–", note: "Required. Gets the id of the tab that was picked." },
    { prop: "label", choices: ["text"], fallback: "–", note: "Required. Says what the tabs switch between. Read out, not shown." },
    { prop: "idBase", choices: ["a short word"], fallback: "–", note: "Required. Ties tabs to panels. Must be different for each set of tabs on a page." },
    { prop: "className", choices: ["layout classes"], fallback: "–", note: "Goes on the row of tabs." },
    { prop: "id", choices: ["the id of a tab"], fallback: "–", note: "On TabPanel, with the same idBase. The tab this panel belongs to." },
  ],
  compose: [
    "Umbrella has a stylesheet for this in @acko/css, but it can't be used yet. What you see on this page is built for this site from Umbrella's tokens, to show how it should look and behave.",
    "Tabs draws only the row. Put the content in a TabPanel with the same idBase and the id of the selected tab.",
    "Keep the selected id in state, and pass it as value with a function as onChange.",
    "Tabs fills the width of its parent, with a line under the row.",
  ],
  tokens: ["--tabsBarBorder", "--tabsItemText", "--tabsItemTextHover", "--tabsItemTextSelected", "--tabsIndicator", "--tabsFocusRing"],
};
