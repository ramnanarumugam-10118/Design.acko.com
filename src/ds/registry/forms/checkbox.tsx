import { Checkbox } from "@acko/checkbox";
import type { CheckboxSize } from "@acko/checkbox";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";
import { AddOns, CheckboxPlay, ConfirmDetails, SelectAll, Sizes } from "./demos/checkbox";

const IMPORT = `import { Checkbox } from "@acko/checkbox";`;
const noop = () => {};

export const checkbox: ComponentDoc = {
  slug: "checkbox",
  name: "Checkbox",
  tag: "Checkbox",
  pkg: "@acko/checkbox",
  category: "forms",
  summary: "Lets someone tick one or more options, or agree to something.",
  keywords: "tick check box select multiple several agree confirm terms consent add-ons opt in select all",
  preview: () => <Checkbox label="Zero depreciation" checked onChange={noop} />,

  playground: {
    controls: [
      { kind: "choice", id: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
      { kind: "text", id: "label", label: "Label", initial: "Zero depreciation" },
      { kind: "text", id: "description", label: "Description", initial: "Get the full cost of new parts in a claim." },
      { kind: "bool", id: "indeterminate", label: "Partly ticked (dash)", initial: false },
      { kind: "bool", id: "error", label: "Error", initial: false },
      { kind: "bool", id: "disabled", label: "Disabled", initial: false },
    ],
    render: (v) => (
      <CheckboxPlay
        size={v.size as CheckboxSize}
        label={String(v.label) || "Zero depreciation"}
        description={String(v.description)}
        indeterminate={v.indeterminate === true}
        error={v.error === true}
        disabled={v.disabled === true}
      />
    ),
    code: (v) =>
      `import { useState } from "react";\n${IMPORT}\n\nconst [checked, setChecked] = useState(false);\n\n` +
      jsx(
        "Checkbox",
        {
          size: v.size,
          label: String(v.label) || "Zero depreciation",
          description: v.description,
          checked: "{checked}",
          onChange: "{setChecked}",
          indeterminate: v.indeterminate,
          error: v.error,
          disabled: v.disabled,
        },
        undefined,
        { size: "md", indeterminate: false, error: false, disabled: false },
      ),
  },

  examples: [
    {
      id: "add-ons",
      title: "Pick any number",
      note: "Add a description when an option needs a line of explanation.",
      code: `const [zeroDep, setZeroDep] = useState(true);
const [engine, setEngine] = useState(false);
const [roadside, setRoadside] = useState(false);

<Checkbox
  label="Zero depreciation"
  description="Get the full cost of new parts, with nothing taken off for wear."
  checked={zeroDep}
  onChange={setZeroDep}
/>
<Checkbox
  label="Engine protection"
  description="Covers engine damage from flooding or an oil leak."
  checked={engine}
  onChange={setEngine}
/>
<Checkbox
  label="Roadside assistance"
  description="Towing, a flat tyre or a dead battery, any time of day."
  checked={roadside}
  onChange={setRoadside}
/>`,
      render: () => <AddOns />,
    },
    {
      id: "select-all",
      title: "Select all",
      note: "The top box shows a dash when only some of the boxes below it are ticked.",
      code: `const [members, setMembers] = useState({ ramesh: true, priya: false, aarav: false });
const count = Object.values(members).filter(Boolean).length;
const all = count === 3;

<Checkbox
  label="Everyone in the family"
  checked={all}
  indeterminate={count > 0 && !all}
  onChange={(next) => setMembers({ ramesh: next, priya: next, aarav: next })}
/>
<Checkbox label="Ramesh Iyer" checked={members.ramesh} onChange={(next) => setMembers({ ...members, ramesh: next })} />
<Checkbox label="Priya Iyer" checked={members.priya} onChange={(next) => setMembers({ ...members, priya: next })} />
<Checkbox label="Aarav Iyer" checked={members.aarav} onChange={(next) => setMembers({ ...members, aarav: next })} />`,
      render: () => <SelectAll />,
    },
    {
      id: "error",
      title: "With an error",
      note: "The checkbox has no message of its own. Put a short line under it that says what to do.",
      code: `const [agreed, setAgreed] = useState(false);
const [tried, setTried] = useState(false);
const missing = tried && !agreed;

<Checkbox label="I confirm these details are correct" checked={agreed} onChange={setAgreed} error={missing} />
{missing && (
  <Typography textStyle="helper-sm-regular" color="error" role="alert">
    Tick the box to continue.
  </Typography>
)}
<Button onClick={() => setTried(true)}>Continue to payment</Button>`,
      render: () => <ConfirmDetails />,
    },
    {
      id: "sizes",
      title: "Sizes",
      note: "The box is 16, 20 or 24 wide. The label grows with it.",
      code: `const [on, setOn] = useState(true);

<Checkbox size="sm" label="Personal accident cover" checked={on} onChange={setOn} />
<Checkbox size="md" label="Personal accident cover" checked={on} onChange={setOn} />
<Checkbox size="lg" label="Personal accident cover" checked={on} onChange={setOn} />`,
      render: () => <Sizes />,
    },
  ],

  when: [
    "Picking any number of options from a list, like add-ons.",
    "Agreeing to something before moving on, like confirming your details are correct.",
    "A “select all” row above a list. It shows a dash when only some are ticked.",
  ],
  notFor: [
    "Picking only one option: use a radio group.",
    "A setting that takes effect straight away, like auto-renew: use a switch.",
    "A row of quick filters: use chips.",
  ],
  choose: [
    "Add a description when the option needs explaining, like what an add-on covers.",
    "md is the default. Use lg when the checkbox is the main thing on a phone screen, and sm in dense lists.",
  ],
  pairs: [
    ["Write the label as the thing being chosen: “Engine protection”.", "Write it as a negative, like “Don't send me updates”. Ticking “don't” confuses people."],
    ["Leave boxes unticked unless the person already chose the option.", "Tick paid add-ons in advance."],
    ["Show the error state with a short line below that says what to do.", "Turn the box red and leave people to guess why."],
    ["Use the label prop, so tapping the words ticks the box too.", "Put a bare box next to a separate piece of text."],
  ],
  a11y: [
    "It is a real checkbox underneath, so Space ticks it and screen readers say whether it is ticked.",
    "The description is read out after the label.",
    "The partly ticked state is announced as “mixed”.",
    "The label prop is the only way to give the box a spoken name. Always pass it.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "label", choices: ["text"], fallback: "–" },
    { prop: "description", choices: ["text"], fallback: "–", note: "A second line under the label." },
    { prop: "checked", choices: ["true", "false"], fallback: "–", note: "Required." },
    { prop: "onChange", choices: ["a function that receives true or false"], fallback: "–", note: "Required." },
    { prop: "indeterminate", choices: ["true", "false"], fallback: "false", note: "Shows a dash. Use it on a “select all” box." },
    { prop: "size", choices: ["sm", "md", "lg"], fallback: "md" },
    { prop: "error", choices: ["true", "false"], fallback: "false", note: "Red border while unticked. A ticked box looks the same as usual." },
    { prop: "disabled", choices: ["true", "false"], fallback: "false" },
  ],
  compose: [
    "The checkbox does not remember its own state. Keep checked in state and update it in onChange.",
    "Stack a list of checkboxes in one column so the boxes line up.",
    "There is no errorText. Put the message in a Typography line with color=\"error\" below the box.",
    "For a group, put a heading above it that asks the question.",
  ],
};
