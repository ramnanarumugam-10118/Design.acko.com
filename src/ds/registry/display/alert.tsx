import { Alert } from "@acko/alert";
import type { AlertLayout, AlertVariant } from "@acko/alert";
import { Button } from "@acko/button";
import { Card } from "@acko/card";
import { Tick, TriangleWarning } from "@acko/icons";
import { CardAction, CardBody, CardTitle } from "../../../ui/basics";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";
import { AlertPlay, RenewalReminder } from "./demos";
import demos from "./demos.tsx?raw";
import { demoCode, indent } from "./snippet";

const IMPORT = `import { Alert } from "@acko/alert";`;
const BODY = "Renew before 14 March to keep your 20% no-claim bonus.";

export const alert: ComponentDoc = {
  slug: "alert",
  name: "Alert",
  tag: "Alert",
  pkg: "@acko/alert",
  category: "feedback",
  summary: "A message on the page that tells people about something they need to know or act on.",
  keywords: "message banner notice warning error success info callout attention problem inline notification dismiss",
  preview: () => (
    <div className="w-240">
      <Alert variant="warning" title="Policy expires in 3 days">
        Renew to stay covered.
      </Alert>
    </div>
  ),

  playground: {
    controls: [
      { kind: "choice", id: "variant", label: "Variant", options: ["info", "success", "warning", "error"], initial: "warning" },
      { kind: "choice", id: "layout", label: "Layout", options: ["standard", "inline"], initial: "standard" },
      { kind: "text", id: "title", label: "Title", initial: "Your car policy expires in 3 days" },
      { kind: "text", id: "body", label: "Message", initial: BODY },
      { kind: "bool", id: "dismissible", label: "Can be dismissed (standard layout only)", initial: false },
    ],
    render: (v) => (
      <AlertPlay
        key={`${v.variant}-${v.layout}-${v.dismissible}`}
        variant={v.variant as AlertVariant}
        layout={v.layout as AlertLayout}
        title={String(v.title)}
        body={String(v.body) || BODY}
        dismissible={v.dismissible === true}
      />
    ),
    code: (v) => {
      const dismiss = v.dismissible === true && v.layout === "standard";
      const tag = jsx(
        "Alert",
        { variant: v.variant, layout: v.layout, title: v.title, dismissible: dismiss, onDismiss: dismiss ? "{() => setShown(false)}" : undefined },
        String(v.body) || BODY,
        { layout: "standard", dismissible: false },
      );
      return dismiss
        ? `import { useState } from "react";\n${IMPORT}\n\nconst [shown, setShown] = useState(true);\n\n{shown && (\n${indent(tag)}\n)}`
        : `${IMPORT}\n\n${tag}`;
    },
  },

  examples: [
    {
      id: "variants",
      title: "Four kinds",
      note: "info for something useful to know, success for good news that stays on the page, warning for something to act on soon, error for something that went wrong.",
      fill: true,
      code: `<div className="flex flex-col gap-12">
  <Alert variant="info" title="Your policy document is ready">
    We have also sent a copy to priya@example.com.
  </Alert>
  <Alert variant="success" title="Claim approved">
    ₹12,750 will reach your bank account in 2 working days.
  </Alert>
  <Alert variant="warning" title="Your car policy expires in 3 days">
    Renew before 14 March to keep your 20% no-claim bonus.
  </Alert>
  <Alert variant="error" title="Payment failed">
    Your bank declined the payment. No money was taken. Try again or use another card.
  </Alert>
</div>`,
      render: () => (
        <div className="flex flex-col gap-12">
          <Alert variant="info" title="Your policy document is ready">
            We have also sent a copy to priya@example.com.
          </Alert>
          <Alert variant="success" title="Claim approved">
            ₹12,750 will reach your bank account in 2 working days.
          </Alert>
          <Alert variant="warning" title="Your car policy expires in 3 days">
            Renew before 14 March to keep your 20% no-claim bonus.
          </Alert>
          <Alert variant="error" title="Payment failed">
            Your bank declined the payment. No money was taken. Try again or use another card.
          </Alert>
        </div>
      ),
    },
    {
      id: "inline",
      title: "Inline, inside a card",
      note: "The inline layout has no border, so it sits quietly inside a card. An inline error keeps its border.",
      code: `<div className="w-360 max-w-full">
  <Card>
    <div className="acko-card__body">
      <Typography as="h3" textStyle="heading-lg" className="acko-card__title">Renew your bike policy</Typography>
      <Alert variant="info" layout="inline">
        The price includes 18% GST.
      </Alert>
      <div className="acko-card__action">
        <Button>Pay ₹1,299</Button>
      </div>
    </div>
  </Card>
</div>`,
      render: () => (
        <div className="w-360 max-w-full">
          <Card>
            <CardBody>
              <CardTitle>Renew your bike policy</CardTitle>
              <Alert variant="info" layout="inline">
                The price includes 18% GST.
              </Alert>
              <CardAction>
                <Button>Pay ₹1,299</Button>
              </CardAction>
            </CardBody>
          </Card>
        </div>
      ),
    },
    {
      id: "dismiss",
      title: "One that can be dismissed",
      note: "The alert does not hide itself. Stop showing it in onDismiss. The dismiss button appears only in the standard layout.",
      code: demoCode(demos, "RenewalReminder"),
      render: () => <RenewalReminder />,
    },
    {
      id: "icon",
      title: "With your own icon",
      note: "Every kind shows the same round “i” icon unless you pass another. Pass the icon straight in, with no wrapper.",
      fill: true,
      code: `<div className="flex flex-col gap-12">
  <Alert variant="success" title="Documents received" icon={<Tick />}>
    We will review your claim within 24 hours.
  </Alert>
  <Alert variant="warning" title="2 documents are missing" icon={<TriangleWarning />}>
    Add your driving licence and the repair bill to continue your claim.
  </Alert>
</div>`,
      render: () => (
        <div className="flex flex-col gap-12">
          <Alert variant="success" title="Documents received" icon={<Tick />}>
            We will review your claim within 24 hours.
          </Alert>
          <Alert variant="warning" title="2 documents are missing" icon={<TriangleWarning />}>
            Add your driving licence and the repair bill to continue your claim.
          </Alert>
        </div>
      ),
    },
  ],

  when: [
    "Something people need to know before they go on: a policy about to expire, a payment that failed.",
    "A problem with the whole page or a whole form, shown at the top.",
    "News that should stay on screen until it is read, like “Claim approved”.",
  ],
  notFor: [
    "A quick “done” after an action, like “Saved”: use a toast.",
    "A choice people must make before going on: use a dialog.",
    "A mistake in one form field: use that field's error text.",
  ],
  choose: [
    "A toast is for confirmations. An alert is for things that need attention.",
    "Pick the kind by meaning: info, success, warning or error. Don't pick by colour.",
    "Use standard on the page. Use inline inside a card or a section, where a second border would be too much.",
  ],
  pairs: [
    ["Say what happened and what to do next: “Payment failed. Try again or use another card.”", "Say only “Something went wrong”."],
    ["Keep the title to one short line and the message to one or two sentences.", "Fit a paragraph of terms into an alert."],
    ["Show one alert for one problem.", "Stack several alerts until the page reads like a wall of warnings."],
    ["Use a toast for “Saved” or “Copied”.", "Use a success alert for every small confirmation."],
  ],
  a11y: [
    "Every alert is announced by screen readers as soon as it appears, whatever its kind. Show one only when it matters.",
    "The icon is decoration and is hidden from screen readers. The title and message must carry the meaning.",
    "The dismiss button is named “Dismiss alert”. It is small, 16 by 16, so never make dismissing the only way forward.",
    "An alert does not go away on its own, so people can read it at their own pace.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "variant", choices: ["info", "success", "warning", "error"], fallback: "–", note: "Required." },
    { prop: "children", choices: ["text"], fallback: "–", note: "Required. The message." },
    { prop: "title", choices: ["text"], fallback: "–", note: "One short line above the message." },
    { prop: "layout", choices: ["standard", "inline"], fallback: "standard", note: "inline has no border, except for error." },
    { prop: "icon", choices: ["an icon from @acko/icons"], fallback: "a round “i”", note: "Sized and coloured by the alert." },
    { prop: "dismissible", choices: ["true", "false"], fallback: "false", note: "Adds a dismiss button. Standard layout only." },
    { prop: "onDismiss", choices: ["a function"], fallback: "–", note: "Runs when dismiss is pressed. Stop showing the alert here." },
  ],
  compose: [
    "An alert fills the width of its parent. Place it at the top of the page, section or card it is about.",
    "It has no button of its own. Put the action right after it, or in the same card.",
    "Pass the icon with no wrapper and no size. The alert sizes it.",
    "With dismissible, keep a piece of state and stop showing the alert in onDismiss.",
  ],
};
