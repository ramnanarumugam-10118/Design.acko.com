import type { RadioOrientation, RadioSize, RadioVariant } from "@acko/radio";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";
import { CarOwner, ClaimedBefore, ClaimWay, PlanType, RadioPlay, RadioPreview } from "./demos/radio-group";

const IMPORT = `import { RadioGroup } from "@acko/radio";`;

const OPTIONS_CODE = `const options = [
  { value: "cashless", label: "Cashless" },
  { value: "reimbursement", label: "Reimbursement" },
];`;

const CARD_OPTIONS_CODE = `const options = [
  { value: "cashless", label: "Cashless", description: "We pay the garage directly." },
  { value: "reimbursement", label: "Reimbursement", description: "You pay the garage, then we pay you back." },
];`;

export const radioGroup: ComponentDoc = {
  slug: "radio-group",
  name: "Radio group",
  tag: "RadioGroup",
  pkg: "@acko/radio",
  css: "radio",
  category: "forms",
  summary: "Lets someone pick exactly one option from a short list they can see all at once.",
  keywords: "radio single choice one option select pick plan claim type circle button yes no",
  preview: () => <RadioPreview />,

  playground: {
    controls: [
      { kind: "choice", id: "variant", label: "Variant", options: ["default", "card"], initial: "default" },
      { kind: "choice", id: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
      { kind: "choice", id: "orientation", label: "Direction", options: ["vertical", "horizontal"], initial: "vertical" },
      { kind: "text", id: "label", label: "Label", initial: "How do you want to claim?" },
      { kind: "bool", id: "error", label: "Error", initial: false },
      { kind: "bool", id: "disabled", label: "Disabled", initial: false },
    ],
    render: (v) => (
      <RadioPlay
        variant={v.variant as RadioVariant}
        size={v.size as RadioSize}
        orientation={v.orientation as RadioOrientation}
        label={String(v.label) || "How do you want to claim?"}
        error={v.error === true}
        disabled={v.disabled === true}
      />
    ),
    code: (v) =>
      `import { useState } from "react";\n${IMPORT}\n\n${v.variant === "card" ? CARD_OPTIONS_CODE : OPTIONS_CODE}\n\n` +
      `const [claim, setClaim] = useState("cashless");\n\n` +
      jsx(
        "RadioGroup",
        {
          variant: v.variant,
          size: v.size,
          orientation: v.orientation,
          label: String(v.label) || "How do you want to claim?",
          options: "{options}",
          value: "{claim}",
          onChange: "{setClaim}",
          error: v.error,
          disabled: v.disabled,
        },
        undefined,
        { variant: "default", size: "md", orientation: "vertical", error: false, disabled: false },
      ),
  },

  examples: [
    {
      id: "pick-one",
      title: "Pick one",
      note: "The label is the question. The options are the answers.",
      code: `const [claim, setClaim] = useState("cashless");

<RadioGroup
  label="How do you want to claim?"
  value={claim}
  onChange={setClaim}
  options={[
    { value: "cashless", label: "Cashless" },
    { value: "reimbursement", label: "Reimbursement" },
  ]}
/>`,
      render: () => <ClaimWay />,
    },
    {
      id: "card",
      title: "With a line of explanation",
      note: "The card variant adds a description under each option.",
      code: `const [plan, setPlan] = useState("comprehensive");

<RadioGroup
  variant="card"
  label="Choose a plan"
  value={plan}
  onChange={setPlan}
  options={[
    {
      value: "third-party",
      label: "Third-party",
      description: "Covers damage you cause to other people and their property.",
    },
    {
      value: "comprehensive",
      label: "Comprehensive",
      description: "Also covers damage to your own car, and theft.",
    },
  ]}
/>`,
      render: () => <PlanType />,
    },
    {
      id: "horizontal",
      title: "Side by side",
      note: "Use horizontal only for two or three very short options. value=\"\" starts with nothing picked.",
      code: `const [claimed, setClaimed] = useState("");

<RadioGroup
  orientation="horizontal"
  label="Did you make a claim last year?"
  value={claimed}
  onChange={setClaimed}
  options={[
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" },
  ]}
/>`,
      render: () => <ClaimedBefore />,
    },
    {
      id: "error",
      title: "With an error",
      note: "The group has no message of its own. Put a short line under it. Press the button without choosing to see it.",
      code: `const [owner, setOwner] = useState("");
const [tried, setTried] = useState(false);
const missing = tried && owner === "";

<RadioGroup
  label="Who owns the car?"
  value={owner}
  onChange={setOwner}
  error={missing}
  options={[
    { value: "me", label: "I do" },
    { value: "family", label: "Someone in my family" },
    { value: "company", label: "A company" },
  ]}
/>
{missing && (
  <Typography textStyle="helper-sm-regular" color="error" role="alert">
    Choose one to continue.
  </Typography>
)}
<Button onClick={() => setTried(true)}>Continue</Button>`,
      render: () => <CarOwner />,
    },
  ],

  when: [
    "Picking exactly one from two to about five options.",
    "When people should see and compare every option before choosing, like types of plan.",
    "Options that need a line of explanation each, with the card variant.",
  ],
  notFor: [
    "Picking more than one: use checkboxes.",
    "More than about five options: use a dropdown.",
    "A setting that is simply on or off: use a switch.",
  ],
  choose: [
    "default shows a circle and a label. card adds a description under each label.",
    "vertical is the default and is easier to read down. Use horizontal only for two or three very short options, like Yes and No.",
    "Start with nothing picked (value \"\") unless one answer is clearly the usual one.",
  ],
  pairs: [
    ["Write the group label as the question: “How do you want to claim?”", "Use a one-word label that leaves people guessing, like “Type”."],
    ["Put options in an order that makes sense: most common first, or smallest to largest.", "Change the order from screen to screen."],
    ["Keep each option to a few words and put the detail in description.", "Write a paragraph as the label."],
    ["Add a short message when error is on, saying what to do.", "Rely on the red circles alone."],
  ],
  a11y: [
    "Built on real radio buttons: Tab moves into the group and the arrow keys change the choice.",
    "The group label is read out as the name of the group.",
    "Each description is read out after its option's label.",
    "In the error state every option can still be picked, so the person can fix it.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "label", choices: ["text"], fallback: "–", note: "Required. Shown above the options." },
    { prop: "options", choices: ["a list of { value, label, description, disabled }"], fallback: "–", note: "Required. description and disabled are optional." },
    { prop: "value", choices: ["the value of the picked option"], fallback: "–", note: "Required. Use \"\" for nothing picked." },
    { prop: "onChange", choices: ["a function that receives the picked value"], fallback: "–", note: "Required." },
    { prop: "variant", choices: ["default", "card"], fallback: "default" },
    { prop: "size", choices: ["sm", "md", "lg"], fallback: "md" },
    { prop: "orientation", choices: ["vertical", "horizontal"], fallback: "vertical" },
    { prop: "error", choices: ["true", "false"], fallback: "false", note: "Red circles on the options that aren't picked." },
    { prop: "disabled", choices: ["true", "false"], fallback: "false", note: "Disables every option. To disable one, set disabled on that option." },
  ],
  compose: [
    "The package is @acko/radio and the component is RadioGroup. There is no single Radio on its own.",
    "Keep the picked value in state and pass it back: value and onChange.",
    "The card variant draws no box. Put the group inside a Card if it needs one.",
    "There is no errorText. Put the message in a Typography line with color=\"error\" below the group.",
  ],
};
