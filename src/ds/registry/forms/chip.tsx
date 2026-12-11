import { Chip } from "@acko/chip";
import type { ChipSize } from "@acko/chip";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";
import { ChipPlay, GarageFilters, PolicyTerm, ProductPicker } from "./demos/chip";

const IMPORT = `import { Chip } from "@acko/chip";`;

export const chip: ComponentDoc = {
  slug: "chip",
  name: "Chip",
  tag: "Chip",
  pkg: "@acko/chip",
  category: "forms",
  summary: "Lets someone pick from a few short options by tapping a pill.",
  keywords: "pill tag filter option quick pick select choice selector years term fuel",
  fit: "wide",
  preview: () => (
    <div className="flex gap-8">
      <Chip label="Car" selected />
      <Chip label="Bike" />
      <Chip label="Health" />
    </div>
  ),

  playground: {
    controls: [
      { kind: "choice", id: "size", label: "Size", options: ["sm", "md", "lg"], initial: "sm" },
      { kind: "text", id: "label", label: "Label", initial: "Comprehensive" },
      { kind: "bool", id: "icon", label: "Icon on the left", initial: false },
      { kind: "bool", id: "selected", label: "Selected", initial: false },
      { kind: "bool", id: "disabled", label: "Disabled", initial: false },
    ],
    render: (v) => (
      <ChipPlay
        key={String(v.selected)}
        size={v.size as ChipSize}
        label={String(v.label) || "Comprehensive"}
        icon={v.icon === true}
        startSelected={v.selected === true}
        disabled={v.disabled === true}
      />
    ),
    code: (v) =>
      `import { useState } from "react";\n${IMPORT}${v.icon === true ? `\nimport { Car } from "@acko/icons";` : ""}\n\n` +
      `const [selected, setSelected] = useState(${v.selected === true});\n\n` +
      jsx(
        "Chip",
        {
          size: v.size,
          icon: v.icon === true ? "{<Car />}" : undefined,
          label: String(v.label) || "Comprehensive",
          selected: "{selected}",
          onSelect: "{() => setSelected(!selected)}",
          disabled: v.disabled,
        },
        undefined,
        { size: "sm", disabled: false },
      ),
  },

  examples: [
    {
      id: "pick-one",
      title: "Pick one",
      note: "Keep one value in state and mark the chip that matches it.",
      code: `const [years, setYears] = useState(1);

<Chip label="1 year" selected={years === 1} onSelect={() => setYears(1)} />
<Chip label="2 years" selected={years === 2} onSelect={() => setYears(2)} />
<Chip label="3 years" selected={years === 3} onSelect={() => setYears(3)} />`,
      render: () => <PolicyTerm />,
    },
    {
      id: "pick-several",
      title: "Pick several",
      note: "For filters, keep a list in state. Each tap adds or removes one.",
      code: `const [filters, setFilters] = useState<string[]>(["Cashless"]);
const toggle = (name: string) =>
  setFilters((now) => (now.includes(name) ? now.filter((f) => f !== name) : [...now, name]));

{["Cashless", "Open now", "Pickup and drop"].map((name) => (
  <Chip key={name} label={name} selected={filters.includes(name)} onSelect={() => toggle(name)} />
))}`,
      render: () => <GarageFilters />,
    },
    {
      id: "icons",
      title: "With an icon",
      note: "Icons come from @acko/icons. The chip draws them at 16, so add no size of your own.",
      code: `const [product, setProduct] = useState("car");

<Chip size="md" icon={<Car />} label="Car" selected={product === "car"} onSelect={() => setProduct("car")} />
<Chip size="md" icon={<Bike />} label="Bike" selected={product === "bike"} onSelect={() => setProduct("bike")} />
<Chip size="md" icon={<Family />} label="Health" selected={product === "health"} onSelect={() => setProduct("health")} />
<Chip size="md" icon={<Airplane />} label="Travel" selected={product === "travel"} onSelect={() => setProduct("travel")} />`,
      render: () => <ProductPicker />,
    },
  ],

  when: [
    "Picking from a few short options, like a policy term of 1, 2 or 3 years.",
    "Filters people switch on and off, like “Cashless” above a list of garages.",
    "Quick answers that fit in a word or two: fuel type, who the policy is for.",
  ],
  notFor: [
    "More than about six options, or long labels: use a dropdown or a radio group.",
    "Showing a status that can't be tapped, like “Active”: use a badge.",
    "Starting an action, like paying: use a button.",
  ],
  choose: [
    "sm (40 high) is the default. Use md (48) or lg (56) when the chips are the main answer on a phone screen.",
    "To pick one, keep a single value in state. To pick several, keep a list.",
    "If each option needs a line of explanation, use a radio group with the card variant.",
  ],
  pairs: [
    ["Keep labels to one or two words: “2 years”, “Diesel”.", "Write a sentence on a chip."],
    ["Let a row of chips wrap onto the next line.", "Squeeze chips until the labels are cut off."],
    ["Use the same size for every chip in a group.", "Mix sizes to make one option stand out."],
    ["Add icons only when every chip in the group has one.", "Give icons to some chips and not others."],
  ],
  a11y: [
    "A chip is a real button, so Tab reaches it and Enter or Space selects it.",
    "Screen readers are told whether a chip is selected.",
    "The icon is decoration and is not read out, so the label must make sense on its own.",
    "Keyboard focus shows a two-ring outline. Never remove it.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "label", choices: ["text"], fallback: "–", note: "Required. The text goes here, not between the tags." },
    { prop: "selected", choices: ["true", "false"], fallback: "false" },
    { prop: "onSelect", choices: ["a function"], fallback: "–", note: "Called on a tap, or on Enter or Space." },
    { prop: "size", choices: ["sm", "md", "lg"], fallback: "sm" },
    { prop: "icon", choices: ["an icon from @acko/icons"], fallback: "–", note: "Shown before the label." },
    { prop: "disabled", choices: ["true", "false"], fallback: "false" },
  ],
  compose: [
    "The chip does not select itself. Change your state in onSelect and pass selected back.",
    "The label is a prop: <Chip label=\"Diesel\" />. A chip takes no children.",
    "Pass the icon with no size class. The chip sizes it.",
    "Put a question above the group so people know what they are choosing.",
  ],
};
