import type { InputGroupSize } from "@acko/input-group";
import type { ComponentDoc, Values } from "../../types";
import { CarValue, CouponCode, InputGroupPlay, InputGroupPreview, KmDriven } from "./demos/input-group";

const IMPORT = `import { InputGroup } from "@acko/input-group";`;

/** The playground code. Written by hand, because the prefix and suffix are whole tags. */
function playCode(v: Values): string {
  const size = String(v.size);
  const affix = (text: string) => `{<Typography as="span" textStyle="body-${size}-regular" color="secondary">${text}</Typography>}`;
  const props = [
    size !== "md" ? `size="${size}"` : "",
    v.prefix ? `prefix=${affix(String(v.prefix))}` : "",
    v.suffix ? `suffix=${affix(String(v.suffix))}` : "",
    v.error === true ? "error" : "",
    v.disabled === true ? "disabled" : "",
  ].filter(Boolean);
  const usesText = Boolean(v.prefix || v.suffix);
  const input = `<input id="premium-budget" inputMode="numeric" placeholder="5,000"${v.error === true ? " aria-invalid" : ""}${v.disabled === true ? " disabled" : ""} />`;
  return (
    `${IMPORT}\nimport { Label } from "@acko/label";${usesText ? `\nimport { Typography } from "@acko/typography";` : ""}\n\n` +
    `<Label htmlFor="premium-budget"${v.disabled === true ? " disabled" : ""}>Budget for your premium</Label>\n` +
    (props.length ? `<InputGroup\n  ${props.join("\n  ")}\n>` : `<InputGroup>`) +
    `\n  ${input}\n</InputGroup>`
  );
}

export const inputGroup: ComponentDoc = {
  slug: "input-group",
  name: "Input group",
  tag: "InputGroup",
  pkg: "@acko/input-group",
  category: "forms",
  summary: "Joins a field to a fixed piece before or after it, like ₹ or km, so they read as one.",
  keywords: "prefix suffix unit currency rupee attached joined field addon kg km percent coupon apply",
  preview: () => <InputGroupPreview />,

  playground: {
    fill: true,
    controls: [
      { kind: "choice", id: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
      { kind: "text", id: "prefix", label: "Before the field", initial: "₹" },
      { kind: "text", id: "suffix", label: "After the field", initial: "a year" },
      { kind: "bool", id: "error", label: "Error", initial: false },
      { kind: "bool", id: "disabled", label: "Disabled", initial: false },
    ],
    render: (v) => (
      <InputGroupPlay size={v.size as InputGroupSize} prefix={String(v.prefix)} suffix={String(v.suffix)} error={v.error === true} disabled={v.disabled === true} />
    ),
    code: playCode,
  },

  examples: [
    {
      id: "unit",
      title: "A unit after the number",
      note: "The group has no label of its own. Add a Label and link it to the input with htmlFor and id.",
      fill: true,
      code: `<Label htmlFor="km-driven">Kilometres driven so far</Label>
<InputGroup suffix={<Typography as="span" textStyle="body-md-regular" color="secondary">km</Typography>}>
  <input id="km-driven" inputMode="numeric" placeholder="24,500" />
</InputGroup>`,
      render: () => <KmDriven />,
    },
    {
      id: "action",
      title: "A small action on the end",
      note: "The suffix can hold a small button that acts on what was typed.",
      fill: true,
      code: `const [code, setCode] = useState("");
const [applied, setApplied] = useState(false);

<Label htmlFor="coupon-code">Coupon code</Label>
<InputGroup
  suffix={
    <Button variant="link" size="xs" onClick={() => setApplied(code.trim() !== "")}>
      Apply code
    </Button>
  }
>
  <input
    id="coupon-code"
    value={code}
    onChange={(event) => {
      setCode(event.target.value);
      setApplied(false);
    }}
    placeholder="Enter code"
  />
</InputGroup>
{applied && (
  <Typography textStyle="helper-sm-regular" color="success" role="status">
    Code applied. You save ₹500.
  </Typography>
)}`,
      render: () => <CouponCode />,
    },
    {
      id: "error",
      title: "With an error",
      note: "error only turns the border red. Show the message yourself, and tell screen readers with aria-invalid on the input.",
      fill: true,
      code: `const [value, setValue] = useState("50000");
const amount = Number(value);
const wrong = value !== "" && (amount < 100000 || amount > 5000000);

<Label htmlFor="car-value">Value of your car</Label>
<InputGroup
  error={wrong}
  prefix={<Typography as="span" textStyle="body-md-regular" color="secondary">₹</Typography>}
>
  <input
    id="car-value"
    inputMode="numeric"
    value={value}
    onChange={(event) => setValue(event.target.value.replace(/\\D/g, ""))}
    aria-invalid={wrong}
    aria-describedby="car-value-help"
  />
</InputGroup>
<Typography id="car-value-help" textStyle="helper-sm-regular" color={wrong ? "error" : "secondary"}>
  Enter a value between ₹1,00,000 and ₹50,00,000.
</Typography>`,
      render: () => <CarValue />,
    },
  ],

  when: [
    "A number that needs its unit beside it: ₹, km, kg, %.",
    "A field with a small action joined to it, like “Apply code”.",
    "Giving a plain HTML input or select the border and focus ring of a field.",
  ],
  notFor: [
    "An ordinary text field, even one with ₹ in front: use Text input. It has its own label, prefix, suffix and error message.",
    "A date: use DateInput from @acko/calendar.",
  ],
  choose: [
    "Reach for Text input first. Use Input group only when what goes inside is not a Text input.",
    "md is 44 high, sm is 36 and lg is 52. Text input is 40, 48 and 56, so don't put the two side by side in one row.",
  ],
  pairs: [
    ["Put a Label above it and link the two with htmlFor and the input's id.", "Rely on the prefix or the placeholder to say what the field is."],
    ["Keep the prefix and suffix to a symbol or one or two short words.", "Put a sentence of help in the suffix."],
    ["Set disabled on the group and on the input inside it.", "Disable only the group. The keyboard can still reach the input."],
    ["Show a message below when error is on.", "Leave a red border with no explanation."],
  ],
  a11y: [
    "The group has no name of its own. Add a Label and link it to the input, or give the input an aria-label.",
    "error only changes the border colour. Set aria-invalid on the input and show a message, so everyone is told.",
    "disabled greys the group out and blocks the mouse, but the Tab key can still reach the input. Disable the input too.",
    "Keyboard focus shows as a ring around the whole group.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "children", choices: ["one plain input or select"], fallback: "–", note: "Required." },
    { prop: "prefix", choices: ["text, an icon or a small control"], fallback: "–", note: "Shown before the field, with a thin line between." },
    { prop: "suffix", choices: ["text, an icon or a small control"], fallback: "–", note: "Shown after the field, with a thin line between." },
    { prop: "size", choices: ["sm", "md", "lg"], fallback: "md" },
    { prop: "error", choices: ["true", "false"], fallback: "false", note: "Red border only. There is no message." },
    { prop: "disabled", choices: ["true", "false"], fallback: "false", note: "Greys out the group. Disable the input inside as well." },
  ],
  compose: [
    "Put one plain input or select inside. The group removes its border and background so the two look like one field.",
    "Wrap prefix and suffix text in Typography, in a style that matches the size: body-sm-regular, body-md-regular or body-lg-regular.",
    "Stack the Label, the group and any message with 8 between them, the same gap FormItem uses.",
    "The group fills the width of whatever holds it.",
  ],
};
