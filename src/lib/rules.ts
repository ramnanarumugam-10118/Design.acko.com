import { DS_VERSION } from "./site";

/* The rules for copy, images and screens, in one place.
   "Check if it can ship" and the three rule pages both read from here, so they can't disagree:
   the same reasons for a review, the same checklist, the same words to avoid. */

export type Subject = "copy" | "image" | "screen";

export const SUBJECTS: { id: Subject; label: string }[] = [
  { id: "copy", label: "Copy" },
  { id: "image", label: "Image" },
  { id: "screen", label: "Screen" },
];

/* ── Who reviews ──────────────────────────────────────────── */

export interface Reviewer {
  /** As it reads after "Needs a review by …". */
  name: string;
  /** false = no set reviewer yet, so reviews go to the design help channel. */
  named: boolean;
  /** The button that reaches them, and what the real one would do. */
  ask: string;
  does: string;
  /** What to send. */
  send: string;
  /** How long a review usually takes. Not confirmed by the owners yet. */
  turnaround?: string;
  note?: string;
}

export const REVIEWER: Record<Subject, Reviewer> = {
  copy: {
    name: "a content designer",
    named: true,
    ask: "Message a content designer",
    does: "Opens a Slack message to a content designer.",
    send: "Send the copy, where it appears and a screenshot.",
    turnaround: "usually 2 working days (not confirmed yet)",
  },
  image: {
    name: "a visual designer",
    named: true,
    ask: "Message a visual designer",
    does: "Opens a Slack message to a visual designer.",
    send: "Send the image and where it will be used.",
    turnaround: "usually 2 working days (not confirmed yet)",
  },
  screen: {
    name: "the design team",
    named: false,
    ask: "Ask design help",
    does: "Opens the design help channel in Slack.",
    send: "Post the screen in the design help channel and say what it is for.",
    note: "Screens have no set reviewer yet, so reviews go to the design help channel.",
  },
};

/* ── What decides the answer ──────────────────────────────── */

export interface Reason {
  outcome: "review" | "ship";
  /** On the rule page, in the "ships as it is" or "needs a review" list. */
  rule: string;
  /** In the answer table, after "If your copy is…". */
  row: string;
  /** In the answer: why. */
  why: string;
  /** In the answer, when the person chose "Not sure". */
  unsure?: string;
}

const REASONS: Record<Subject, Record<string, Reason>> = {
  copy: {
    campaign: {
      outcome: "review",
      rule: "Marketing campaigns",
      row: "For a marketing campaign",
      why: "It's for a marketing campaign.",
    },
    topic: {
      outcome: "review",
      rule: "Money, claims, policy terms, health or legal",
      row: "About money, claims, policy terms, health or legal",
      why: "It's about money, claims, policy terms, health or legal.",
      unsure: "You weren't sure whether it's about money, claims, policy terms, health or legal.",
    },
    journey: {
      outcome: "review",
      rule: "New customer journeys",
      row: "Part of a new customer journey",
      why: "It's part of a new customer journey.",
      unsure: "You weren't sure whether it's part of a new customer journey.",
    },
    template: {
      outcome: "ship",
      rule: "Made from a template, with only the words changed",
      row: "From a template, with only the words changed",
      why: "It was made from a template, with only the words changed.",
    },
    internal: {
      outcome: "ship",
      rule: "Internal tools and text customers don't see",
      row: "Internal only",
      why: "It's internal only.",
    },
    edit: {
      outcome: "ship",
      rule: "Small edits to copy already approved",
      row: "A small edit to copy already approved",
      why: "It's a small edit to copy that was already approved.",
    },
  },
  image: {
    marketing: {
      outcome: "review",
      rule: "Campaign and marketing images",
      row: "For a campaign, marketing or social",
      why: "It's for marketing, social or a campaign.",
    },
    people: {
      outcome: "review",
      rule: "Shows people, vehicles or a health situation",
      row: "Showing people, vehicles or a health situation",
      why: "It shows people, vehicles or a health situation.",
      unsure: "You weren't sure whether it shows people, vehicles or a health situation.",
    },
    format: {
      outcome: "review",
      rule: "A new format with no template",
      row: "A new format with no template",
      why: "It's a new format with no template.",
    },
    template: {
      outcome: "ship",
      rule: "Made from a Pixagen template, without resizing it",
      row: "From a Pixagen template, without resizing it",
      why: "It was made from a Pixagen template, without resizing it.",
    },
    internal: {
      outcome: "ship",
      rule: "Internal presentations and docs",
      row: "For an internal presentation or doc",
      why: "It's for an internal presentation or doc.",
    },
  },
  screen: {
    flow: {
      outcome: "review",
      rule: "A new set of screens that customers will use",
      row: "A new set of screens that customers will use",
      why: "It's a new set of screens that customers will use.",
      unsure: "You weren't sure whether it's a new set of screens for customers.",
    },
    changed: {
      outcome: "review",
      rule: "Any ready-made ACKO part that was changed, or a part made from scratch",
      row: "Using a part that was changed or made from scratch",
      why: "It uses a part that was changed or made from scratch.",
      unsure: "You weren't sure whether it uses only ready-made ACKO parts.",
    },
    area: {
      outcome: "review",
      rule: "Changes to payments, claims or sign-up",
      row: "A change to payments, claims or sign-up",
      why: "It changes payments, claims or sign-up.",
      unsure: "You weren't sure whether it changes payments, claims or sign-up.",
    },
    flagged: {
      outcome: "review",
      rule: "Anything the ACKO UI checker flags",
      row: "Flagged by the ACKO UI checker",
      why: "The ACKO UI checker flagged something.",
    },
    unchecked: {
      outcome: "review",
      rule: "A screen the ACKO UI checker hasn't been run on",
      row: "Not run through the ACKO UI checker yet",
      why: "The ACKO UI checker hasn't been run on it.",
    },
    library: {
      outcome: "ship",
      rule: "Screens built only from ready-made ACKO parts, used as they come",
      row: "Built only from ready-made ACKO parts",
      why: "It's built only from ready-made ACKO parts.",
    },
    internal: {
      outcome: "ship",
      rule: "Internal tools",
      row: "An internal tool",
      why: "It's an internal tool.",
    },
  },
};

