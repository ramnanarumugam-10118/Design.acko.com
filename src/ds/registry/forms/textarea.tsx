import type { TextareaSize } from "@acko/textarea";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";
import { CancelReason, DamageNote, TextareaPlay, TextareaPreview, TextareaStates } from "./demos/textarea";

const IMPORT = `import { Textarea } from "@acko/textarea";`;

export const textarea: ComponentDoc = {
  slug: "textarea",
  name: "Textarea",
  tag: "Textarea",
  pkg: "@acko/textarea",
  category: "forms",
  summary: "Lets someone type a longer answer over several lines.",
  keywords: "multiline text box long answer message description notes comment feedback details describe",
  fit: "tall",
  preview: () => <TextareaPreview />,

  playground: {
    fill: true,
    controls: [
      { kind: "choice", id: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
      { kind: "text", id: "label", label: "Label", initial: "What happened?" },
      { kind: "text", id: "helperText", label: "Help text", initial: "Say where and when it happened." },
      { kind: "text", id: "errorText", label: "Error message", initial: "" },
      { kind: "bool", id: "showCount", label: "Count the characters (limit 500)", initial: false },
      { kind: "bool", id: "disabled", label: "Disabled", initial: false },
    ],
    render: (v) => (
      <TextareaPlay
        size={v.size as TextareaSize}
        label={String(v.label) || "What happened?"}
        helperText={String(v.helperText)}
        errorText={String(v.errorText)}
        showCount={v.showCount === true}
        disabled={v.disabled === true}
      />
    ),
    code: (v) =>
      `${IMPORT}\n\n` +
      jsx(
        "Textarea",
        {
          label: String(v.label) || "What happened?",
          size: v.size,
          helperText: v.helperText,
          errorText: v.errorText,
          maxLength: v.showCount === true ? "{500}" : undefined,
          showCount: v.showCount,
          disabled: v.disabled,
        },
        undefined,
        { size: "md", showCount: false, disabled: false },
      ),
  },

  examples: [
    {
      id: "count",
      title: "With a character count",
      note: "The count only shows when maxLength is set. It sits inside the field, at the bottom right.",
      fill: true,
      code: `<Textarea
  label="Describe the damage"
  placeholder="For example: the rear bumper is dented and the left tail light is broken."
  helperText="Say which parts are damaged. Photos come next."
  maxLength={500}
  showCount
/>`,
      render: () => <DamageNote />,
    },
    {
      id: "error",
      title: "Required, with an error",
      note: "Click into the field and away again without typing. The error goes once something is typed.",
      fill: true,
      code: `const [reason, setReason] = useState("");
const [left, setLeft] = useState(false);

<Textarea
  label="Why are you cancelling?"
  required
  value={reason}
  onChange={(event) => setReason(event.target.value)}
  onBlur={() => setLeft(true)}
  errorText={left && reason.trim() === "" ? "Tell us why you're cancelling." : undefined}
/>`,
      render: () => <CancelReason />,
    },
    {
      id: "states",
      title: "Success and disabled",
      note: "success turns the help text green. Both of these use the small size, 120 high.",
      fill: true,
      code: `<Textarea
  size="sm"
  label="Note for the garage"
  defaultValue="Please call before you come to pick up the car."
  success
  helperText="Saved."
/>
<Textarea
  size="sm"
  label="Claim summary"
  defaultValue="Rear bumper dented in a parking area on 12 January."
  disabled
/>`,
      render: () => <TextareaStates />,
    },
  ],

  when: [
    "Answers longer than a few words: describing an accident, a note for the garage, feedback.",
    "When you can't tell in advance how much someone will write.",
  ],
  notFor: [
    "One-line answers, like a name or a number: use Text input.",
    "Answers you could offer as options: use chips, a radio group or a dropdown. Picking is quicker than typing.",
  ],
  choose: [
    "The height comes from size: sm is 120 high, md is 140 and lg is 160. Longer text scrolls inside the field.",
    "When there is a limit, set maxLength and showCount together so people can see how much room is left.",
  ],
  pairs: [
    ["Ask one clear question in the label: “What happened?”", "Use a vague label like “Details” or “Comments”."],
    ["Give an example in the placeholder or the help text.", "Leave people unsure what to write, or how much."],
    ["Show the limit from the start with showCount.", "Stop the typing at the limit with no warning."],
    ["Keep it optional unless you truly need the answer.", "Make a long written answer the only way forward."],
  ],
  a11y: [
    "The label is tied to the field: screen readers read it, and tapping it puts the cursor in the field.",
    "An error is announced as soon as it appears, and the field is marked as wrong for screen readers.",
    "Help text and the character count are read out with the field.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "label", choices: ["text"], fallback: "–", note: "Shown above the field." },
    { prop: "size", choices: ["sm", "md", "lg"], fallback: "md", note: "Sets the height: 120, 140 or 160." },
    { prop: "placeholder", choices: ["text"], fallback: "–" },
    { prop: "value", choices: ["text"], fallback: "–", note: "Use it with onChange when you keep the text in state. defaultValue sets a starting value." },
    { prop: "onChange", choices: ["a function that receives the change event"], fallback: "–", note: "Read the text from event.target.value." },
    { prop: "helperText", choices: ["text"], fallback: "–", note: "Hidden while errorText shows." },
    { prop: "errorText", choices: ["text"], fallback: "–", note: "Also turns the field red." },
    { prop: "error", choices: ["true", "false"], fallback: "false", note: "The red state without a message." },
    { prop: "success", choices: ["true", "false"], fallback: "false", note: "Turns helperText green." },
    { prop: "required", choices: ["true", "false"], fallback: "false", note: "Adds a star after the label." },
    { prop: "maxLength", choices: ["a number"], fallback: "–" },
    { prop: "showCount", choices: ["true", "false"], fallback: "false", note: "Needs maxLength." },
    { prop: "disabled", choices: ["true", "false"], fallback: "false" },
  ],
  propsNote: "Textarea also takes the usual textarea attributes, such as defaultValue and name.",
  compose: [
    "Pass the label, help and error as props. Don't build them around the field yourself.",
    "rows and cols are not accepted. Pick a size.",
    "The field fills the width of whatever holds it. Put fields inside a Card, not straight on the page background.",
  ],
};
