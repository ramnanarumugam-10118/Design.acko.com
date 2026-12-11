import { Alert } from "@acko/alert";
import { AI_TOOLS } from "../lib/site";
import { A, Go, P, Section, Small, StandIn, TwoLists } from "../ui/basics";
import { ActionSteps, Page } from "../ui/page";
import { NextStep } from "./Tools";

/** Build a screen with AI: an article page (title, lead, sections, "On this page").
    It ends the way the other actions do: with "Check if it can ship".
    Other pages link to its sections as `screen/{id}`, e.g. `screen/check` for the UI checker. */
export function Screen() {
  return (
    <Page
      title="Build a screen with AI"
      lead={`Set up once, build in ${AI_TOOLS}, then check if it can ship.`}
      owner="Ramnan"
      updated="2 Dec 2026"
      toc={[
        { id: "setup", label: "Set up, once" },
        { id: "can-i", label: "Can I build this myself?" },
        { id: "build", label: "Build" },
        { id: "check", label: "Check your screen" },
      ]}
    >
      <Section id="setup" title="Set up, once" lead={`You need Figma (the design app), ${AI_TOOLS} (the AI tool that writes the code) and the design-to-code tool that joins them.`}>
        <ActionSteps
          items={[
            {
              title: "Ask Ramnan for access to Figma and to ACKO's code.",
              note: "You know it worked when you can open ACKO's ready-made parts in Figma.",
              action: <StandIn variant="link" label="Ask for access" does="Opens a Slack message to Ramnan." />,
            },
            {
              title: `Install the design-to-code tool in ${AI_TOOLS}, and log in.`,
              note: "You know it worked when it shows your name. Stuck? Ask Ramnan.",
              action: <StandIn variant="link" label="Get the tool" does="Opens the install page for the design-to-code tool." />,
            },
            {
              title: "In the design-to-code tool, link your Figma file to a project.",
              note: "You know it worked when the project lists your file.",
              action: <StandIn variant="link" label="Open your projects" does="Opens the list of projects in the design-to-code tool." />,
            },
            {
              title: "Open the sample screen and run it.",
              note: "You know it worked when the sample screen looks like ACKO.",
              action: <StandIn variant="link" label="Open the sample" does="Opens the sample screen in the design-to-code tool." />,
            },
          ]}
        />
      </Section>

      <Section id="can-i" title="Can I build this myself?">
        <TwoLists
          left={{
            title: "Yes, on your own",
            tone: "green",
            items: ["Prototypes to show an idea", "Internal tools", "Screens built only from ready-made ACKO parts (buttons, cards, fields), used as they come"],
          }}
          right={{
            title: "Bring in a product designer",
            tone: "blue",
            items: ["A new set of screens customers will use, or a big redesign", "Payments, claims or sign-up", "A part that isn't among the ready-made ones", "Anything that needs testing with customers"],
          }}
        />
      </Section>

      <Section id="build" title="Build">
        <Alert variant="info" title={`This happens in ${AI_TOOLS}, not on this site.`}>
          Components is the list of ACKO's ready-made parts. Each part you can install has a line to copy into your AI tool, so it builds with the real part and not a look-alike.
        </Alert>
        <Go to="components">Components</Go>
      </Section>

      <Section id="check" title="Check your screen">
        <P>
          First run the ACKO UI checker, an add-on for the Chrome browser, on the screen you built. It finds problems in the build, such as a ready-made part that was changed.
        </P>
        <P>The checker doesn't give the final answer. Check if it can ship does: it asks what the checker said and a few questions about the screen, then tells you if it's ready, needs a review, or isn't ready.</P>
        <div className="flex flex-wrap items-start gap-16">
          <StandIn label="Get the checker" does="Opens the Chrome Web Store page for the ACKO UI checker." />
          <Small className="pt-10">
            Prefer a list? <A to="rule-ui/ru-list">UI rules checklist</A>
          </Small>
        </div>
      </Section>

      <NextStep title="Built it?" text="Find out if it can ship, and where to send it if it needs a review." to="check/screen" />
    </Page>
  );
}
