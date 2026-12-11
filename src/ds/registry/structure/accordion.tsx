import { Accordion, AccordionItem } from "@acko/accordion";
import type { AccordionSize, AccordionType } from "@acko/accordion";
import { Surface } from "@acko/surface";
import type { ComponentDoc } from "../../types";
import { nest } from "../display/snippet";

const IMPORT = `import { Accordion, AccordionItem } from "@acko/accordion";`;

/** One item in the playground code. */
function item(value: string, title: string, body: string, disabled = false): string {
  return `<AccordionItem value="${value}" title="${title}"${disabled ? " disabled" : ""}>\n  ${body}\n</AccordionItem>`;
}

export const accordion: ComponentDoc = {
  slug: "accordion",
  name: "Accordion",
  tag: "Accordion",
  pkg: "@acko/accordion",
  category: "layout",
  summary: "A stack of titles that each open to show more, so a long page stays short.",
  keywords: "collapse expand faq questions answers disclosure sections show more hide details toggle panel accordionitem",
  fit: "tall",
  preview: () => (
    <div className="w-240">
      <Accordion type="single" defaultValue="cover">
        <AccordionItem value="cover" title="What is covered?">
          Accidents, theft, fire and floods.
        </AccordionItem>
        <AccordionItem value="claim" title="How do I claim?">
          From the app, in about 5 minutes.
        </AccordionItem>
      </Accordion>
    </div>
  ),

  playground: {
    fill: true,
    controls: [
      { kind: "choice", id: "type", label: "Type", options: ["single", "multiple"], initial: "single" },
      { kind: "choice", id: "size", label: "Size", options: ["sm", "md", "lg"], initial: "sm" },
      { kind: "bool", id: "collapsible", label: "The open one can be closed (single only)", initial: true },
      { kind: "bool", id: "disabled", label: "Disable the last item", initial: false },
    ],
    render: (v) => (
      <div className="m-auto w-full max-w-480">
        <Accordion key={`${v.type}-${v.collapsible}`} type={v.type as AccordionType} size={v.size as AccordionSize} collapsible={v.collapsible === true} defaultValue="cover">
          <AccordionItem value="cover" title="What does my car policy cover?">
            Accidents, theft, fire and floods, plus harm to other people and their property.
          </AccordionItem>
          <AccordionItem value="claim" title="How do I raise a claim?">
            Open the app, choose your car and tell us what happened. It takes about 5 minutes.
          </AccordionItem>
          <AccordionItem value="transfer" title="Can I move my policy to a new owner?" disabled={v.disabled === true}>
            Yes. Share the new owner's details and the sale papers, and we transfer the policy within 14 days.
          </AccordionItem>
        </Accordion>
      </div>
    ),
    code: (v) =>
      `${IMPORT}\n\n` +
      nest(
        "Accordion",
        { type: v.type, size: v.size, collapsible: v.type === "single" ? v.collapsible : undefined, defaultValue: "cover" },
        [
          item("cover", "What does my car policy cover?", "Accidents, theft, fire and floods, plus harm to other people and their property."),
          item("claim", "How do I raise a claim?", "Open the app, choose your car and tell us what happened. It takes about 5 minutes."),
          item("transfer", "Can I move my policy to a new owner?", "Yes. Share the new owner's details and the sale papers, and we transfer the policy within 14 days.", v.disabled === true),
        ],
        { size: "sm", collapsible: true },
      ),
  },

  examples: [
    {
      id: "single",
      title: "One open at a time",
      note: "With type single, opening a section closes the one that was open. defaultValue names the section that starts open.",
      fill: true,
      code: `<Accordion type="single" defaultValue="cover">
  <AccordionItem value="cover" title="What does my car policy cover?">
    Accidents, theft, fire and floods, plus harm to other people and their property.
  </AccordionItem>
  <AccordionItem value="claim" title="How do I raise a claim?">
    Open the app, choose your car and tell us what happened. It takes about 5 minutes.
  </AccordionItem>
  <AccordionItem value="bonus" title="What is a no-claim bonus?">
    A discount on your next premium for every year you don't claim. It can grow up to 50%.
  </AccordionItem>
</Accordion>`,
      render: () => (
        <Accordion type="single" defaultValue="cover">
          <AccordionItem value="cover" title="What does my car policy cover?">
            Accidents, theft, fire and floods, plus harm to other people and their property.
          </AccordionItem>
          <AccordionItem value="claim" title="How do I raise a claim?">
            Open the app, choose your car and tell us what happened. It takes about 5 minutes.
          </AccordionItem>
          <AccordionItem value="bonus" title="What is a no-claim bonus?">
            A discount on your next premium for every year you don't claim. It can grow up to 50%.
          </AccordionItem>
        </Accordion>
      ),
    },
    {
      id: "multiple",
      title: "Several open at once",
      note: "With type multiple, each section opens and closes on its own. Pass a list to defaultValue to start with more than one open.",
      fill: true,
      code: `<Accordion type="multiple" size="md" defaultValue={["hospital", "daycare"]}>
  <AccordionItem value="hospital" title="Hospital stays">
    Room rent, doctor fees, medicines and tests for any stay longer than 24 hours.
  </AccordionItem>
  <AccordionItem value="daycare" title="Day-care treatments">
    Treatments that need less than 24 hours in hospital, like cataract surgery or dialysis.
  </AccordionItem>
  <AccordionItem value="ambulance" title="Ambulance">
    The cost of an ambulance to the nearest hospital, up to ₹2,000 for each stay.
  </AccordionItem>
</Accordion>`,
      render: () => (
        <Accordion type="multiple" size="md" defaultValue={["hospital", "daycare"]}>
          <AccordionItem value="hospital" title="Hospital stays">
            Room rent, doctor fees, medicines and tests for any stay longer than 24 hours.
          </AccordionItem>
          <AccordionItem value="daycare" title="Day-care treatments">
            Treatments that need less than 24 hours in hospital, like cataract surgery or dialysis.
          </AccordionItem>
          <AccordionItem value="ambulance" title="Ambulance">
            The cost of an ambulance to the nearest hospital, up to ₹2,000 for each stay.
          </AccordionItem>
        </Accordion>
      ),
    },
    {
      id: "boxed",
      title: "In a box, with one item switched off",
      note: "An accordion has no box of its own. A surface with rounded corners gives it one. A disabled item can't be opened.",
      fill: true,
      code: `<Surface variant="secondary" className="rounded-3xl">
  <Accordion type="single" size="md">
    <AccordionItem value="baggage" title="Lost or delayed baggage">
      We pay for essentials if your bags are more than 6 hours late, and for the bags if they are lost.
    </AccordionItem>
    <AccordionItem value="medical" title="Medical emergencies abroad">
      Hospital bills up to the limit of your plan, paid directly to the hospital.
    </AccordionItem>
    <AccordionItem value="cancel" title="Trip cancellation (not in your plan)" disabled>
      Upgrade your plan to add cover for a cancelled trip.
    </AccordionItem>
  </Accordion>
</Surface>`,
      render: () => (
        <Surface variant="secondary" className="rounded-3xl">
          <Accordion type="single" size="md">
            <AccordionItem value="baggage" title="Lost or delayed baggage">
              We pay for essentials if your bags are more than 6 hours late, and for the bags if they are lost.
            </AccordionItem>
            <AccordionItem value="medical" title="Medical emergencies abroad">
              Hospital bills up to the limit of your plan, paid directly to the hospital.
            </AccordionItem>
            <AccordionItem value="cancel" title="Trip cancellation (not in your plan)" disabled>
              Upgrade your plan to add cover for a cancelled trip.
            </AccordionItem>
          </Accordion>
        </Surface>
      ),
    },
  ],

  when: [
    "Questions and answers, where each person needs only one or two.",
    "Long details most people skip, like what a plan does not cover.",
    "Several sections on a small screen, so people see all the titles at once.",
  ],
  notFor: [
    "Content everyone needs to read: show it on the page.",
    "Switching between a few equal views: use tabs.",
    "Things that happen in order: use steps.",
  ],
  choose: [
    "single keeps the page short: one section open at a time. multiple lets people open several and compare.",
    "sm is the default and suits cards and side panels. Use md or lg on a page of its own, like a help page.",
    "Turn collapsible off when one section should always stay open.",
  ],
  pairs: [
    ["Write the title as the question people would ask.", "Write a title like “More information”."],
    ["Start with the section most people need already open.", "Hide something everyone needs inside a closed section."],
    ["Keep each answer short.", "Put an accordion inside an accordion."],
    ["Give the whole accordion one box, if it needs a box at all.", "Wrap every item in a card of its own."],
  ],
  a11y: [
    "Each title is a button. Enter or Space opens and closes it, and it tells screen readers whether its section is open.",
    "A disabled item can't be opened and is skipped by the Tab key.",
    "A closed section is folded away, not removed. Screen readers can still read it, and the Tab key still reaches any link inside it. Keep links and buttons out of the answers.",
    "For people who have asked their device for less motion, sections open and close without the slide.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "type", choices: ["single", "multiple"], fallback: "–", note: "Required. One section open at a time, or any number." },
    { prop: "size", choices: ["sm", "md", "lg"], fallback: "sm", note: "Sets the height, padding and text size of every item." },
    { prop: "defaultValue", choices: ["a value, or a list of values"], fallback: "–", note: "The sections that start open." },
    { prop: "collapsible", choices: ["true", "false"], fallback: "true", note: "Single only. Whether the open section can be closed." },
    { prop: "value", choices: ["a value, or a list of values"], fallback: "–", note: "The open sections, when you keep them in state yourself. Use with onChange." },
    { prop: "onChange", choices: ["a function"], fallback: "–", note: "Gets the list of open sections after every change." },
    { prop: "value (item)", choices: ["a short word"], fallback: "–", note: "On AccordionItem. Required. Different for each item." },
    { prop: "title", choices: ["text"], fallback: "–", note: "On AccordionItem. Required. The line people press." },
    { prop: "disabled", choices: ["true", "false"], fallback: "false", note: "On AccordionItem. Greyed out and can't be opened." },
  ],
  compose: [
    "Accordion holds the items. Each AccordionItem needs a value that no other item has, and a title.",
    "The accordion fills the width of its parent and draws a line under each item. It has no box of its own. For a boxed look, place it on a surface with rounded corners.",
    "The answer is styled as body text for you. Plain text needs no Typography.",
    "Keep the answers to text where you can. Cards never go inside cards, so keep cards out of an accordion that sits in one.",
  ],
};
