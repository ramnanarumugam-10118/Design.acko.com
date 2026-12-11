import { Button } from "@acko/button";
import type { DrawerSide, DrawerSize } from "@acko/drawer";
import { Skeleton } from "@acko/skeleton";
import { Surface } from "@acko/surface";
import { Typography } from "@acko/typography";
import type { ComponentDoc } from "../../types";
import { block, demoCode, prop } from "../display/snippet";
import { CoverList, DrawerPlay, PolicyDetails, RenewSheet } from "./demos";
import demos from "./demos.tsx?raw";

const IMPORT = `import { Drawer } from "@acko/drawer";`;

export const drawer: ComponentDoc = {
  slug: "drawer",
  name: "Drawer",
  tag: "Drawer",
  pkg: "@acko/drawer",
  category: "overlays",
  summary: "A panel that slides in from an edge of the screen, for details or a task that sits on top of the page.",
  keywords: "side panel sheet bottom sheet slide over overlay sidebar details filters tray flyout",
  preview: () => (
    <Surface variant="brandLight" className="w-240 rounded-3xl">
      <div className="flex">
        <div className="flex grow flex-col gap-8 p-12">
          <Skeleton animation="none" width="80%" height={12} />
          <Skeleton animation="none" height={12} />
          <Skeleton animation="none" width="60%" height={12} />
        </div>
        <Surface padding="sm" className="w-144 rounded-l-3xl shadow-modal">
          <div className="flex flex-col gap-8">
            <Typography as="p" textStyle="heading-xs">
              Car insurance
            </Typography>
            <Typography textStyle="body-sm-regular" color="secondary">
              Renews on 14 March 2027
            </Typography>
            <Button size="xs">Download policy</Button>
          </div>
        </Surface>
      </div>
    </Surface>
  ),

  playground: {
    controls: [
      { kind: "choice", id: "side", label: "Side", options: ["right", "left", "bottom", "top"], initial: "right" },
      { kind: "choice", id: "size", label: "Size", options: ["sm", "md", "lg", "full"], initial: "md" },
      { kind: "text", id: "title", label: "Title", initial: "Car insurance" },
      { kind: "text", id: "description", label: "Description", initial: "Maruti Swift, KA 01 AB 1234" },
      { kind: "bool", id: "dismissible", label: "Close button, Escape and click outside", initial: true },
    ],
    render: (v) => <DrawerPlay side={v.side as DrawerSide} size={v.size as DrawerSize} title={String(v.title)} description={String(v.description)} dismissible={v.dismissible === true} />,
    code: (v) =>
      `import { useState } from "react";\nimport { Button } from "@acko/button";\n${IMPORT}\nimport { Typography } from "@acko/typography";\n\n` +
      `const [open, setOpen] = useState(false);\n\n` +
      `<Button onClick={() => setOpen(true)}>Open the drawer</Button>\n` +
      block(
        "Drawer",
        [
          "open={open}",
          "onClose={() => setOpen(false)}",
          prop("side", v.side, "right"),
          prop("size", v.size, "md"),
          prop("title", v.title),
          prop("description", v.description),
          prop("dismissible", v.dismissible, true),
          "footer={<Button onClick={() => setOpen(false)}>Close the drawer</Button>}",
        ],
        `<Typography textStyle="body-md-regular">\n  Your policy covers accidents, theft, fire and floods. It renews on 14 March 2027.\n</Typography>`,
      ),
  },

  examples: [
    {
      id: "details",
      title: "Details beside the page",
      note: "The drawer opens from the right by default. The page stays where it was, dimmed behind it.",
      code: demoCode(demos, "PolicyDetails"),
      render: () => <PolicyDetails />,
      overlay: true,
    },
    {
      id: "bottom",
      title: "From the bottom, for phones",
      note: "A bottom drawer is the phone version of a dialog. The small bar at the top is decoration. It can't be dragged.",
      code: demoCode(demos, "RenewSheet"),
      render: () => <RenewSheet />,
      overlay: true,
    },
    {
      id: "long",
      title: "A long list",
      note: "When the content is taller than the screen, only the body scrolls. The title and the footer stay in view.",
      code: demoCode(demos, "CoverList"),
      render: () => <CoverList />,
      overlay: true,
    },
  ],

  when: [
    "Details about one thing on the page, like a policy, without leaving the page.",
    "A list or a task that needs more room than a dialog: a price breakdown, what is covered, filters.",
    "On a phone, a sheet that slides up from the bottom, in place of a dialog.",
  ],
  notFor: [
    "A short yes or no question: use a dialog.",
    "Telling people something worked: use a toast.",
    "Content people need all the time: put it on the page.",
  ],
  choose: [
    "right is the default and suits details on a wide screen. bottom suits phones. left is for menus. top is rare.",
    "For left and right, the size sets the width: 280, 380 or 520. For top and bottom it sets the most height: 40%, 55% or 70% of the screen. full covers the screen.",
    "Turn dismissible off only when people must use one of the buttons in the footer.",
  ],
  pairs: [
    ["Give the drawer a title that names what is in it.", "Open a drawer with no title."],
    ["Put the main action in the footer, where it stays in view.", "Leave the main action at the end of a long body, where people must scroll to find it."],
    ["Use a bottom drawer on a phone.", "Squeeze a dialog onto a phone screen."],
    ["Keep one drawer open at a time.", "Open a drawer from inside another drawer."],
  ],
  a11y: [
    "When it opens, keyboard focus moves into the drawer. When it closes, focus goes back to the button that opened it.",
    "Escape, a click outside and the close button all close it. With dismissible off none of them do, so the footer must hold a way out.",
    "Unlike the dialog, the drawer does not keep Tab inside it. Keyboard focus can move on to the page behind.",
    "The title is the drawer's spoken name. The page behind can't be scrolled while it is open.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "open", choices: ["true", "false"], fallback: "–", note: "Required. The drawer shows when this is true." },
    { prop: "onClose", choices: ["a function"], fallback: "–", note: "Required. Runs on Escape, a click outside or the close button. Set open to false here." },
    { prop: "side", choices: ["right", "left", "bottom", "top"], fallback: "right", note: "The edge it slides in from." },
    { prop: "size", choices: ["sm", "md", "lg", "full"], fallback: "md", note: "Width for left and right. Most height for top and bottom." },
    { prop: "title", choices: ["text"], fallback: "–", note: "Also the spoken name." },
    { prop: "description", choices: ["text"], fallback: "–", note: "One line under the title." },
    { prop: "dismissible", choices: ["true", "false"], fallback: "true", note: "Off removes the close button, Escape and click outside." },
    { prop: "children", choices: ["text or components"], fallback: "–", note: "Required. The body, with 20 of padding." },
    { prop: "footer", choices: ["one or two buttons"], fallback: "–", note: "A row on the right that stays in view." },
    { prop: "scrollable", choices: ["true", "false"], fallback: "true", note: "Turn off when the content brings its own scrolling list." },
    { prop: "bodyClassName", choices: ["layout classes"], fallback: "–", note: "Goes on the body, for example to change its padding." },
  ],
  compose: [
    "Keep whether it is open in the parent, with useState. Set it to false in onClose.",
    "Buttons go in footer. The footer stays in view while the body scrolls.",
    "The body has its own padding and stacks nothing for you. Lay out the content with your own flex column.",
    "It always opens over the whole page, wherever you place it in the code.",
  ],
};
