import { Button } from "@acko/button";
import type { DialogSize } from "@acko/dialog";
import { Surface } from "@acko/surface";
import { Typography } from "@acko/typography";
import type { ComponentDoc } from "../../types";
import { block, demoCode, prop } from "../display/snippet";
import { CancelPolicy, ConfirmCar, DialogPlay, DialogSizes } from "./demos";
import demos from "./demos.tsx?raw";

const IMPORT = `import { Dialog } from "@acko/dialog";`;
const TITLE = "Remove zero depreciation?";

/** The footer in the playground code. */
const FOOTER = `footer={
  <>
    <Button variant="ghost" onClick={() => setOpen(false)}>Keep add-on</Button>
    <Button variant="destructive-high" onClick={() => setOpen(false)}>Remove add-on</Button>
  </>
}`;

export const dialog: ComponentDoc = {
  slug: "dialog",
  name: "Dialog",
  tag: "Dialog",
  pkg: "@acko/dialog",
  category: "overlays",
  summary: "A box that opens over the page and asks people to decide or confirm something before they go on.",
  keywords: "modal popup pop-up confirm confirmation overlay window prompt are you sure delete cancel lightbox",
  preview: () => (
    <Surface padding="md" className="w-240 rounded-4xl shadow-modal">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <Typography as="p" textStyle="heading-sm">
            Cancel your policy?
          </Typography>
          <Typography textStyle="body-sm-regular" color="secondary">
            Your cover ends today.
          </Typography>
        </div>
        <div className="flex justify-end gap-8">
          <Button variant="ghost" size="xs">
            Keep policy
          </Button>
          <Button variant="destructive-high" size="xs">
            Cancel policy
          </Button>
        </div>
      </div>
    </Surface>
  ),

  playground: {
    controls: [
      { kind: "choice", id: "size", label: "Size", options: ["sm", "md", "lg", "xl", "full"], initial: "sm" },
      { kind: "text", id: "title", label: "Title", initial: TITLE },
      { kind: "text", id: "description", label: "Description", initial: "Your premium drops by ₹1,200 a year." },
      { kind: "bool", id: "dismissible", label: "Close button, Escape and click outside", initial: true },
    ],
    render: (v) => <DialogPlay size={v.size as DialogSize} title={String(v.title)} description={String(v.description)} dismissible={v.dismissible === true} />,
    code: (v) =>
      `import { useState } from "react";\nimport { Button } from "@acko/button";\n${IMPORT}\nimport { Typography } from "@acko/typography";\n\n` +
      `const [open, setOpen] = useState(false);\n\n` +
      `<Button onClick={() => setOpen(true)}>Open the dialog</Button>\n` +
      block(
        "Dialog",
        [
          "open={open}",
          "onClose={() => setOpen(false)}",
          prop("size", v.size, "md"),
          prop("title", v.title),
          prop("description", v.description),
          prop("dismissible", v.dismissible, true),
          FOOTER,
        ],
        `<Typography textStyle="body-md-regular">\n  Without this add-on, a claim pays for new parts only after taking off an amount for wear and tear.\n</Typography>`,
      ),
  },

  examples: [
    {
      id: "confirm",
      title: "Confirm something that can't be undone",
      note: "The title asks the question. Each button says what it does. The destructive button comes second.",
      code: demoCode(demos, "CancelPolicy"),
      render: () => <CancelPolicy />,
      overlay: true,
    },
    {
      id: "sizes",
      title: "Sizes",
      note: "sm is 360 wide, md 480, lg 600 and xl 760. On a narrow screen every size fits the screen. full covers the whole screen.",
      code: demoCode(demos, "DialogSizes"),
      render: () => <DialogSizes />,
      overlay: true,
    },
    {
      id: "must-answer",
      title: "One that must be answered",
      note: "With dismissible off there is no close button, and Escape and a click outside do nothing. The footer has to offer every way out.",
      code: demoCode(demos, "ConfirmCar"),
      render: () => <ConfirmCar />,
      overlay: true,
    },
  ],

  when: [
    "A decision people must make before they go on, like cancelling a policy.",
    "Something that can't be undone, so people stop and check first.",
    "A short explanation or task that should keep the page behind it in place.",
  ],
  notFor: [
    "Telling people something worked: use a toast.",
    "A message that needs no answer: use an alert.",
    "Long details, lists or filters: use a drawer.",
  ],
  choose: [
    "sm suits a short question with two buttons. md is the default. lg and xl are for content that needs room.",
    "On a phone, use a drawer that slides up from the bottom instead of a dialog.",
    "Turn dismissible off only when people must pick one of the buttons.",
  ],
  pairs: [
    ["Write the title as the question: “Cancel your bike policy?”", "Write a vague title like “Are you sure?”"],
    ["Label each button with what it does: “Keep policy”, “Cancel policy”.", "Label them “Yes” and “No”, or “OK” and “Cancel”."],
    ["Put the safe choice first and the destructive one second.", "Put the destructive button first, where people press out of habit."],
    ["Open a dialog because of something the person just did.", "Open one on its own when a page loads."],
  ],
  a11y: [
    "When it opens, keyboard focus moves into the dialog. When it closes, focus goes back to the button that opened it.",
    "Tab stays inside the dialog while it is open, and the page behind can't be scrolled.",
    "Escape, a click outside and the close button all close it. With dismissible off none of them do, so the footer must hold a way out.",
    "The title is the dialog's spoken name and the description is read with it. Always set a title.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "open", choices: ["true", "false"], fallback: "–", note: "Required. The dialog shows when this is true." },
    { prop: "onClose", choices: ["a function"], fallback: "–", note: "Required. Runs on Escape, a click outside or the close button. Set open to false here." },
    { prop: "title", choices: ["text"], fallback: "–", note: "Also the spoken name." },
    { prop: "description", choices: ["text"], fallback: "–", note: "One line under the title." },
    { prop: "size", choices: ["sm", "md", "lg", "xl", "full"], fallback: "md", note: "360, 480, 600 or 760 wide. full covers the screen." },
    { prop: "dismissible", choices: ["true", "false"], fallback: "true", note: "Off removes the close button, Escape and click outside." },
    { prop: "children", choices: ["text or components"], fallback: "–", note: "Required. The body. It scrolls if it is taller than the screen." },
    { prop: "footer", choices: ["one or two buttons"], fallback: "–", note: "Laid out in a row on the right, 12 apart." },
  ],
  compose: [
    "Keep whether it is open in the parent, with useState. Set it to false in onClose.",
    "Buttons go in footer, not in the body. The footer lines them up on the right.",
    "The dialog styles its own title and description. Put body text through Typography.",
    "It always opens over the whole page, wherever you place it in the code.",
  ],
};
