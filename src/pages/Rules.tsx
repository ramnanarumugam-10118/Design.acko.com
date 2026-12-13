import { useEffect } from "react";
import { Button } from "@acko/button";
import { ArrowRight } from "@acko/icons";
import { Typography } from "@acko/typography";
import { go, jumpTo } from "../lib/router";
import { CHECKLIST, REVIEWER, WORDS, reasonsFor, type Subject } from "../lib/rules";
import { changesFor } from "../lib/site";
import { A, DoDont, LinkCard, P, Section, Small, StandIn, Steps, TwoLists } from "../ui/basics";
import { Page, type TocItem } from "../ui/page";
import { AskReviewer, SafeArea } from "../ui/rules";
import { DataTable } from "../ui/table";

/** Guidelines: the landing page for the three rule pages. */
export function RulesHome() {
  return (
    <Page
      title="Guidelines"
      lead="What can ship as it is, what needs a review, and who reviews it. The same rules for PMs, designers and everyone else, and the same ones “Check if it can ship” uses."
      owner="Design system team"
      updated="2 Dec 2026"
    >
      <div className="grid grid-cols-3 gap-16">
        <LinkCard as="h2" to="rule-copy" title="Copy rules" desc="Reviewed by a content designer" />
        <LinkCard as="h2" to="rule-image" title="Image rules" desc="Reviewed by a visual designer" />
        <LinkCard as="h2" to="rule-ui" title="UI rules" desc="Reviewer: the design help channel, until a person is named" />
      </div>
    </Page>
  );
}

type RuleId = "copy" | "image" | "ui";

interface Rule {
  /** The same rules feed "Check if it can ship": reasons, checklist and reviewer come from lib/rules. */
  subject: Subject;
  title: string;
  lead: string;
  /** null = no owner named yet. */
  owner: string | null;
  updated: string;
  /** Section ids. Other pages link to these (e.g. rule-copy/rc-list), so they stay as they are. */
  ids: { ship: string; dd: string; list: string; words?: string; safe?: string; code: string; ask: string };
  /** The real button, and the address it opens. */
  button: string;
  to: string;
  pairs: [string, string][];
  pairsNote?: string;
  /** How the skill file is named in a sentence: "copy", "image", "UI". */
  skill: string;
}

const RULES: Record<RuleId, Rule> = {
  copy: {
    subject: "copy",
    title: "Copy rules",
    lead: "When copy can ship as it is, and when a content designer needs to see it.",
    owner: "Content design",
    updated: "2 Dec 2026",
    ids: { ship: "rc-ship", dd: "rc-dd", list: "rc-list", words: "rc-words", code: "rc-code", ask: "rc-ask" },
    button: "Check your copy",
    to: "check/copy",
    pairs: [
      ["“Your claim is approved. Money reaches your account in 2 days.”", "“Your indemnity claim has been processed successfully!!”"],
      ["Button: “Renew now”", "Button: “Click here to proceed”"],
      ["“Your card was declined. Try again or use another way to pay.”", "“You entered the wrong card details.”"],
      ["“₹500”, “2 days”", "“five hundred rupees”, “two days”"],
    ],
    pairsNote: "Sample pairs.",
    skill: "copy",
  },

  image: {
    subject: "image",
    title: "Image rules",
    lead: "When an image can ship as it is, and when a visual designer needs to see it.",
    owner: "Visual design",
    updated: "28 Nov 2026",
    ids: { ship: "ri-ship", dd: "ri-dd", list: "ri-list", safe: "ri-safe", code: "ri-code", ask: "ri-ask" },
    button: "Check your image",
    to: "check/image",
    pairs: [
      ["Use brand colours and the approved presets", "Stretch, recolour or edit the logo"],
      ["Show real, diverse Indian people in everyday situations", "Show accidents, injuries or distress graphically"],
      ["Keep text inside the safe area and readable on a phone", "Crowd the image with text"],
      ["Leave clear space around the logo", "Ship AI mistakes: extra fingers, warped faces, garbled text"],
    ],
    skill: "image",
  },

  ui: {
    subject: "screen",
    title: "UI rules",
    lead: "When a screen can ship as it is, and when it needs a review.",
    owner: null,
    updated: "2 Dec 2026",
    ids: { ship: "ru-ship", dd: "ru-dd", list: "ru-list", code: "ru-code", ask: "ru-ask" },
    button: "Check your screen",
    to: "check/screen",
    pairs: [
      ["Use ready-made ACKO parts as they are", "Change how a ready-made part looks or works"],
      ["Design every state: no data, loading, an error and very long text", "Hide price or cover details behind extra taps"],
      ["Make buttons big enough to tap: at least 44 px", "Put more than one main button on a screen"],
    ],
    skill: "UI",
  },
};

/** The section a "what changed" link opens at. */
const CHANGES_ID = "changes";

