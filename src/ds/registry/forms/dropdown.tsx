import type { DropdownSize, DropdownVariant } from "@acko/dropdown";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";
import { AddOnPicker, CityPicker, DropdownPlay, DropdownPreview, NomineeRelation } from "./demos/dropdown";

const IMPORT = `import { Dropdown } from "@acko/dropdown";`;

const MEMBERS_CODE = `const members = [
  { value: "self", label: "Me" },
  { value: "spouse", label: "My spouse" },
  { value: "son", label: "My son" },
  { value: "daughter", label: "My daughter" },
  { value: "father", label: "My father" },
  { value: "mother", label: "My mother" },
];`;

export const dropdown: ComponentDoc = {
  slug: "dropdown",
  name: "Dropdown",
  tag: "Dropdown",
  pkg: "@acko/dropdown",
  category: "forms",
  summary: "Lets someone pick one or more options from a list that opens when tapped.",
  keywords: "select menu list picker options choose combobox multi select city fuel relationship",
  fit: "wide",
  preview: () => <DropdownPreview />,

  playground: {
    fill: true,
    controls: [
      { kind: "choice", id: "variant", label: "Variant", options: ["single", "multi"], initial: "single" },
      { kind: "choice", id: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
      { kind: "text", id: "label", label: "Label", initial: "Who is this policy for?" },
      { kind: "text", id: "errorText", label: "Error message", initial: "" },
      { kind: "bool", id: "required", label: "Required", initial: false },
      { kind: "bool", id: "disabled", label: "Disabled", initial: false },
    ],
    render: (v) => (
      <DropdownPlay
        key={String(v.variant)}
        variant={v.variant as DropdownVariant}
        size={v.size as DropdownSize}
        label={String(v.label) || "Who is this policy for?"}
        errorText={String(v.errorText)}
        required={v.required === true}
        disabled={v.disabled === true}
      />
    ),
    code: (v) => {
      const multi = v.variant === "multi";
      return (
        `import { useState } from "react";\n${IMPORT}\n\n${MEMBERS_CODE}\n\n` +
        `const [covered, setCovered] = useState${multi ? "<string[]>([])" : `("")`};\n\n` +
        jsx(
          "Dropdown",
          {
            variant: v.variant,
            size: v.size,
            label: String(v.label) || "Who is this policy for?",
            options: "{members}",
            value: "{covered}",
            onChange: multi ? "{(next) => setCovered(next as string[])}" : "{(next) => setCovered(next as string)}",
            errorText: v.errorText,
            required: v.required,
            disabled: v.disabled,
          },
          undefined,
          { variant: "single", size: "md", required: false, disabled: false },
        )
      );
    },
  },

  examples: [
    {
      id: "single",
      title: "Pick one",
      note: "The list closes as soon as an option is picked.",
      fill: true,
      code: `const cities = [
  { value: "bengaluru", label: "Bengaluru" },
  { value: "chennai", label: "Chennai" },
  { value: "delhi", label: "Delhi" },
  { value: "hyderabad", label: "Hyderabad" },
  { value: "mumbai", label: "Mumbai" },
  { value: "pune", label: "Pune" },
];

const [city, setCity] = useState("");

<Dropdown
  label="City"
  options={cities}
  value={city}
  onChange={(next) => setCity(next as string)}
  placeholder="Choose your city"
  helperText="The city where the car is driven most."
/>`,
      render: () => <CityPicker />,
    },
    {
      id: "multi",
      title: "Pick several",
      note: "The list stays open while people tick options. The field shows the first two and counts the rest.",
      fill: true,
      code: `const addOnChoices = [
  { value: "zero-dep", label: "Zero depreciation" },
  { value: "engine", label: "Engine protection" },
  { value: "roadside", label: "Roadside assistance" },
  { value: "consumables", label: "Consumables cover" },
  { value: "key", label: "Key replacement" },
];

const [addOns, setAddOns] = useState<string[]>(["zero-dep"]);

<Dropdown
  variant="multi"
  label="Add-ons"
  options={addOnChoices}
  value={addOns}
  onChange={(next) => setAddOns(next as string[])}
  placeholder="Choose add-ons"
/>`,
      render: () => <AddOnPicker />,
    },
    {
      id: "error",
      title: "Required, with an error",
      note: "errorText turns the field red and says how to fix it. It goes away once something is picked.",
      fill: true,
      code: `const relations = [
  { value: "spouse", label: "Spouse" },
  { value: "child", label: "Son or daughter" },
  { value: "parent", label: "Father or mother" },
  { value: "sibling", label: "Brother or sister" },
];

const [relation, setRelation] = useState("");

<Dropdown
  label="Nominee's relationship to you"
  required
  options={relations}
  value={relation}
  onChange={(next) => setRelation(next as string)}
  errorText={relation === "" ? "Choose how the nominee is related to you." : undefined}
/>`,
      render: () => <NomineeRelation />,
    },
  ],

  when: [
    "Picking one from a list of about six or more, like a city or a car maker.",
    "Picking several from a long list, with the multi variant.",
    "When space is tight and the options don't all need to be seen at once.",
  ],
  notFor: [
    "Five options or fewer: show them all, with chips or a radio group.",
    "A yes or no answer: use a toggle group.",
    "A very long list people would rather search, like every car model: use a text input with inputType=\"search\".",
  ],
  choose: [
    "single closes after one pick. multi stays open and shows a tick box on every row.",
    "md (48 high) is the default and is the same height as a Text input, so the two line up in a form.",
  ],
  pairs: [
    ["Write the label as the thing being chosen: “City”, “Fuel type”.", "Repeat the label in the placeholder."],
    ["Put the most likely options first, or sort them A to Z.", "List options in whatever order the data came in."],
    ["Use errorText to say how to fix it: “Choose your city.”", "Show a red border with no message."],
    ["Start with nothing picked unless you already know the answer.", "Pick the first option for people and hope they notice."],
  ],
  a11y: [
    "The label is read out as the name of the field and of the list.",
    "With the keyboard: Enter, Space or an arrow key opens the list, arrows move, Enter or Space picks, and Escape closes.",
    "On phones and touch screens the list opens as a sheet from the bottom of the screen.",
    "The error message is announced as soon as it appears.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "label", choices: ["text"], fallback: "–", note: "Required." },
    { prop: "options", choices: ["a list of { value, label, disabled }"], fallback: "–", note: "Required. disabled is optional and greys out one row." },
    { prop: "value", choices: ["text (single)", "a list of text (multi)"], fallback: "–", note: "Required. Use \"\" or [] for nothing picked." },
    { prop: "onChange", choices: ["a function that receives the new value"], fallback: "–", note: "Required." },
    { prop: "variant", choices: ["single", "multi"], fallback: "single" },
    { prop: "size", choices: ["sm", "md", "lg"], fallback: "md" },
    { prop: "placeholder", choices: ["text"], fallback: "Select option" },
    { prop: "helperText", choices: ["text"], fallback: "–", note: "Hidden while errorText shows." },
    { prop: "errorText", choices: ["text"], fallback: "–", note: "Also turns the field red." },
    { prop: "error", choices: ["true", "false"], fallback: "false", note: "The red state without a message." },
    { prop: "success", choices: ["true", "false"], fallback: "false", note: "Turns helperText green." },
    { prop: "required", choices: ["true", "false"], fallback: "false", note: "Adds a star after the label." },
    { prop: "disabled", choices: ["true", "false"], fallback: "false" },
    { prop: "defaultOpen", choices: ["true", "false"], fallback: "false", note: "Opens the list when it first appears." },
  ],
  compose: [
    "The dropdown does not remember what was picked. Keep the value in state and pass it back.",
    "onChange gives text for single and a list for multi. In TypeScript, say which: (next) => setCity(next as string).",
    "Use \"\" for nothing picked in single, and [] in multi.",
    "Use the same size as the Text inputs around it.",
  ],
};
