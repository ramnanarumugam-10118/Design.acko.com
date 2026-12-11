import { Toggle } from "@acko/toggle";
import type { ToggleProps } from "@acko/toggle";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";
import { ClaimedLastYear, SaveQuote, TogglePlay, TogglePreview, WhoToCover } from "./demos/toggle";

const IMPORT = `import { Toggle, ToggleGroup, ToggleGroupItem } from "@acko/toggle";`;

export const toggle: ComponentDoc = {
  slug: "toggle",
  name: "Toggle",
  tag: "Toggle",
  pkg: "@acko/toggle",
  category: "forms",
  summary: "A button that stays pressed, on its own or in a group, for quick answers like yes or no.",
  keywords: "toggle button pressed yes no group segmented option choice togglegroup two answers",
  preview: () => <TogglePreview />,

  playground: {
    controls: [
      { kind: "choice", id: "variant", label: "Variant", options: ["default", "outline"], initial: "default" },
      { kind: "choice", id: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
      { kind: "choice", id: "intent", label: "Colour when pressed", options: ["neutral", "positive", "negative"], initial: "neutral" },
      { kind: "text", id: "label", label: "Label", initial: "Save this quote" },
      { kind: "bool", id: "icon", label: "Icon on the left", initial: false },
      { kind: "bool", id: "disabled", label: "Disabled", initial: false },
    ],
    render: (v) => (
      <TogglePlay
        variant={v.variant as ToggleProps["variant"]}
        size={v.size as ToggleProps["size"]}
        intent={v.intent as ToggleProps["intent"]}
        label={String(v.label) || "Save this quote"}
        icon={v.icon === true}
        disabled={v.disabled === true}
      />
    ),
    code: (v) =>
      `import { Toggle } from "@acko/toggle";${v.icon === true ? `\nimport { Bookmark } from "@acko/icons";` : ""}\n\n` +
      jsx(
        "Toggle",
        { variant: v.variant, size: v.size, intent: v.intent, icon: v.icon === true ? "{<Bookmark />}" : undefined, disabled: v.disabled },
        String(v.label) || "Save this quote",
        { variant: "default", size: "md", intent: "neutral", disabled: false },
      ),
  },

  examples: [
    {
      id: "yes-no",
      title: "Yes or no",
      note: "stretch makes both halves the same width. Pressing the chosen answer again clears it.",
      code: `const [claimed, setClaimed] = useState("");

<Label id="claimed-question">Did you make a claim last year?</Label>
<ToggleGroup
  type="single"
  variant="outline"
  stretch
  aria-labelledby="claimed-question"
  value={claimed}
  onValueChange={(next) => setClaimed(next as string)}
>
  <ToggleGroupItem value="yes" intent="positive">Yes</ToggleGroupItem>
  <ToggleGroupItem value="no" intent="negative">No</ToggleGroupItem>
</ToggleGroup>`,
      render: () => <ClaimedLastYear />,
    },
    {
      id: "several",
      title: "Pick several",
      note: "type=\"multiple\" lets more than one stay pressed. The value is a list.",
      code: `const [members, setMembers] = useState<string[]>(["me"]);

<Label id="cover-question">Who do you want to cover?</Label>
<ToggleGroup
  type="multiple"
  variant="outline"
  aria-labelledby="cover-question"
  value={members}
  onValueChange={(next) => setMembers(next as string[])}
>
  <ToggleGroupItem value="me">Me</ToggleGroupItem>
  <ToggleGroupItem value="spouse">Spouse</ToggleGroupItem>
  <ToggleGroupItem value="children">Children</ToggleGroupItem>
  <ToggleGroupItem value="parents">Parents</ToggleGroupItem>
</ToggleGroup>`,
      render: () => <WhoToCover />,
    },
    {
      id: "single",
      title: "One toggle on its own",
      note: "Pass pressed and onPressedChange when the rest of the screen needs to know. Without them the toggle keeps track by itself.",
      code: `const [saved, setSaved] = useState(false);

<Toggle variant="outline" pressed={saved} onPressedChange={setSaved}>
  Save this quote
</Toggle>`,
      render: () => <SaveQuote />,
    },
    {
      id: "sizes",
      title: "Sizes",
      note: "sm is 32 high, md is 40 and lg is 48. Press any of them.",
      code: `<Toggle size="sm" variant="outline">Cashless only</Toggle>
<Toggle size="md" variant="outline">Cashless only</Toggle>
<Toggle size="lg" variant="outline">Cashless only</Toggle>`,
      render: () => (
        <>
          <Toggle size="sm" variant="outline">
            Cashless only
          </Toggle>
          <Toggle size="md" variant="outline">
            Cashless only
          </Toggle>
          <Toggle size="lg" variant="outline">
            Cashless only
          </Toggle>
        </>
      ),
    },
  ],

  when: [
    "A yes or no question in a form, with a toggle group of two.",
    "Two to four short options that sit side by side, often sharing the full width.",
    "A single button that stays pressed, like saving a quote or showing only cashless garages.",
  ],
  notFor: [
    "A setting that is on or off, like auto-renew: use a switch.",
    "A row of filters or quick picks that wraps onto more lines: use chips.",
    "Starting an action that doesn't stay on, like paying: use a button.",
  ],
  choose: [
    "type=\"single\" keeps one item pressed at a time. type=\"multiple\" lets several stay pressed.",
    "outline draws a border around each item. default shows no border until the item is pressed.",
    "Use intent only for real yes and no answers: positive turns green when pressed, negative turns red.",
  ],
  pairs: [
    ["Keep each label to one or two words.", "Let a label run long. It gets cut off with three dots."],
    ["Ask the question above the group.", "Show “Yes” and “No” with nothing to say what they answer."],
    ["Use stretch on a pair so both halves are the same width.", "Leave “Yes” and “No” at different widths."],
    ["Keep the label the same when it is pressed.", "Change the wording each time it is pressed."],
  ],
  a11y: [
    "Each toggle is a real button, and screen readers are told whether it is pressed.",
    "A group is announced as a group, but has no name of its own. Pass aria-label or aria-labelledby with the question.",
    "Tab moves through the items one at a time, and Enter or Space presses one. The arrow keys do not move between items.",
    "Don't rely on the green and red of intent alone. The labels must say what each answer is.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "variant", choices: ["default", "outline"], fallback: "default", note: "On a group, it applies to every item." },
    { prop: "size", choices: ["sm", "md", "lg"], fallback: "md", note: "On a group, it applies to every item." },
    { prop: "intent", choices: ["neutral", "positive", "negative"], fallback: "neutral", note: "The colour when pressed. Set it on Toggle or on each ToggleGroupItem." },
    { prop: "children", choices: ["text"], fallback: "–", note: "The label, on Toggle and on each ToggleGroupItem." },
    { prop: "icon", choices: ["an icon from @acko/icons"], fallback: "–", note: "Shown before the label." },
    { prop: "disabled", choices: ["true", "false"], fallback: "false" },
    { prop: "pressed", choices: ["true", "false"], fallback: "–", note: "Toggle only. Use it with onPressedChange when you keep the state yourself." },
    { prop: "defaultPressed", choices: ["true", "false"], fallback: "false", note: "Toggle only. Whether it starts pressed." },
    { prop: "onPressedChange", choices: ["a function that receives true or false"], fallback: "–", note: "Toggle only." },
    { prop: "ToggleGroup: type", choices: ["single", "multiple"], fallback: "–", note: "Required." },
    { prop: "ToggleGroup: value", choices: ["text (single)", "a list of text (multiple)"], fallback: "–", note: "defaultValue sets a starting value when you don't keep the state yourself." },
    { prop: "ToggleGroup: onValueChange", choices: ["a function that receives the new value"], fallback: "–" },
    { prop: "ToggleGroup: stretch", choices: ["true", "false"], fallback: "false", note: "Fills the width, with every item the same width." },
    { prop: "ToggleGroupItem: value", choices: ["text"], fallback: "–", note: "Required." },
  ],
  compose: [
    "ToggleGroup sets variant and size for every ToggleGroupItem inside it. Set intent and icon on each item.",
    "In a single group, pressing the chosen item again clears it, and onValueChange gives \"\".",
    "onValueChange gives text for single and a list for multiple. In TypeScript, say which: (next) => setAnswer(next as string).",
    "stretch fills the width of whatever holds the group. Give that a width.",
  ],
};