/** The reasons for one subject, in reading order: every review reason, then every "ships as it is". */
export function reasonsFor(subject: Subject): Reason[] {
  const all = Object.values(REASONS[subject]);
  return [...all.filter((r) => r.outcome === "review"), ...all.filter((r) => r.outcome === "ship")];
}

/* ── The questions the check asks ─────────────────────────── */

export interface Option {
  value: string;
  label: string;
}

export interface Question {
  k: string;
  q: string;
  o: Option[];
}

const YNU: Option[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "unsure", label: "Not sure" },
];

const YN: Option[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

export const QUESTIONS: Record<Subject, Question[]> = {
  copy: [
    {
      k: "where",
      q: "Where will people see it?",
      o: [
        { value: "app", label: "In the app or on the website" },
        { value: "notif", label: "Notification or email" },
        { value: "campaign", label: "Marketing campaign" },
        { value: "internal", label: "Internal only" },
      ],
    },
    { k: "topic", q: "Is it about money, claims, policy terms, health or legal? For example a price, a payment, a renewal or what a policy covers.", o: YNU },
    { k: "journey", q: "Is it part of a new customer journey, such as a new way to buy, renew or claim?", o: YNU },
    { k: "edit", q: "Is it a small edit to copy that was already approved?", o: YN },
    { k: "template", q: "Did you start from a template in the content tool and change only the words?", o: YN },
  ],
  image: [
    {
      k: "where",
      q: "Where will it be used?",
      o: [
        { value: "app", label: "In the app or on the website" },
        { value: "marketing", label: "Marketing, social or a campaign" },
        { value: "internal", label: "Internal presentation or doc" },
      ],
    },
    { k: "people", q: "Does it show people, vehicles or a health situation?", o: YNU },
    { k: "template", q: "Was it made from a Pixagen template, without resizing it?", o: YN },
  ],
  screen: [
    {
      k: "where",
      q: "Who will use it?",
      o: [
        { value: "customers", label: "Customers" },
        { value: "internal", label: "People at ACKO (internal tool)" },
      ],
    },
    { k: "lib", q: "Is it built only from ready-made ACKO parts (buttons, cards, fields), used as they come?", o: YNU },
    { k: "area", q: "Does it change payments, claims or sign-up?", o: YNU },
    { k: "flow", q: "Is it a new set of screens that customers will use?", o: YNU },
    {
      k: "checker",
      q: "What did the ACKO UI checker say?",
      o: [
        { value: "passed", label: "It passed" },
        { value: "flagged", label: "It flagged something" },
        { value: "notrun", label: "I haven't run it" },
      ],
    },
  ],
};

export type Answers = Record<string, string>;

/** Turns the answers into the reasons that apply. A review reason always wins over a "ships as it is". */
export function decide(subject: Subject, a: Answers): { needs: "review" | "ready"; why: string[] } {
  const r = REASONS[subject];
  const review: string[] = [];
  const ship: string[] = [];
  const ask = (reason: Reason, answer: string | undefined, yes = "yes") => {
    if (answer === yes) review.push(reason.why);
    else if (answer === "unsure" && reason.unsure) review.push(reason.unsure);
  };

  if (subject === "copy") {
    if (a.where === "campaign") review.push(r.campaign.why);
    ask(r.topic, a.topic);
    ask(r.journey, a.journey);
    if (a.where === "internal") ship.push(r.internal.why);
    if (a.edit === "yes") ship.push(r.edit.why);
    if (a.template === "yes") ship.push(r.template.why);
  } else if (subject === "image") {
    if (a.where === "marketing") review.push(r.marketing.why);
    ask(r.people, a.people);
    if (a.template === "no" && a.where !== "internal") review.push(r.format.why);
    if (a.where === "internal") ship.push(r.internal.why);
    if (a.template === "yes") ship.push(r.template.why);
  } else {
    ask(r.flow, a.flow);
    ask(r.changed, a.lib, "no");
    ask(r.area, a.area);
    if (a.checker === "flagged") review.push(r.flagged.why);
    if (a.checker === "notrun") review.push(r.unchecked.why);
    if (a.where === "internal") ship.push(r.internal.why);
    if (a.lib === "yes") ship.push(r.library.why);
  }

  if (review.length) return { needs: "review", why: review };
  if (ship.length) return { needs: "ready", why: ship };
  return { needs: "review", why: [subject === "copy" ? "It's for customers and wasn't made from a template." : "None of the reasons to ship it as it is apply."] };
}

/* ── The checklist ────────────────────────────────────────── */

export interface CheckItem {
  id: string;
  /** The line on the rule page, and what the check asks about. */
  text: string;
  /** "look": the person answers Yes, No or Not sure. "auto": worked out from the pasted copy.
      "asked": covered by one of the questions above. */
  how: "look" | "auto" | "asked";
  /** Help under the item: a do and a don't, or what to look for. */
  hint?: string;
  /** A page that helps answer it, shown after the hint. */
  link?: { to: string; label: string };
  /** After "Not sure": "You weren't sure whether {unsure}." */
  unsure?: string;
  /** After "No": what to change. */
  fix?: string;
}

export const CHECKLIST: Record<Subject, CheckItem[]> = {
  copy: [
    {
      id: "voice",
      text: "Sounds like ACKO: clear, short, no jargon",
      how: "look",
      hint: "Do: “Your claim is approved. Money reaches your account in 2 days.” Don't: “Your claim has been processed successfully!!”",
      unsure: "it sounds like ACKO",
      fix: "Rewrite it so it's clear and short, with no jargon. The do and don't pairs in Copy rules show how.",
    },
    {
      id: "terms",
      text: "Uses the right words for policies, claims and money",
      how: "look",
      hint: "Do: “claim”. Don't: “indemnity”.",
      unsure: "it uses the right words for policies, claims and money",
      fix: "Swap in the words ACKO uses. They're listed under “Words we use” in Copy rules.",
    },
    {
      id: "badnews",
      text: "If it's bad news, it says what happened and what to do next",
      how: "look",
      hint: "Do: “Your card was declined. Try again or use another way to pay.” Don't: “Error 402.” Not bad news? Choose Yes.",
      unsure: "it says what happened and what to do next",
      fix: "Say what happened, then what the customer can do next.",
    },
    {
      id: "fits",
      text: "Fits the smallest screen",
      how: "look",
      hint: "Once you paste your copy, it is shown below at phone width. Nothing should be cut off, and it shouldn't run to many lines.",
      unsure: "it fits the smallest screen",
      fix: "Shorten it until nothing is cut off on a small phone.",
    },
    { id: "buttons", text: "Buttons are 1 to 3 words and start with a verb", how: "auto" },
    { id: "caps", text: "No ALL CAPS", how: "auto" },
    { id: "marks", text: "One exclamation mark at most", how: "auto" },
    { id: "avoid", text: "No words ACKO avoids", how: "auto" },
  ],
  image: [
    {
      id: "brand",
      text: "Uses ACKO's brand colours and picture style",
      how: "look",
      hint: "Do: brand colours and the approved presets. Don't: a stretched, recoloured or edited logo.",
      unsure: "it uses ACKO's brand colours and picture style",
      fix: "Remake it with the brand colours and the approved presets, and leave the logo as it is.",
    },
    {
      id: "respect",
      text: "People, vehicles and health are shown respectfully and accurately",
      how: "look",
      hint: "Do: real, diverse Indian people in everyday situations. Don't: accidents, injuries or distress shown graphically. None of these in it? Choose Yes.",
      unsure: "people, vehicles and health are shown respectfully and accurately",
      fix: "Change it so nobody is shown in an accident, injured or in distress.",
    },
    {
      id: "text",
      text: "Text is easy to read and inside the safe area",
      how: "look",
      hint: "The safe area is the middle part that is never cropped or covered. See the drawings above. No text in it? Choose Yes.",
      unsure: "the text is easy to read and inside the safe area",
      fix: "Move the text into the safe area and make it big enough to read on a phone.",
    },
    {
      id: "ai",
      text: "No AI mistakes",
      how: "look",
      hint: "Look closely for extra fingers, warped faces and garbled text.",
      unsure: "it's free of AI mistakes",
      fix: "Make it again, or retouch it, until hands, faces and text look right.",
    },
    {
      id: "size",
      text: "Right size and file type for where it's used",
      how: "look",
      hint: "Don't know the size needed where it will appear? Choose Not sure.",
      unsure: "it's the right size and file type",
      fix: "Export it again at the size and file type needed where it will appear.",
    },
  ],
  screen: [
    { id: "library", text: "Built only from ready-made ACKO parts, with none changed or made from scratch", how: "asked" },
    { id: "checker", text: "The ACKO UI checker has been run on it, and it passed", how: "asked" },
    {
      id: "states",
      text: "You have designed what it shows with no data, while loading, after an error and with very long text",
      how: "look",
      unsure: "all four of those are designed",
      fix: "Design the ones that are missing: no data, loading, an error and very long text.",
    },
    {
      id: "access",
      text: "Text is easy to read, buttons are big enough to tap, and every button and field has a label that can be read aloud",
      how: "look",
      hint: "Buttons should be at least as tall as a fingertip (44 pixels). The ACKO UI checker flags text that's hard to read and buttons too small to tap.",
      unsure: "text is easy to read, buttons are big enough to tap and every button and field has a label",
      fix: "Make the text easier to read and the buttons at least 44 pixels tall, and give every button and field a label.",
    },
    {
      id: "version",
      text: `Built with the latest version of ACKO's ready-made parts (${DS_VERSION})`,
      how: "look",
      hint: "Not sure which version you have?",
      link: { to: "version", label: "Check your version" },
      unsure: `it's on version ${DS_VERSION}`,
      fix: `Update to version ${DS_VERSION}. “Check your version” shows how.`,
    },
  ],
};

/** One line of a checklist, by id: for pages that quote a rule and must not drift from it. */
export function ruleText(subject: Subject, id: string): string {
  return CHECKLIST[subject].find((item) => item.id === id)?.text ?? "";
}

/* ── Words ACKO doesn't use ───────────────────────────────── */

/** The automatic check looks for these in pasted copy, and Copy rules lists them under "Words we use". */
export const WORDS: { not: string; say: string; fix: string }[] = [
  { not: "indemnity", say: "claim", fix: "Use “claim”." },
  { not: "click here", say: "What happens next, like “Renew now”", fix: "Say what happens instead, like “Renew now”." },
  { not: "submit", say: "What happens next, like “Send” or “Pay ₹500”", fix: "Say what happens instead, like “Send” or “Pay ₹500”." },
  { not: "successfully", say: "Just what happened, like “Your claim is approved.”", fix: "Just say what happened, like “Your claim is approved.”" },
  { not: "kindly", say: "Nothing. Leave it out", fix: "Leave it out." },
];

/* ── Where each subject's rules live ──────────────────────── */

export const RULE_PAGE: Record<Subject, { to: string; name: string; list: string; updated: string; owner: string | null; noun: string }> = {
  copy: { to: "rule-copy", name: "Copy rules", list: "rule-copy/rc-list", updated: "2 Dec 2026", owner: "Content design", noun: "copy" },
  image: { to: "rule-image", name: "Image rules", list: "rule-image/ri-list", updated: "28 Nov 2026", owner: "Visual design", noun: "image" },
  screen: { to: "rule-ui", name: "UI rules", list: "rule-ui/ru-list", updated: "2 Dec 2026", owner: null, noun: "screen" },
};
