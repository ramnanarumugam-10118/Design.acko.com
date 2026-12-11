import { Switch } from "@acko/switch";
import type { SwitchSize } from "@acko/switch";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";
import { AddOnRow, AutoRenew, Reminders, SwitchPlay, SwitchSizes } from "./demos/switch";

const IMPORT = `import { Switch } from "@acko/switch";`;
const noop = () => {};

export const switchDoc: ComponentDoc = {
  slug: "switch",
  name: "Switch",
  tag: "Switch",
  pkg: "@acko/switch",
  category: "forms",
  summary: "Turns one setting on or off, straight away.",
  keywords: "toggle on off setting enable disable auto renew reminders notifications preference",
  preview: () => <Switch label="Auto-renew" checked onCheckedChange={noop} />,

  playground: {
    controls: [
      { kind: "choice", id: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
      { kind: "text", id: "label", label: "Label", initial: "Auto-renew policy" },
      { kind: "bool", id: "on", label: "On", initial: true },
      { kind: "bool", id: "disabled", label: "Disabled", initial: false },
    ],
    render: (v) => (
      <SwitchPlay key={String(v.on)} size={v.size as SwitchSize} label={String(v.label) || "Auto-renew policy"} startOn={v.on === true} disabled={v.disabled === true} />
    ),
    code: (v) =>
      `import { useState } from "react";\n${IMPORT}\n\nconst [on, setOn] = useState(${v.on === true});\n\n` +
      jsx(
        "Switch",
        { size: v.size, label: String(v.label) || "Auto-renew policy", checked: "{on}", onCheckedChange: "{setOn}", disabled: v.disabled },
        undefined,
        { size: "md", disabled: false },
      ),
  },

  examples: [
    {
      id: "setting",
      title: "One setting",
      note: "The change applies as soon as the switch flips. There is no Save button.",
      code: `const [autoRenew, setAutoRenew] = useState(true);

<Switch label="Auto-renew policy" checked={autoRenew} onCheckedChange={setAutoRenew} />`,
      render: () => <AutoRenew />,
    },
    {
      id: "list",
      title: "A list of settings",
      note: "Each switch keeps its own state.",
      code: `const [renewals, setRenewals] = useState(true);
const [claims, setClaims] = useState(true);
const [offers, setOffers] = useState(false);

<Switch label="Renewal reminders" checked={renewals} onCheckedChange={setRenewals} />
<Switch label="Claim updates on WhatsApp" checked={claims} onCheckedChange={setClaims} />
<Switch label="Offers and news" checked={offers} onCheckedChange={setOffers} />`,
      render: () => <Reminders />,
    },
    {
      id: "label-left",
      title: "With your own text on the left",
      note: "Leave label out and point aria-labelledby at the title, so the switch still has a spoken name.",
      fill: true,
      code: `const [roadside, setRoadside] = useState(false);

<div className="flex items-center justify-between gap-16">
  <div className="flex flex-col gap-4">
    <Typography id="roadside-title" textStyle="body-lg-medium">
      Roadside assistance
    </Typography>
    <Typography textStyle="body-md-regular" color="secondary">
      Towing and on-the-spot repairs. Adds ₹199 a year.
    </Typography>
  </div>
  <Switch aria-labelledby="roadside-title" checked={roadside} onCheckedChange={setRoadside} />
</div>`,
      render: () => <AddOnRow />,
    },
    {
      id: "sizes",
      title: "Sizes",
      note: "The track is 36, 44 or 52 wide.",
      code: `const [on, setOn] = useState(true);

<Switch size="sm" label="Auto-renew" checked={on} onCheckedChange={setOn} />
<Switch size="md" label="Auto-renew" checked={on} onCheckedChange={setOn} />
<Switch size="lg" label="Auto-renew" checked={on} onCheckedChange={setOn} />`,
      render: () => <SwitchSizes />,
    },
  ],

  when: [
    "A setting that is either on or off and takes effect straight away: auto-renew, reminders.",
    "Adding or removing an add-on while the price updates.",
  ],
  notFor: [
    "A choice that only counts after a button is pressed, like agreeing to terms: use a checkbox.",
    "Picking between two named options, like Petrol and Diesel: use chips or a radio group.",
    "A yes or no question in a form: use a toggle group.",
  ],
  choose: [
    "Use the label prop when the name sits to the right of the switch. When your own text sits to the left, leave label out and use aria-labelledby.",
    "md is the default. Use sm in dense lists and lg for a key setting on a phone.",
  ],
  pairs: [
    ["Name the setting, not the state: “Auto-renew policy”.", "Write “On”, or “Turn on auto-renew”, which reads oddly once it is on."],
    ["Apply the change straight away.", "Put a Save button after a switch."],
    ["Use it for something that is just as easy to turn back off.", "Use it for a one-way action, like cancelling a policy."],
    ["Keep the label the same whether it is on or off.", "Change the wording each time it flips."],
  ],
  a11y: [
    "It is announced as a switch that is on or off, and Space flips it.",
    "Tapping the label flips the switch too.",
    "Without the label prop the switch has no spoken name. Pass aria-label or aria-labelledby.",
    "Keyboard focus shows a ring around the track.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "checked", choices: ["true", "false"], fallback: "–", note: "Required. true is on." },
    { prop: "onCheckedChange", choices: ["a function that receives true or false"], fallback: "–", note: "Required." },
    { prop: "label", choices: ["text"], fallback: "–", note: "Shown to the right of the switch." },
    { prop: "size", choices: ["sm", "md", "lg"], fallback: "md" },
    { prop: "disabled", choices: ["true", "false"], fallback: "false" },
    { prop: "aria-label", choices: ["text"], fallback: "–", note: "The spoken name when there is no label." },
    { prop: "name", choices: ["text"], fallback: "–", note: "The name the value is sent under in a form." },
  ],
  compose: [
    "Keep on or off in state and pass it back. The prop is onCheckedChange, not onChange.",
    "The label always sits to the right. For text on the left, write your own and link it with aria-labelledby.",
    "In a list of settings, line the switches up in one column.",
  ],
};
