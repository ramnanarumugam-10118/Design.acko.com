import { Button } from "@acko/button";
import type { ButtonProps } from "@acko/button";
import { ArrowRight, Download, Plus } from "@acko/icons";
import { Surface } from "@acko/surface";
import { jsx } from "../code";
import type { ComponentDoc } from "../types";

const IMPORT = `import { Button } from "@acko/button";`;

export const button: ComponentDoc = {
  slug: "button",
  name: "Button",
  tag: "Button",
  pkg: "@acko/button",
  category: "forms",
  summary: "Starts an action, like paying, renewing or saving.",
  keywords: "action press tap click cta submit pay renew save continue send confirm delete",
  preview: () => <Button size="sm">Renew now</Button>,

  playground: {
    controls: [
      { kind: "choice", id: "variant", label: "Variant", options: ["primary", "secondary", "ghost", "link", "destructive-low", "destructive-high"], initial: "primary" },
      { kind: "choice", id: "size", label: "Size", options: ["xs", "sm", "md", "lg", "xl"], initial: "md" },
      { kind: "text", id: "label", label: "Label", initial: "Renew now" },
      { kind: "bool", id: "icon", label: "Arrow on the right", initial: false },
      { kind: "bool", id: "loading", label: "Loading", initial: false },
      { kind: "bool", id: "disabled", label: "Disabled", initial: false },
    ],
    render: (v) => (
      <Button
        variant={v.variant as ButtonProps["variant"]}
        size={v.size as ButtonProps["size"]}
        loading={v.loading === true}
        disabled={v.disabled === true}
        iconRight={v.icon === true ? <ArrowRight /> : undefined}
      >
        {String(v.label) || "Renew now"}
      </Button>
    ),
    code: (v) =>
      `${IMPORT}${v.icon === true ? `\nimport { ArrowRight } from "@acko/icons";` : ""}\n\n` +
      jsx(
        "Button",
        { variant: v.variant, size: v.size, iconRight: v.icon === true ? "{<ArrowRight />}" : undefined, loading: v.loading, disabled: v.disabled },
        String(v.label) || "Renew now",
        { variant: "primary", size: "md", loading: false, disabled: false },
      ),
  },

  examples: [
    {
      id: "variants",
      title: "Variants",
      note: "One primary button per screen area. The rest step back.",
      code: `<Button>Pay ₹500</Button>
<Button variant="secondary">Go back</Button>
<Button variant="ghost">Skip for now</Button>
<Button variant="link">See what's covered</Button>
<Button variant="destructive-low">Remove add-on</Button>
<Button variant="destructive-high">Cancel policy</Button>`,
      render: () => (
        <>
          <Button>Pay ₹500</Button>
          <Button variant="secondary">Go back</Button>
          <Button variant="ghost">Skip for now</Button>
          <Button variant="link">See what's covered</Button>
          <Button variant="destructive-low">Remove add-on</Button>
          <Button variant="destructive-high">Cancel policy</Button>
        </>
      ),
    },
    {
      id: "sizes",
      title: "Sizes",
      note: "xs is 32 high, sm 40, md 48, lg 56, xl 64.",
      code: `<Button size="xs">Renew</Button>
<Button size="sm">Renew</Button>
<Button size="md">Renew</Button>
<Button size="lg">Renew</Button>
<Button size="xl">Renew</Button>`,
      render: () => (
        <>
          <Button size="xs">Renew</Button>
          <Button size="sm">Renew</Button>
          <Button size="md">Renew</Button>
          <Button size="lg">Renew</Button>
          <Button size="xl">Renew</Button>
        </>
      ),
    },
    {
      id: "icons",
      title: "With an icon",
      note: "Icons come from @acko/icons. The button sizes them, so add no size of your own.",
      code: `<Button iconRight={<ArrowRight />}>Continue</Button>
<Button variant="secondary" iconLeft={<Download />}>Download policy</Button>
<Button variant="secondary" iconOnly iconLeft={<Plus />}>Add a member</Button>`,
      render: () => (
        <>
          <Button iconRight={<ArrowRight />}>Continue</Button>
          <Button variant="secondary" iconLeft={<Download />}>
            Download policy
          </Button>
          <Button variant="secondary" iconOnly iconLeft={<Plus />}>
            Add a member
          </Button>
        </>
      ),
    },
    {
      id: "loading",
      title: "Loading",
      note: "Use the loading prop while the action runs. It stops a second press.",
      code: `<Button loading>Paying</Button>
<Button variant="secondary" loading>Saving</Button>`,
      render: () => (
        <>
          <Button loading>Paying</Button>
          <Button variant="secondary" loading>
            Saving
          </Button>
        </>
      ),
    },
    {
      id: "on-dark",
      title: "On a dark surface",
      note: "On a black or brand surface, use the on-dark variants.",
      code: `<Surface variant="staticBlack" padding="md">
  <div className="flex flex-wrap items-center gap-12">
    <Button variant="primary-on-dark">Renew now</Button>
    <Button variant="secondary-on-dark">Compare plans</Button>
    <Button variant="ghost-on-dark">Not now</Button>
  </div>
</Surface>`,
      render: () => (
        <Surface variant="staticBlack" padding="md">
          <div className="flex flex-wrap items-center gap-12">
            <Button variant="primary-on-dark">Renew now</Button>
            <Button variant="secondary-on-dark">Compare plans</Button>
            <Button variant="ghost-on-dark">Not now</Button>
          </div>
        </Surface>
      ),
    },
  ],

  when: [
    "The main action on a screen: pay, renew, continue, save.",
    "Other actions next to it: go back, skip, compare.",
    "Removing or cancelling something, with a destructive variant.",
    "An action inside a sentence or a card, with the link variant.",
  ],
  notFor: ["Going to another page: use a text link.", "Choosing between options: use a chip or a radio group.", "Turning a setting on or off: use a switch."],
  choose: [
    "One primary button per screen area. Everything beside it is secondary, ghost or link.",
    "Use destructive-high only when the action can't be undone, like cancelling a policy. Removing a filter is not one.",
    "md (48 high) is the default. Use xs and sm in dense internal tools, lg and xl for the main action on a phone.",
  ],
  pairs: [
    ["Start the label with a verb and say what happens: “Renew now”, “Pay ₹500”.", "Write “Submit”, “OK” or “Click here”."],
    ["Use the loading prop while the action runs.", "Swap the label for a spinner you made yourself."],
    ["Give an icon-only button a name: iconOnly, with the name as its children.", "Ship an icon-only button with nothing for a screen reader to say."],
    ["Let the component set colour, height and corner radius.", "Override them with className or inline styles."],
  ],
  a11y: [
    "An icon-only button takes its spoken name from its children.",
    "Keyboard focus shows a two-ring outline. Never remove it.",
    "Every size is at least 32 high; on phones use md or larger so it's easy to tap.",
    "The type is “button” unless you set it. Inside a form, the main button needs type=\"submit\".",
  ],

  importLine: IMPORT,
  props: [
    {
      prop: "variant",
      choices: ["primary", "secondary", "ghost", "link", "destructive-low", "destructive-high", "primary-on-dark", "secondary-on-dark", "ghost-on-dark", "link-on-dark", "destructive-on-dark", "white", "translucent"],
      fallback: "primary",
    },
    { prop: "size", choices: ["xs", "sm", "md", "lg", "xl"], fallback: "md" },
    { prop: "children", choices: ["text"], fallback: "–", note: "The label. On an icon-only button it is the spoken name." },
    { prop: "disabled", choices: ["true", "false"], fallback: "false", note: "Greys the button out. It can't be pressed or reached with the keyboard." },
    { prop: "loading", choices: ["true", "false"], fallback: "false", note: "Shows three dots in place of the label while the action runs." },
    { prop: "iconLeft", choices: ["an icon from @acko/icons"], fallback: "–" },
    { prop: "iconRight", choices: ["an icon from @acko/icons"], fallback: "–" },
    { prop: "iconOnly", choices: ["true", "false"], fallback: "false", note: "The children become the spoken name." },
    { prop: "fullWidth", choices: ["true", "false"], fallback: "false" },
    { prop: "type", choices: ["button", "submit", "reset"], fallback: "button" },
  ],
  propsNote: "Button also takes the usual button attributes, such as onClick and aria-label.",
  compose: [
    "Icons go in iconLeft or iconRight with no size class. The button sizes them.",
    "Arrows mean go or act. Chevrons mean open or reveal.",
    "In a row of buttons, the primary one comes last on the right.",
    "Inside a form, give the main button type=\"submit\" so Enter sends the form.",
  ],
};
