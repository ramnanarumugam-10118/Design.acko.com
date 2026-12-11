import { Badge, CounterBadge } from "@acko/badge";
import type { BadgeColor, BadgeSize, BadgeVariant } from "@acko/badge";
import { Tick } from "@acko/icons";
import { Typography } from "@acko/typography";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";

const IMPORT = `import { Badge, CounterBadge } from "@acko/badge";`;

export const badge: ComponentDoc = {
  slug: "badge",
  name: "Badge",
  tag: "Badge",
  pkg: "@acko/badge",
  category: "display",
  summary: "A small label that shows the state of something, like “Active” or “Claim approved”.",
  keywords: "status label tag pill state active expired pending new recommended count number unread notification counter",
  preview: () => (
    <>
      <Badge color="green" size="md">
        Active
      </Badge>
      <Badge color="orange" size="md">
        Expiring soon
      </Badge>
      <CounterBadge count={3} color="red" size="md" />
    </>
  ),

  playground: {
    controls: [
      { kind: "choice", id: "variant", label: "Variant", options: ["solid", "outline"], initial: "solid" },
      { kind: "choice", id: "color", label: "Colour", options: ["purple", "green", "blue", "orange", "pink", "red", "grey", "black"], initial: "green" },
      { kind: "choice", id: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
      { kind: "text", id: "label", label: "Label", initial: "Active" },
      { kind: "bool", id: "icon", label: "Tick icon", initial: false },
    ],
    render: (v) => (
      <Badge variant={v.variant as BadgeVariant} color={v.color as BadgeColor} size={v.size as BadgeSize} icon={v.icon === true ? <Tick /> : undefined}>
        {String(v.label) || "Active"}
      </Badge>
    ),
    code: (v) =>
      `import { Badge } from "@acko/badge";${v.icon === true ? `\nimport { Tick } from "@acko/icons";` : ""}\n\n` +
      jsx("Badge", { variant: v.variant, color: v.color, size: v.size, icon: v.icon === true ? "{<Tick />}" : undefined }, String(v.label) || "Active", {
        variant: "solid",
        color: "purple",
        size: "sm",
      }),
  },

  examples: [
    {
      id: "colours",
      title: "Colours carry meaning",
      note: "Green is good, orange is a warning, red is a problem. Purple is for something special, pink for a highlight. Blue, grey and black are neutral.",
      code: `<Badge color="green">Active</Badge>
<Badge color="orange">Expiring soon</Badge>
<Badge color="red">Payment failed</Badge>
<Badge color="purple">Recommended</Badge>
<Badge color="pink">New</Badge>
<Badge color="blue">In review</Badge>
<Badge color="grey">Expired</Badge>
<Badge color="black">Add-on</Badge>`,
      render: () => (
        <>
          <Badge color="green">Active</Badge>
          <Badge color="orange">Expiring soon</Badge>
          <Badge color="red">Payment failed</Badge>
          <Badge color="purple">Recommended</Badge>
          <Badge color="pink">New</Badge>
          <Badge color="blue">In review</Badge>
          <Badge color="grey">Expired</Badge>
          <Badge color="black">Add-on</Badge>
        </>
      ),
    },
    {
      id: "outline",
      title: "Solid and outline",
      note: "Outline is quieter. Black has no outline style, so it always shows solid.",
      code: `<Badge color="green" size="md">Claim approved</Badge>
<Badge color="green" size="md" variant="outline">Claim approved</Badge>
<Badge color="orange" size="md">Documents needed</Badge>
<Badge color="orange" size="md" variant="outline">Documents needed</Badge>`,
      render: () => (
        <>
          <Badge color="green" size="md">
            Claim approved
          </Badge>
          <Badge color="green" size="md" variant="outline">
            Claim approved
          </Badge>
          <Badge color="orange" size="md">
            Documents needed
          </Badge>
          <Badge color="orange" size="md" variant="outline">
            Documents needed
          </Badge>
        </>
      ),
    },
    {
      id: "sizes",
      title: "Sizes, with an icon",
      note: "sm is 20 high, md 24, lg 28. The badge sizes its own icon, so add no size or wrapper.",
      code: `<Badge color="green" icon={<Tick />}>Paid</Badge>
<Badge color="green" size="md" icon={<Tick />}>Paid</Badge>
<Badge color="green" size="lg" icon={<Tick />}>Paid</Badge>`,
      render: () => (
        <>
          <Badge color="green" icon={<Tick />}>
            Paid
          </Badge>
          <Badge color="green" size="md" icon={<Tick />}>
            Paid
          </Badge>
          <Badge color="green" size="lg" icon={<Tick />}>
            Paid
          </Badge>
        </>
      ),
    },
    {
      id: "counter",
      title: "Counter badge",
      note: "For numbers. Anything above max shows as “99+”. Raise max to show bigger numbers.",
      code: `<div className="flex items-center gap-8">
  <Typography textStyle="label-md-medium">Open claims</Typography>
  <CounterBadge count={3} color="red" />
</div>
<div className="flex items-center gap-8">
  <Typography textStyle="label-md-medium">Documents</Typography>
  <CounterBadge count={120} size="md" />
</div>
<div className="flex items-center gap-8">
  <Typography textStyle="label-md-medium">Garages near you</Typography>
  <CounterBadge count={120} max={999} size="md" color="blue" />
</div>`,
      render: () => (
        <>
          <div className="flex items-center gap-8">
            <Typography textStyle="label-md-medium">Open claims</Typography>
            <CounterBadge count={3} color="red" />
          </div>
          <div className="flex items-center gap-8">
            <Typography textStyle="label-md-medium">Documents</Typography>
            <CounterBadge count={120} size="md" />
          </div>
          <div className="flex items-center gap-8">
            <Typography textStyle="label-md-medium">Garages near you</Typography>
            <CounterBadge count={120} max={999} size="md" color="blue" />
          </div>
        </>
      ),
    },
  ],

  when: [
    "The state of a policy, claim or payment: active, in review, expired.",
    "A short tag on a card, like “Recommended” or “New”.",
    "A count next to a label, with CounterBadge: 3 open claims.",
  ],
  notFor: [
    "Something people press to filter or choose: use a chip.",
    "A message that needs attention or action: use an alert.",
    "A whole sentence: write it as text.",
  ],
  choose: [
    "Pick the colour by meaning: green for good, orange for a warning, red for a problem. Use the others when there is no good or bad.",
    "Solid is the default. Use outline when several badges sit together and should be quieter.",
    "sm fits inside cards and tables. Use md or lg when the badge stands on its own.",
  ],
  pairs: [
    ["Keep the label to one or two words: “Active”, “In review”.", "Write a sentence inside a badge."],
    ["Keep one meaning per colour across the product.", "Use red for “New” because it stands out."],
    ["On a card, place the badge above the title.", "Place it beside or below the title."],
    ["Use CounterBadge for a number.", "Type a number into a normal badge."],
  ],
  a11y: [
    "The label carries the meaning. Never rely on the colour alone.",
    "The icon is decoration and is hidden from screen readers.",
    "A counter badge reads out only its number. The text or button next to it must say what is being counted, like “Open claims”.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "children", choices: ["text"], fallback: "–", note: "The label." },
    { prop: "variant", choices: ["solid", "outline"], fallback: "solid", note: "Black is always solid." },
    { prop: "color", choices: ["purple", "green", "blue", "orange", "pink", "red", "grey", "black"], fallback: "purple", note: "Also on CounterBadge." },
    { prop: "size", choices: ["sm", "md", "lg"], fallback: "sm", note: "CounterBadge has sm and md only." },
    { prop: "icon", choices: ["an icon from @acko/icons"], fallback: "–", note: "Shown before the label. Sized by the badge." },
    { prop: "count", choices: ["a number"], fallback: "–", note: "On CounterBadge. The number shown." },
    { prop: "max", choices: ["a number"], fallback: "99", note: "On CounterBadge. Above this, it shows the max with a plus." },
  ],
  compose: [
    "Pass the icon straight to the icon prop, with no wrapper and no size. The badge sizes it.",
    "On a card, a badge that describes the title goes above the title.",
    "CounterBadge has no label of its own. Always pair it with text that says what the number counts.",
  ],
};
