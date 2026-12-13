import { Alert } from "@acko/alert";
import { ArrowRight, Clipboard, Download } from "@acko/icons";
import { ACKO_RULE, IT_PORTAL, SKILLS_ZIP } from "../lib/setup";
import { A, Ic, P, Section, Small, StandIn, Steps } from "../ui/basics";
import { copyText } from "../ui/feedback";
import { ActionSteps, Page } from "../ui/page";
import { NextStep } from "./Tools";

/** The link at the end of a set-up step: a label with an icon after it. */
const ACTION = "ad-link ad-cta acko-text-label-md-medium";

/** Build a screen with AI: the steps from ACKO's design-to-code SOP, as two short lists.
    Each set-up step keeps its link at the right end of its row, so the three links line up to scan and click.
    It ends the way the other actions do: with "Check if it can ship".
    Other pages link to its sections as `screen/{id}`, e.g. `screen/check` for the UI checker. */
export function Screen() {
  return (
    <Page
      title="Build a screen with AI"
      lead="Set up Claude Code once. After that, every screen is the same five steps, from a prompt to a dev handoff."
      owner="Design system team"
      updated="14 Dec 2026"
      toc={[
        { id: "setup", label: "Set up, once" },
        { id: "build", label: "Build a screen" },
        { id: "check", label: "Check your screen" },
      ]}
    >
      <Section id="setup" title="Set up, once" lead="About five minutes. Do this before you build your first screen.">
        <ActionSteps
          side
          items={[
            {
              title: "Raise a request with the IT team.",
              note: "Ask for Claude Code on ACKO's enterprise plan. Don't use a personal account.",
              action: (
                <a className={ACTION} href={IT_PORTAL} target="_blank" rel="noreferrer">
                  Open the IT Services portal
                  <Ic>
                    <ArrowRight />
                  </Ic>
                </a>
              ),
            },
            {
              title: "Add the ACKO rule to Claude Code.",
              note: "Paste it into Claude Code and send.",
              action: (
                <button type="button" className={ACTION} onClick={() => void copyText(ACKO_RULE, "ACKO rule copied")}>
                  Copy the ACKO rule
                  <Ic>
                    <Clipboard />
                  </Ic>
                </button>
              ),
            },
            {
              title: "Install ACKO's design skill files.",
              note: "Unzip into ~/.claude/skills/acko-design-system, then start a new session.",
              action: (
                <a className={ACTION} href={SKILLS_ZIP} download>
                  Download the skill files
                  <Ic>
                    <Download />
                  </Ic>
                </a>
              ),
            },
          ]}
        />
      </Section>

      <Section id="build" title="Build a screen">
        <Alert variant="warning" title="Connect to the ACKO Dev VPN first">
          Without it, the install hangs or fails.
        </Alert>
        <Steps
          items={[
            {
              title: "Prompt Claude.",
              note: "Describe the screen in plain words and include “ACKO”, like “Build an ACKO claims status page”. Be specific about the layout.",
            },
            {
              title: "Claude builds the screen.",
              note: "It sets up the project if it needs to, and writes the screen with ACKO's components. This takes 30 seconds to 2 minutes.",
            },
            {
              title: "Review it in the browser.",
              note: "Claude starts the screen and gives you a link. Check the layout, the type, the spacing, a smaller window and dark mode.",
            },
            {
              title: "Review with design.",
              note: "A designer does a final visual pass: components, icons, tokens and edge cases.",
            },
            {
              title: "Hand off to dev.",
              note: "Create a branch, push it and share the link with short notes or a Loom. Dev reviews, merges and ships.",
            },
          ]}
        />
        <Small>Stuck? Ask in #design-systems on Slack.</Small>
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
