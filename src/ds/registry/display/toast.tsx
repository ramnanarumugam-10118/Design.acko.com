import { Button } from "@acko/button";
import { Tick } from "@acko/icons";
import { Surface } from "@acko/surface";
import { Typography } from "@acko/typography";
import { Ic } from "../../../ui/basics";
import { toast as showToast } from "../../../ui/feedback";
import type { ComponentDoc } from "../../types";
import { ReminderSettings } from "./demos";
import demos from "./demos.tsx?raw";
import { demoCode } from "./snippet";

export const toast: ComponentDoc = {
  slug: "toast",
  name: "Toast",
  tag: "toast()",
  pkg: null,
  source: "src/ui/feedback.tsx",
  category: "feedback",
  summary: "A short line that pops up at the bottom of the screen to confirm something worked, then goes away.",
  keywords: "snackbar confirmation saved copied done message popup notification feedback success brief temporary",
  preview: () => (
    <Surface variant="inverted" className="rounded-full shadow-modal">
      <div className="flex items-center gap-8 px-16 py-10 text-text-inverse">
        <Ic>
          <Tick />
        </Ic>
        <Typography as="span" textStyle="label-md-medium" color="invert">
          Nominee saved
        </Typography>
      </div>
    </Surface>
  ),

  playground: {
    controls: [{ kind: "text", id: "text", label: "Message", initial: "Nominee saved" }],
    render: (v) => (
      <div className="flex flex-col items-center gap-24">
        <div className="ad-toast acko-text-label-md-medium" aria-hidden="true">
          <Ic>
            <Tick />
          </Ic>
          {String(v.text) || "Nominee saved"}
        </div>
        <Button variant="secondary" size="sm" onClick={() => showToast(String(v.text) || "Nominee saved")}>
          Show it
        </Button>
      </div>
    ),
    // Not shown: Toast can't be used outside this site yet, so the page offers no code.
    code: () => "",
  },

  examples: [
    {
      id: "confirm",
      title: "Confirm that it worked",
      note: "Show the toast once the action has gone through. It appears at the bottom of the screen.",
      code: `<Button onClick={() => toast("Nominee saved")}>Save nominee</Button>`,
      render: () => <Button onClick={() => showToast("Nominee saved")}>Save nominee</Button>,
    },
    {
      id: "several",
      title: "Several in a row",
      note: "Up to three toasts show at once, newest at the bottom. Each one leaves on its own after about 3 seconds.",
      code: `<Button variant="secondary" onClick={() => toast("Zero depreciation added")}>Add zero depreciation</Button>
<Button variant="secondary" onClick={() => toast("Engine protection added")}>Add engine protection</Button>
<Button variant="secondary" onClick={() => toast("Roadside help added")}>Add roadside help</Button>`,
      render: () => (
        <>
          <Button variant="secondary" onClick={() => showToast("Zero depreciation added")}>
            Add zero depreciation
          </Button>
          <Button variant="secondary" onClick={() => showToast("Engine protection added")}>
            Add engine protection
          </Button>
          <Button variant="secondary" onClick={() => showToast("Roadside help added")}>
            Add roadside help
          </Button>
        </>
      ),
    },
    {
      id: "or-alert",
      title: "A toast when it works, an alert when it doesn't",
      note: "Good news can pass by. A problem has to stay on screen until it is dealt with, so it goes in an alert.",
      code: demoCode(demos, "ReminderSettings"),
      render: () => <ReminderSettings />,
    },
  ],

  when: [
    "A quick “done” after someone acts: saved, copied, added, sent.",
    "News people don't need to act on and can safely miss.",
    "A confirmation that should not interrupt what they do next.",
  ],
  notFor: [
    "A problem or anything people must act on: use an alert, which stays on screen.",
    "A decision or a question: use a dialog.",
    "A mistake in a form field: use that field's error text.",
  ],
  choose: [
    "A toast is for confirmations. An alert is for things that need attention.",
    "If people would be worse off for missing the message, it is not a toast.",
  ],
  pairs: [
    ["Keep it to a few words: “Nominee saved”.", "Write a full sentence with details. It leaves before it can be read."],
    ["Say what just happened, in the past tense: “Add-on added”.", "Say something vague like “Success”."],
    ["Show it after the action has really gone through.", "Show “Saved” the moment the button is pressed, before you know."],
    ["Show a failure in an alert, next to what failed.", "Show a failure in a toast that leaves after 3 seconds."],
  ],
  a11y: [
    "Screen readers read a toast out when they are free, without moving focus. People keep their place on the page.",
    "A toast leaves after about 3 seconds and can't be paused, so never make it the only place a piece of information lives.",
    "A toast can't be pressed and holds no buttons or links.",
    "For people who have asked their device for less motion, the toast fades in without sliding.",
  ],

  importLine: "",
  props: [
    { prop: "text", choices: ["text"], fallback: "–", note: "The one thing toast() takes: toast(\"Nominee saved\"). One short line." },
  ],
  compose: [
    "Umbrella has a stylesheet for this in @acko/css, but it can't be used yet. What you see on this page is built for this site from Umbrella's tokens, to show how it should look and behave.",
    "toast(text) is a function, not a tag. Call it from the handler that runs when the action succeeds.",
    "A toast shows text only, with a tick. It takes no title, no button and no other kind.",
  ],
  tokens: ["--tooltipBg", "--tooltipText", "--elevationModal", "--radiusFull", "--zToast"],
};
