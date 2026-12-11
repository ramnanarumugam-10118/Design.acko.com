import type { AckoTextInputType, TextInputSize } from "@acko/text-input";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";
import { EmailField, Extras, Formats, States, TextInputPlay, TextInputPreview } from "./demos/text-input";

const IMPORT = `import { TextInput } from "@acko/text-input";`;

export const textInput: ComponentDoc = {
  slug: "text-input",
  name: "Text input",
  tag: "TextInput",
  pkg: "@acko/text-input",
  category: "forms",
  summary: "Lets someone type a short answer on one line, like a name or a mobile number.",
  keywords: "field text box type name email phone mobile number pincode pan aadhaar registration car number search password currency amount",
  preview: () => <TextInputPreview />,

  playground: {
    fill: true,
    controls: [
      { kind: "choice", id: "inputType", label: "Type", options: ["text", "name", "phone", "email", "pincode", "registrationNumber", "password"], initial: "text" },
      { kind: "choice", id: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
      { kind: "text", id: "label", label: "Label", initial: "Full name" },
      { kind: "text", id: "helperText", label: "Help text", initial: "As on your PAN card." },
      { kind: "text", id: "errorText", label: "Error message", initial: "" },
      { kind: "bool", id: "disabled", label: "Disabled", initial: false },
    ],
    render: (v) => (
      <TextInputPlay
        key={String(v.inputType)}
        inputType={v.inputType as AckoTextInputType}
        size={v.size as TextInputSize}
        label={String(v.label) || "Full name"}
        helperText={String(v.helperText)}
        errorText={String(v.errorText)}
        disabled={v.disabled === true}
      />
    ),
    code: (v) =>
      `${IMPORT}\n\n` +
      jsx(
        "TextInput",
        { label: String(v.label) || "Full name", inputType: v.inputType, size: v.size, helperText: v.helperText, errorText: v.errorText, disabled: v.disabled },
        undefined,
        { inputType: "text", size: "md", disabled: false },
      ),
  },

  examples: [
    {
      id: "types",
      title: "Types that tidy up what is typed",
      note: "Each type brings up the right keyboard on a phone. Try letters in the mobile number, or small letters in the car number.",
      fill: true,
      code: `<TextInput label="Mobile number" inputType="phone" />
<TextInput label="Car number" inputType="registrationNumber" placeholder="KA 01 AB 1234" />
<TextInput label="PAN" inputType="pan" placeholder="ABCDE1234F" />
<TextInput label="Pincode" inputType="pincode" showCount />`,
      render: () => <Formats />,
    },
    {
      id: "help-and-error",
      title: "Help text and an error",
      note: "Type something without an @ and click away. The error takes the place of the help text.",
      fill: true,
      code: `const [email, setEmail] = useState("");
const [left, setLeft] = useState(false);
const wrong = left && !email.includes("@");

<TextInput
  label="Email"
  inputType="email"
  required
  onChange={(event) => setEmail(event.target.value)}
  onBlur={() => setLeft(true)}
  helperText="We'll send your policy here."
  errorText={wrong ? "Enter an email address, like name@example.com." : undefined}
/>`,
      render: () => <EmailField />,
    },
    {
      id: "extras",
      title: "A symbol, a unit or an icon",
      note: "prefix and suffix hold text that can't be edited. Icons come from @acko/icons and the field sizes them.",
      fill: true,
      code: `<TextInput label="Value of your car" inputType="currency" prefix="₹" placeholder="500000" />
<TextInput label="Weight of your bag" inputType="number" suffix="kg" placeholder="15" />
<TextInput label="Find a garage" inputType="search" leftIcon={<Magnifier />} placeholder="Area or pincode" />`,
      render: () => <Extras />,
    },
    {
      id: "states",
      title: "Success, read-only and disabled",
      note: "Read-only shows a value that can't be edited and keeps the normal look. Disabled greys the whole field out.",
      fill: true,
      code: `<TextInput label="Coupon code" defaultValue="ACKO500" success helperText="Code applied. You save ₹500." />
<TextInput label="Policy number" defaultValue="DCAR10098765432" readOnly helperText="You can't change this." />
<TextInput label="Registered owner" defaultValue="Priya Sharma" disabled />`,
      render: () => <States />,
    },
  ],

  when: [
    "A short answer on one line: a name, an email, a mobile number, a car number.",
    "Numbers with a fixed shape, like a pincode, PAN or Aadhaar number. Pick the matching inputType.",
    "A search box, with inputType=\"search\".",
  ],
  notFor: [
    "Longer answers, like describing an accident: use Textarea.",
    "Picking from known options: use chips, a radio group or a dropdown. Picking is quicker than typing.",
    "A date or a one-time code: use DateInput or OTP input.",
  ],
  choose: [
    "Set inputType whenever one fits. It picks the phone keyboard, lets the phone fill the answer in, and sets the length.",
    "md (48 high) is the default. Use lg (56) for the one main field on a phone screen. Keep sm (40) for dense desktop tools: its text is 14, and iPhones zoom the page in on text that small.",
    "Use helperText for a hint that should stay visible. A placeholder disappears as soon as someone types.",
  ],
  pairs: [
    ["Keep the label above the field at all times.", "Use the placeholder as the label."],
    ["Write errors that say how to fix it: “Enter a 10-digit mobile number.”", "Write “Invalid input”."],
    ["Accept what people naturally type, and let the field tidy it.", "Reject “ka01ab1234” because it isn't in capitals."],
    ["Use prefix for ₹ and suffix for a unit like kg.", "Ask people to type the symbol or the unit themselves."],
  ],
  a11y: [
    "The label is tied to the field: screen readers read it, and tapping it puts the cursor in the field.",
    "An error is announced as soon as it appears, and the field is marked as wrong for screen readers.",
    "Help text and the character count are read out with the field.",
    "Icons are decoration and are not read out. Don't rely on an icon alone to say what the field is for.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "label", choices: ["text"], fallback: "–", note: "Shown above the field." },
    {
      prop: "inputType",
      choices: ["text", "name", "email", "phone", "number", "decimal", "currency", "url", "search", "password", "newPassword", "pincode", "aadhaar", "pan", "registrationNumber"],
      fallback: "text",
      note: "phone adds +91. registrationNumber adds the IND badge. password adds a show and hide button.",
    },
    { prop: "size", choices: ["sm", "md", "lg"], fallback: "md" },
    { prop: "placeholder", choices: ["text"], fallback: "–" },
    { prop: "value", choices: ["text"], fallback: "–", note: "Use it with onChange when you keep the text in state. defaultValue sets a starting value." },
    { prop: "onChange", choices: ["a function that receives the change event"], fallback: "–", note: "Read the text from event.target.value." },
    { prop: "helperText", choices: ["text"], fallback: "–", note: "Hidden while errorText shows." },
    { prop: "errorText", choices: ["text"], fallback: "–", note: "Also turns the field red." },
    { prop: "error", choices: ["true", "false"], fallback: "false", note: "The red state without a message." },
    { prop: "success", choices: ["true", "false"], fallback: "false", note: "Shows a tick and turns helperText green." },
    { prop: "successIcon", choices: ["an icon from @acko/icons"], fallback: "a tick", note: "Shown when success is on." },
    { prop: "required", choices: ["true", "false"], fallback: "false", note: "Adds a star after the label." },
    { prop: "prefix", choices: ["text"], fallback: "–", note: "Fixed text before the value, like ₹." },
    { prop: "suffix", choices: ["text"], fallback: "–", note: "Fixed text after the value, like kg." },
    { prop: "leftIcon", choices: ["an icon from @acko/icons"], fallback: "–" },
    { prop: "rightIcon", choices: ["an icon from @acko/icons"], fallback: "–" },
    { prop: "maxLength", choices: ["a number"], fallback: "–", note: "pincode, aadhaar, pan and registrationNumber set their own." },
    { prop: "showCount", choices: ["true", "false"], fallback: "false", note: "Shows how many characters are typed, out of maxLength." },
    { prop: "readOnly", choices: ["true", "false"], fallback: "false" },
    { prop: "disabled", choices: ["true", "false"], fallback: "false" },
  ],
  propsNote: "Text input also takes the usual input attributes, such as defaultValue, name and autoComplete.",
  compose: [
    "Pass the label, help and error as props. Don't build them around the field yourself.",
    "Icons go in leftIcon or rightIcon with no size class. The field sizes them.",
    "In 4.0.3 the tidying (digits only, capitals for PAN, gaps in a car number) only runs when value is left out. Read the text in onChange instead.",
    "The field fills the width of whatever holds it. Put fields inside a Card, not straight on the page background.",
  ],
};