function tocOf(rule: Rule, changed: boolean): TocItem[] {
  const { ids } = rule;
  return [
    ...(changed ? [{ id: CHANGES_ID, label: "What changed" }] : []),
    { id: ids.ship, label: "Can it ship without a review?" },
    { id: ids.dd, label: "Do and don't" },
    ...(ids.safe ? [{ id: ids.safe, label: "The safe area" }] : []),
    { id: ids.list, label: "The checklist" },
    ...(ids.words ? [{ id: ids.words, label: "Words we use" }] : []),
    { id: ids.code, label: "Building it in code?" },
    { id: ids.ask, label: "How to ask for a review" },
  ];
}

const HOW: Record<"look" | "auto" | "asked", string> = {
  look: "",
  auto: "Checked for you when you paste your copy.",
  asked: "Asked as a question in the check.",
};

/** Copy, image and UI rules: one article page each, built from the same parts. */
export function RulePage({ id, section }: { id: RuleId; section?: string }) {
  const rule = RULES[id];
  const { ids, subject } = rule;
  const who = REVIEWER[subject];
  const reasons = reasonsFor(subject);
  const changes = changesFor(`rule-${id}`);

  // An address like rule-copy/rc-list opens the page at that section.
  useEffect(() => {
    if (section && (section === CHANGES_ID || Object.values(RULES[id].ids).includes(section))) jumpTo(section);
  }, [id, section]);

  return (
    <Page
      key={id}
      title={rule.title}
      lead={rule.lead}
      crumbs={[{ label: "Guidelines", to: "rules" }, { label: rule.title }]}
      owner={rule.owner}
      updated={rule.updated}
      toc={tocOf(rule, changes.length > 0)}
    >
      {changes.length > 0 && (
        <Section id={CHANGES_ID} title="What changed">
          <ul className="ad-list acko-text-body-lg-regular">
            {changes.map((change) => (
              <li key={change.text}>
                <Typography as="span" textStyle="body-lg-medium">
                  {change.date}:
                </Typography>{" "}
                {change.text}.
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id={ids.ship} title="Can it ship without a review?">
        <TwoLists
          left={{ title: "Ships as it is", tone: "green", items: reasons.filter((r) => r.outcome === "ship").map((r) => r.rule) }}
          right={{
            title: `Needs a review by ${who.name}`,
            tone: "blue",
            items: reasons.filter((r) => r.outcome === "review").map((r) => r.rule),
            note: who.turnaround ? capital(who.turnaround) : who.note,
          }}
        />
        <Small>Something from both lists? Then it needs a review. Not sure which list it's on? Then it needs a review too.</Small>
        <div className="flex flex-wrap items-center gap-16">
          <Button variant="primary" size="sm" iconRight={<ArrowRight />} onClick={() => go(rule.to)}>
            {rule.button}
          </Button>
          {subject === "screen" && (
            <Small>
              Run the ACKO UI checker first. <A to="screen">Build a screen with AI</A> says how to get it.
            </Small>
          )}
        </div>
      </Section>

      <Section id={ids.dd} title="Do and don't">
        <DoDont pairs={rule.pairs} />
        {rule.pairsNote && <Small>{rule.pairsNote}</Small>}
      </Section>

      {ids.safe && (
        <Section id={ids.safe} title="The safe area" lead="The middle part of an image that is never cropped or covered, whatever screen it is shown on. Keep text and logos inside it.">
          <div className="grid grid-cols-2 gap-16">
            <SafeArea kind="do" />
            <SafeArea kind="dont" />
          </div>
          <Small>The drawings are not to scale. The exact size of the safe area for each placement isn't on this page yet. Until it is, ask a visual designer.</Small>
          <div className="flex">
            <AskReviewer subject="image" />
          </div>
        </Section>
      )}

      <Section id={ids.list} title="The checklist" lead="“Check if it can ship” asks these same things, and the reviewer checks them too.">
        <ul className="ad-list acko-text-body-lg-regular">
          {CHECKLIST[subject].map((item) => (
            <li key={item.id}>
              {item.text}
              {HOW[item.how] && (
                <Typography as="span" textStyle="body-md-regular" color="secondary">
                  {" "}
                  · {HOW[item.how]}
                </Typography>
              )}
            </li>
          ))}
        </ul>
      </Section>

      {ids.words && (
        <Section id={ids.words} title="Words we use" lead="The check looks for the words on the right in the copy you paste.">
          <DataTable head={["Say", "Not"]} rows={WORDS.map((word) => [word.say, `“${word.not}”`])} />
        </Section>
      )}

      <Section id={ids.code} title="Building it in code?">
        <P>
          Download the {rule.skill} skill file and add it to your AI coding tool. It follows these {rule.skill} rules for you, so there's nothing else to set up.
        </P>
        <Steps
          items={[
            { title: "Download the skill file." },
            { title: "Add it to your AI tool's skills folder (Claude Code, Cursor or similar)." },
            { title: "Build as usual. The tool applies the rules and flags anything that needs a review." },
          ]}
        />
        <div className="flex">
          <StandIn label="Download skill file" does={`Downloads the ${rule.skill} skill file.`} />
        </div>
      </Section>

      <Section id={ids.ask} title="How to ask for a review">
        <P>{who.note ? `${who.note} ${who.send}` : who.send}</P>
        <div className="flex">
          <AskReviewer subject={subject} />
        </div>
      </Section>
    </Page>
  );
}

function capital(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
