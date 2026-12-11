import { Card } from "@acko/card";
import { CardBody, CardTitle, Steps } from "../../../ui/basics";
import type { ComponentDoc } from "../../types";

/** The steps the playground picks from. */
const PLAY_STEPS = [
  { title: "Tell us what happened", note: "Answer a few questions in the app. It takes about 5 minutes." },
  { title: "Upload photos of the damage", note: "Four photos of the car and one of your driving licence." },
  { title: "Drop your car at a garage", note: "Pick any of our cashless garages. We pay the garage directly." },
  { title: "Follow the repair", note: "We tell you when work starts and when it is done." },
  { title: "Collect your car", note: "Check the repair, then drive away." },
];

export const steps: ComponentDoc = {
  slug: "steps",
  name: "Steps",
  tag: "Steps",
  pkg: null,
  source: "src/ui/basics.tsx",
  category: "display",
  summary: "A numbered list of things that happen in order.",
  keywords: "numbered list ordered sequence process how it works instructions stepper stages timeline guide",
  preview: () => (
    <div className="w-220">
      <Steps items={[{ title: "Report the damage" }, { title: "Upload photos" }, { title: "Get your money" }]} />
    </div>
  ),

  playground: {
    controls: [
      { kind: "choice", id: "count", label: "How many steps", options: ["2", "3", "4", "5"], initial: "3" },
      { kind: "bool", id: "notes", label: "A note under each title", initial: true },
    ],
    render: (v) => (
      <div className="w-400 max-w-full">
        <Steps items={PLAY_STEPS.slice(0, Number(v.count)).map((step) => (v.notes === true ? step : { title: step.title }))} />
      </div>
    ),
    // Not shown: Steps can't be used outside this site yet, so the page offers no code.
    code: () => "",
  },

  examples: [
    {
      id: "claim",
      title: "How a claim works",
      note: "Each step has a title. The note under it is optional.",
      code: `<Steps
  items={[
    { title: "Tell us what happened", note: "Answer a few questions in the app. It takes about 5 minutes." },
    { title: "Upload photos of the damage", note: "Four photos of the car and one of your driving licence." },
    { title: "Drop your car at a garage", note: "Pick any of our cashless garages. We pay the garage directly." },
    { title: "Collect your car", note: "We tell you as soon as the repair is done." },
  ]}
/>`,
      render: () => (
        <Steps
          items={[
            { title: "Tell us what happened", note: "Answer a few questions in the app. It takes about 5 minutes." },
            { title: "Upload photos of the damage", note: "Four photos of the car and one of your driving licence." },
            { title: "Drop your car at a garage", note: "Pick any of our cashless garages. We pay the garage directly." },
            { title: "Collect your car", note: "We tell you as soon as the repair is done." },
          ]}
        />
      ),
    },
    {
      id: "short",
      title: "Titles only",
      note: "For short steps, leave the notes out.",
      code: `<Steps
  items={[
    { title: "Enter your bike number" },
    { title: "Pick a plan" },
    { title: "Pay ₹1,299" },
  ]}
/>`,
      render: () => <Steps items={[{ title: "Enter your bike number" }, { title: "Pick a plan" }, { title: "Pay ₹1,299" }]} />,
    },
    {
      id: "in-card",
      title: "In a card",
      note: "Under a card title, to say what happens next.",
      code: `<div className="w-360 max-w-full">
  <Card>
    <div className="acko-card__body">
      <Typography as="h3" textStyle="heading-lg" className="acko-card__title">What happens next</Typography>
      <Steps
        items={[
          { title: "We check your documents", note: "Within 24 hours." },
          { title: "A doctor calls you", note: "A 10-minute call about your health." },
          { title: "Your health cover starts" },
        ]}
      />
    </div>
  </Card>
</div>`,
      render: () => (
        <div className="w-360 max-w-full">
          <Card>
            <CardBody>
              <CardTitle>What happens next</CardTitle>
              <Steps
                items={[
                  { title: "We check your documents", note: "Within 24 hours." },
                  { title: "A doctor calls you", note: "A 10-minute call about your health." },
                  { title: "Your health cover starts" },
                ]}
              />
            </CardBody>
          </Card>
        </div>
      ),
    },
  ],

  when: [
    "Explaining how something works, like raising a claim or renewing a policy.",
    "Telling people what happens next, after they pay or send documents.",
    "Instructions people follow one at a time.",
  ],
  notFor: [
    "Showing how far along someone is in a flow: use a segmented progress.",
    "A list with no order: use a plain bulleted list.",
    "Switching between views: use tabs.",
  ],
  pairs: [
    ["Start each step with a verb: “Upload photos of the damage”.", "Name steps with nouns: “Photo upload”."],
    ["Keep each step to one action.", "Pack two or three actions into one step."],
    ["Put the extra detail in the note.", "Write a whole paragraph as the title."],
    ["Keep to between three and six steps.", "List ten steps. Group them, or split the task."],
  ],
  a11y: [
    "It is a real numbered list, so screen readers say how many steps there are and which one they are on.",
    "The number badges are hidden from screen readers. The list already counts the steps for them.",
    "Steps only show information. Nothing in them takes focus or can be pressed.",
  ],

  importLine: "",
  props: [
    { prop: "items", choices: ["a list of { title, note }"], fallback: "–", note: "Required. One per step, in order." },
    { prop: "items[].title", choices: ["text"], fallback: "–", note: "What to do, or what happens." },
    { prop: "items[].note", choices: ["text"], fallback: "–", note: "Optional. One line of detail under the title." },
  ],
  compose: [
    "Umbrella has a stylesheet for this in @acko/css, but it can't be used yet. What you see on this page is built for this site from Umbrella's tokens, to show how it should look and behave.",
    "Steps numbers the items for you. Don't type numbers into the titles.",
    "It only lists the steps. It does not track which step someone is on.",
    "It stops growing at a comfortable reading width, so long notes stay easy to read.",
  ],
  tokens: ["--surfaceBrandSubtle", "--textBrandDefault", "--radiusFull"],
};
