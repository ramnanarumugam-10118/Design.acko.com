import type { SliderSize } from "@acko/slider";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";
import { CoverAmount, PolicyYears, SliderPlay, SliderPreview, SliderSizes } from "./demos/slider";

const IMPORT = `import { Slider } from "@acko/slider";`;

export const slider: ComponentDoc = {
  slug: "slider",
  name: "Slider",
  tag: "Slider",
  pkg: "@acko/slider",
  category: "forms",
  summary: "Lets someone drag a handle to choose a number between a lowest and a highest value.",
  keywords: "range drag slide amount cover sum insured value number scale adjust handle track",
  preview: () => <SliderPreview />,

  playground: {
    fill: true,
    controls: [
      { kind: "choice", id: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
      { kind: "choice", id: "step", label: "Step", options: ["1", "5"], initial: "5" },
      { kind: "bool", id: "showValue", label: "Show the number", initial: true },
      { kind: "bool", id: "showTicks", label: "Show a dot at each step", initial: false },
      { kind: "bool", id: "disabled", label: "Disabled", initial: false },
    ],
    render: (v) => (
      <SliderPlay size={v.size as SliderSize} step={v.step === "1" ? 1 : 5} showValue={v.showValue === true} showTicks={v.showTicks === true} disabled={v.disabled === true} />
    ),
    code: (v) =>
      `import { useState } from "react";\n${IMPORT}\n\nconst [cover, setCover] = useState(10);\n\n` +
      jsx(
        "Slider",
        {
          "aria-label": "Cover amount in lakh rupees",
          value: "{cover}",
          onChange: "{setCover}",
          min: "{5}",
          max: "{50}",
          step: v.step === "1" ? undefined : "{5}",
          size: v.size,
          showValue: v.showValue,
          showTicks: v.showTicks,
          disabled: v.disabled,
        },
        undefined,
        { size: "md", showValue: false, showTicks: false, disabled: false },
      ),
  },

  examples: [
    {
      id: "labelled",
      title: "With a label, the value and both ends",
      note: "showValue prints only the bare number. To show ₹ or a unit, write the value yourself.",
      fill: true,
      code: `const [cover, setCover] = useState(10);

<Label id="health-cover-label">Health cover</Label>
<Typography textStyle="heading-md">₹{cover} lakh</Typography>
<Slider aria-labelledby="health-cover-label" value={cover} onChange={setCover} min={5} max={50} step={5} />
<div className="flex justify-between">
  <Typography textStyle="helper-sm-regular" color="secondary">₹5 lakh</Typography>
  <Typography textStyle="helper-sm-regular" color="secondary">₹50 lakh</Typography>
</div>`,
      render: () => <CoverAmount />,
    },
    {
      id: "ticks",
      title: "With each step marked",
      note: "showTicks puts a dot at every step. It works best with about ten steps or fewer.",
      fill: true,
      code: `const [years, setYears] = useState(1);

<Slider aria-label="Years of cover" value={years} onChange={setYears} min={1} max={5} showTicks showValue />`,
      render: () => <PolicyYears />,
    },
    {
      id: "sizes",
      title: "Sizes",
      note: "The handle is 20, 24 or 28 wide.",
      fill: true,
      code: `const [value, setValue] = useState(40);

<Slider size="sm" aria-label="Small slider" value={value} onChange={setValue} />
<Slider size="md" aria-label="Medium slider" value={value} onChange={setValue} />
<Slider size="lg" aria-label="Large slider" value={value} onChange={setValue} />`,
      render: () => <SliderSizes />,
    },
  ],

  when: [
    "Choosing a rough amount within a range, where sliding and watching the result helps: a cover amount, the value of a car.",
    "When there is a clear lowest and highest value.",
    "When something else updates as the handle moves, like the price.",
  ],
  notFor: [
    "An exact number, like a mobile number or an amount to the rupee: use Text input.",
    "A handful of fixed choices: use chips or a radio group.",
    "Showing progress that people can't change: use Progress.",
  ],
  choose: [
    "Set step so every stop is a sensible value: ₹5 lakh at a time, not ₹1.",
    "Turn on showTicks only when there are about ten steps or fewer.",
    "md is the default. lg has the biggest handle, which helps on a phone.",
  ],
  pairs: [
    ["Show the current value, with its unit, close to the slider.", "Make people guess the number from where the handle sits."],
    ["Say what the lowest and highest values are.", "Leave the two ends of the track unexplained."],
    ["Update the price or result as the handle moves.", "Wait for a separate “Apply” press before showing what changed."],
    ["Offer a text field too when the exact number matters.", "Force people to drag until they land on one precise value."],
  ],
  a11y: [
    "The slider has no name of its own. Pass aria-label, or aria-labelledby pointing at a visible label.",
    "Arrow keys move one step. Page Up and Page Down move a tenth of the range. Home and End jump to the lowest and highest value.",
    "Screen readers read the bare number, with no unit. Put the unit in the name: “Cover amount in lakh rupees”.",
    "Keyboard focus shows a soft ring around the handle.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "value", choices: ["a number"], fallback: "–", note: "Required." },
    { prop: "onChange", choices: ["a function that receives the new number"], fallback: "–", note: "Required." },
    { prop: "min", choices: ["a number"], fallback: "0" },
    { prop: "max", choices: ["a number"], fallback: "100" },
    { prop: "step", choices: ["a number"], fallback: "1", note: "How far the handle moves each time." },
    { prop: "size", choices: ["sm", "md", "lg"], fallback: "md" },
    { prop: "showValue", choices: ["true", "false"], fallback: "false", note: "Prints the bare number under the track, on the right." },
    { prop: "showTicks", choices: ["true", "false"], fallback: "false", note: "Puts a dot under the track at every step." },
    { prop: "disabled", choices: ["true", "false"], fallback: "false" },
    { prop: "aria-label", choices: ["text"], fallback: "–", note: "The spoken name. Needed unless aria-labelledby is set." },
    { prop: "aria-labelledby", choices: ["the id of a visible label"], fallback: "–" },
  ],
  compose: [
    "Keep the number in state and pass it back: value and onChange.",
    "The slider fills the width of whatever holds it. Give that a width.",
    "For ₹ or a unit, leave showValue off and show your own text.",
    "Pair it with a Label: give the Label an id and pass that id as aria-labelledby.",
  ],
};
