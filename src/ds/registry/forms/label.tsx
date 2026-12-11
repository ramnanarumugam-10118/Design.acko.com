import { Label } from "@acko/label";
import type { LabelSize } from "@acko/label";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";
import { LabelledSlider, PincodeField } from "./demos/label";

const IMPORT = `import { Label } from "@acko/label";`;

export const label: ComponentDoc = {
  slug: "label",
  name: "Label",
  tag: "Label",
  pkg: "@acko/label",
  category: "forms",
  summary: "Names a field, so people know what to type or choose.",
  keywords: "field name caption title question required star asterisk htmlfor",
  preview: () => <Label required>Mobile number</Label>,

  playground: {
    controls: [
      { kind: "text", id: "text", label: "Text", initial: "Mobile number" },
      { kind: "choice", id: "size", label: "Size", options: ["sm", "md"], initial: "md" },
      { kind: "bool", id: "required", label: "Required", initial: false },
      { kind: "bool", id: "disabled", label: "Disabled", initial: false },
    ],
    render: (v) => (
      <Label size={v.size as LabelSize} required={v.required === true} disabled={v.disabled === true}>
        {String(v.text) || "Mobile number"}
      </Label>
    ),
    code: (v) =>
      `${IMPORT}\n\n` +
      jsx("Label", { size: v.size, required: v.required, disabled: v.disabled }, String(v.text) || "Mobile number", { size: "md", required: false, disabled: false }),
  },

  examples: [
    {
      id: "linked",
      title: "Linked to a field",
      note: "htmlFor matches the input's id. Tap the label and the cursor lands in the field.",
      fill: true,
      code: `<Label htmlFor="pincode">Pincode</Label>
<InputGroup>
  <input id="pincode" inputMode="numeric" maxLength={6} placeholder="560001" />
</InputGroup>`,
      render: () => <PincodeField />,
    },
    {
      id: "slider",
      title: "Naming a control that isn't a field",
      note: "A slider can't use htmlFor. Give the label an id and point the slider's aria-labelledby at it.",
      fill: true,
      code: `const [years, setYears] = useState(3);

<Label id="car-age-label">Age of your car, in years</Label>
<Slider aria-labelledby="car-age-label" value={years} onChange={setYears} min={0} max={15} showValue />`,
      render: () => <LabelledSlider />,
    },
    {
      id: "states",
      title: "Required, disabled and small",
      note: "required adds a star. disabled greys the text. sm is for dense screens.",
      code: `<Label required>Nominee's full name</Label>
<Label disabled>Policy number</Label>
<Label size="sm">Garage pincode</Label>`,
      render: () => (
        <>
          <Label required>Nominee's full name</Label>
          <Label disabled>Policy number</Label>
          <Label size="sm">Garage pincode</Label>
        </>
      ),
    },
  ],

  when: [
    "Above a control that has no label of its own: an input group, a slider, a toggle group, a plain HTML input.",
    "Showing that a field must be filled in, with the required star.",
  ],
  notFor: [
    "Text input, Textarea, Dropdown, Checkbox, Radio group and Switch: they have a label prop. Use that.",
    "Headings and body text: use Typography.",
    "Help or error text under a field: use the field's helperText and errorText.",
  ],
  choose: ["md is the default. Use sm on dense screens like tables and filters."],
  pairs: [
    ["Say what the field is in a few words: “Mobile number”.", "Write an instruction: “Please enter your mobile number below”."],
    ["Link it to the field with htmlFor.", "Leave it as loose text that happens to sit above the field."],
    ["Use sentence case, with no colon at the end.", "Write “MOBILE NUMBER:”."],
    ["Use required to add the star.", "Type a star into the label text by hand."],
  ],
  a11y: [
    "It is a real label. With htmlFor set to the field's id, screen readers read it when the field is focused, and tapping it focuses the field.",
    "The required star is hidden from screen readers. Set required on the field itself as well.",
    "For a control that isn't an input, like a slider, give the Label an id and point the control's aria-labelledby at it.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "children", choices: ["text"], fallback: "–", note: "Required." },
    { prop: "htmlFor", choices: ["the id of the field"], fallback: "–" },
    { prop: "size", choices: ["sm", "md"], fallback: "md" },
    { prop: "required", choices: ["true", "false"], fallback: "false", note: "Adds a star after the text." },
    { prop: "disabled", choices: ["true", "false"], fallback: "false", note: "Greys the text. It does not disable the field." },
  ],
  compose: [
    "The label goes above the control. FormItem puts 8 between them, so use the same gap when you stack them yourself.",
    "Don't add a Label to a component that already takes a label prop, or the name shows twice.",
    "disabled only changes the colour. Disable the field separately.",
  ],
};
