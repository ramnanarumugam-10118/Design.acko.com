import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import { Accordion, AccordionItem } from "@acko/accordion";
import { Alert } from "@acko/alert";
import { Badge } from "@acko/badge";
import { Button } from "@acko/button";
import { Card } from "@acko/card";
import { Close, Info, Minus, Tick, TriangleWarning } from "@acko/icons";
import { RadioGroup } from "@acko/radio";
import { Textarea } from "@acko/textarea";
import { Typography } from "@acko/typography";
import { go } from "../lib/router";
import { CHECKLIST, QUESTIONS, REVIEWER, RULE_PAGE, SUBJECTS, WORDS, decide, reasonsFor, type Answers, type Option, type Subject } from "../lib/rules";
import { useStore } from "../lib/store";
import { A, Bullets, CardBody, Ic, P, Small, StandIn, type IconType } from "../ui/basics";
import { copyText } from "../ui/feedback";
import { Page } from "../ui/page";
import { AskReviewer, SafeArea } from "../ui/rules";
import { DataTable } from "../ui/table";
import { TabPanel, Tabs } from "../ui/tabs";

export type Kind = Subject;
export type { Answers };

/** The three answers to something you looked at yourself. */
export type Look = "yes" | "no" | "unsure";
export type Looks = Record<string, Look | undefined>;

const LOOK: Option[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "unsure", label: "Not sure" },
];

function lower(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

function plural(n: number, one: string, many: string): string {
  return n === 1 ? one : many;
}

/* ── The answer table ─────────────────────────────────────── */

const TABLE_HEAD: Record<Kind, string> = {
  copy: "If your copy is…",
  image: "If your image is…",
  screen: "If your screen is…",
};

/** Every reason, in the order it is applied. Built from the same list the rule pages use. */
function AnswerTable({ kind }: { kind: Kind }) {
  const who = REVIEWER[kind];
  const review = (
    <Badge variant="solid" color="blue" size="md">
      Needs a review by {who.name}
    </Badge>
  );
  return (
    <DataTable
      head={[TABLE_HEAD[kind], "Answer"]}
      rows={[
        ...reasonsFor(kind).map((reason) => [
          reason.row,
          reason.outcome === "review" ? (
            review
          ) : (
            <Badge variant="solid" color="green" size="md">
              Ships as it is, once every check passes
            </Badge>
          ),
        ]),
        ["None of these, or you're not sure", review],
      ]}
    />
  );
}

/** Screens only: the add-on to run before answering, with the button that gets it. */
function CheckerIntro() {
  return (
    <div className="ad-panel flex w-full flex-col items-start gap-8">
      <Typography as="h2" textStyle="heading-lg">
        First, run the ACKO UI checker
      </Typography>
      <Typography textStyle="body-md-regular" className="ad-prose">
        It's an add-on for the Chrome browser. It flags changed parts, text that's hard to read and buttons too small to tap. Can't run it? Carry on: you still get an answer.
      </Typography>
      <StandIn label="Get the checker" does="Opens the Chrome Web Store page for the ACKO UI checker." />
    </div>
  );
}

/* ── Version A: read the answer ───────────────────────────── */

function ReadAnswer({ kind }: { kind: Kind }) {
  const rule = RULE_PAGE[kind];
  const who = REVIEWER[kind];
  return (
    <div className="flex flex-col gap-16">
      <P>
        Read from the top.{" "}
        <Typography as="span" textStyle="body-lg-medium">
          The first row that matches is your answer.
        </Typography>
      </P>
      {kind === "screen" && <CheckerIntro />}
      <AnswerTable kind={kind} />
      <Small>While these rules are a draft, “ships as it is” for something customers will see means ready once {who.name} confirms.</Small>
      <div className="flex flex-wrap items-start gap-16">
        <AskReviewer subject={kind} />
        <span className="pt-8">
          <A to={rule.list} className="acko-text-label-md-medium">
            Go to the {rule.noun} checklist
          </A>
        </span>
      </div>
      {who.note && <Small>{who.note}</Small>}
    </div>
  );
}

/* ── Version B: run the check ─────────────────────────────── */

const ACRONYMS = new Set(["ACKO", "OTP", "KYC", "UPI", "PAN", "GST", "EMI", "SMS", "ID", "PIN", "IDV", "NCB", "FAQ", "PDF", "OK", "EV", "CNG", "ATM", "URL"]);

interface TextCheck {
  name: string;
  ok: boolean;
  /** Could not be checked. */
  na?: boolean;
  detail: string;
}

/** The checks that run on pasted copy. Their names come from the copy checklist. */
function textChecks(text: string): TextCheck[] {
  const name = (id: string) => CHECKLIST.copy.find((item) => item.id === id)?.text ?? id;
  const caps = Array.from(new Set((text.match(/\b[A-Z]{2,}\b/g) ?? []).filter((w) => !ACRONYMS.has(w))));
  const marks = (text.match(/!/g) ?? []).length;
  const lowered = text.toLowerCase();
  const hits = WORDS.filter((word) => new RegExp(`\\b${word.not}\\b`).test(lowered));
  const buttons = (text.match(/\[([^\]]+)\]/g) ?? []).map((b) => b.slice(1, -1).trim());
  const long = buttons.filter((b) => b.split(/\s+/).length > 3);
  return [
    {
      name: name("buttons"),
      ok: long.length === 0,
      na: buttons.length === 0,
      detail: long.length
        ? `Too long: ${long.map((b) => `[${b}]`).join(", ")}. Cut it to 1 to 3 words, starting with a verb.`
        : buttons.length
          ? ""
          : "Not checked: no button text found. Put it in square brackets, like [Renew now].",
    },
    { name: name("caps"), ok: caps.length === 0, detail: caps.length ? `Found: ${caps.join(", ")}. Write it in normal case.` : "" },
    { name: name("marks"), ok: marks <= 1, detail: marks > 1 ? `Found ${marks}. Keep one, or none.` : "" },
    { name: name("avoid"), ok: hits.length === 0, detail: hits.map((word) => `“${word.not}”: ${word.fix}`).join(" ") },
  ];
}

export interface Result {
  /** "open": nothing failed and nothing calls for a review, but something to look at has no answer yet,
      so there is no answer to give. The page asks for it; it is never shown as an answer. */
  state: "ok" | "review" | "stop" | "open";
  why: string[];
  /** For "stop": what happens once the fixes are made. */
  then: "review" | "ready" | "open";
  checks: TextCheck[];
  /** What to fix: every automatic check that failed and every "No". */
  fixes: { name: string; fix: string }[];
  /** Things to look at that were left unanswered. */
  open: { id: string; text: string }[];
  request: string;
  /** The work is for customers. While the rules are a draft, a ready answer for customers
      still needs the reviewer to confirm it. Internal work doesn't. */
  customers: boolean;
}

/** Works out the answer. Pure: the same inputs always give the same answer.
    1. Anything that failed, or any "No", means not ready, with the fix.
    2. Then any reason for a review, or any "Not sure", means needs a review, and says who by.
       Things left unanswered don't hold that answer back: the reviewer looks at them too.
    3. Otherwise it is ready to ship, once everything to look at has an answer. */
export function evaluate(kind: Kind, answers: Answers, looks: Looks, text: string): Result {
  const copy = text.trim();
  const checks = kind === "copy" ? textChecks(copy) : [];
  const items = CHECKLIST[kind].filter((item) => item.how === "look");
  const fixes = [
    ...checks.filter((c) => !c.ok).map((c) => ({ name: c.name, fix: c.detail })),
    ...items.filter((item) => looks[item.id] === "no").map((item) => ({ name: item.text, fix: item.fix ?? "" })),
  ];
  const verdict = decide(kind, answers);
  const unsure = items.filter((item) => looks[item.id] === "unsure").map((item) => `You weren't sure whether ${item.unsure ?? lower(item.text)}.`);
  const open = items.filter((item) => !looks[item.id]).map((item) => ({ id: item.id, text: item.text }));
  const review = verdict.needs === "review" || unsure.length > 0;
  const why = verdict.needs === "review" ? [...verdict.why, ...unsure] : unsure.length ? unsure : verdict.why;
  const said = (value: string | undefined, options: Option[]) => options.find((o) => o.value === value)?.label ?? "No answer";
  const request = [
    `Review request: ${kind}`,
    ...(copy ? [`Copy: ${copy}`] : []),
    `Why: ${why.join(" ")}`,
    ...QUESTIONS[kind].map((q) => `${q.q} ${said(answers[q.k], q.o)}`),
    ...items.map((item) => `${item.text}: ${said(looks[item.id], LOOK)}`),
  ].join("\n");
  return {
    state: fixes.length ? "stop" : review ? "review" : open.length ? "open" : "ok",
    why,
    then: review ? "review" : open.length ? "open" : "ready",
    checks,
    fixes,
    open,
    request,
    customers: answers.where !== "internal",
  };
}

const VERDICT_ICON: Record<"ok" | "review" | "stop", IconType> = {
  ok: Tick,
  review: Info,
  stop: TriangleWarning,
};

function Marked({ state, large, children }: { state: "ok" | "bad" | "na"; large?: boolean; children: ReactNode }) {
  const Icon = state === "na" ? Minus : state === "ok" ? Tick : Close;
  return (
    <li className="flex items-start gap-8">
      <span className={large ? "ad-check-mark pt-4" : "ad-check-mark pt-2"} data-state={state}>
        <Ic>
          <Icon />
        </Ic>
      </span>
      <Typography textStyle={large ? "body-lg-regular" : "body-md-regular"}>
        <span className="sr-only">{state === "na" ? "Not checked: " : state === "ok" ? "Passed: " : "To fix: "}</span>
        {children}
      </Typography>
    </li>
  );
}

function TextChecks({ checks }: { checks: TextCheck[] }) {
  if (!checks.length) return null;
  return (
    <div className="flex flex-col gap-8">
      <Typography as="h3" textStyle="heading-sm">
        Checked for you
      </Typography>
      <ul className="ad-fix-list">
        {checks.map((c) => (
          <Marked key={c.name} state={c.na ? "na" : c.ok ? "ok" : "bad"}>
            {c.name}
            {c.detail ? `. ${c.detail}` : ""}
          </Marked>
        ))}
      </ul>
    </div>
  );
}

export function Verdict({ kind, result }: { kind: Kind; result: Result }) {
  const who = REVIEWER[kind];
  const rule = RULE_PAGE[kind];
  const state = result.state === "open" ? "review" : result.state;
  // The rules are a draft, so a ready answer for customer work waits for the reviewer's yes.
  const confirm = state === "ok" && result.customers;
  const Icon = VERDICT_ICON[confirm ? "review" : state];
  const title = state === "stop" ? "Not ready" : state === "review" ? `Needs a review by ${who.name}` : confirm ? `Ready, once ${who.name} confirms` : "Ready to ship";
  const rules = kind === "screen" ? "UI rules" : `${kind} rules`;
  const passed = kind === "copy" ? "Every check passed." : "You answered yes to everything.";
  const n = result.fixes.length;
  const then =
    result.then === "review"
      ? `After that, it needs a review by ${who.name}, because ${lower(result.why[0])}`
      : result.then === "open"
        ? `After that, answer the ${result.open.length} you left blank and get the answer again.`
        : result.customers
          ? `After that, it's ready once ${who.name} confirms.`
          : "After that, it's ready to ship.";

  return (
    <div className="flex flex-col gap-16">
      <Typography as="h2" textStyle="heading-xl" className="flex items-center gap-8">
        <Ic size={24}>
          <Icon />
        </Ic>
        {title}
      </Typography>

      {state === "stop" && (
        <>
          <Typography textStyle="body-lg-regular">
            {n} {plural(n, "thing needs", "things need")} a fix. Fix {plural(n, "it", "them")}, then get the answer again.
          </Typography>
          <ul className="ad-fix-list">
            {result.fixes.map((f) => (
              <Marked key={f.name} state="bad" large>
                <Typography as="span" textStyle="body-lg-medium">
                  {f.name}.
                </Typography>{" "}
                {f.fix}
              </Marked>
            ))}
          </ul>
          <Typography textStyle="body-md-regular" color="secondary">
            {then}
          </Typography>
          <div className="flex flex-wrap items-center gap-12">
            <Typography textStyle="body-md-regular">Stuck on a fix?</Typography>
            <AskReviewer subject={kind} />
          </div>
        </>
      )}

      {state === "review" && (
        <>
          <Bullets items={result.why} />
          <Typography textStyle="body-lg-regular">
            <Typography as="span" textStyle="body-lg-medium">
              Reviewer: {who.name}
            </Typography>
            {who.turnaround ? ` · ${who.turnaround}` : ""}
          </Typography>
          <div className="flex flex-wrap items-start gap-12">
            <AskReviewer subject={kind} primary />
            <Button variant="secondary" size="sm" onClick={() => void copyText(result.request, "Request text copied")}>
              Copy request text
            </Button>
          </div>
          <Typography textStyle="body-md-regular" color="secondary">
            {who.note ? `${who.note} ` : ""}
            {who.send} “Copy request text” copies your answers, ready to paste.
          </Typography>
          {result.open.length > 0 && (
            <div className="flex flex-col gap-8">
              <Typography textStyle="body-lg-regular">You left these blank, so {who.name} will look at them too:</Typography>
              <Bullets items={result.open.map((o) => o.text)} />
            </div>
          )}
          <TextChecks checks={result.checks} />
        </>
      )}

      {state === "ok" && confirm && (
        <>
          <Bullets items={result.why} />
          <Typography textStyle="body-lg-regular">
            {passed} Nothing needs a fix. Because the {rules} are still a draft and customers will see this, {who.name} confirms it before it ships.
          </Typography>
          <div className="flex flex-wrap items-start gap-12">
            <AskReviewer subject={kind} primary />
            <Button variant="secondary" size="sm" onClick={() => void copyText(result.request, "Request text copied")}>
              Copy request text
            </Button>
          </div>
          <Typography textStyle="body-md-regular" color="secondary">
            {who.note ? `${who.note} ` : ""}
            {who.send} “Copy request text” copies your answers, ready to paste.
          </Typography>
          <TextChecks checks={result.checks} />
        </>
      )}

      {state === "ok" && !confirm && (
        <>
          <Bullets items={result.why} />
          <Typography textStyle="body-lg-regular">{passed} Use it as it is.</Typography>
          <TextChecks checks={result.checks} />
          <div className="flex flex-wrap items-center gap-12">
            <Typography textStyle="body-md-regular">Still not sure?</Typography>
            <AskReviewer subject={kind} />
          </div>
        </>
      )}

      <Typography textStyle="body-md-regular" color="secondary">
        Rules used: <A to={rule.to}>{rule.name}</A>, which are a draft.{state === "ok" && !confirm ? " Internal work can rely on them as they are." : ""}
      </Typography>
    </div>
  );
}

function Unanswered({ unsure }: { unsure?: boolean }) {
  return (
    <Typography textStyle="helper-sm-regular" className="ad-ask-error">
      {unsure ? "Choose an answer. “Not sure” is fine." : "Choose an answer."}
    </Typography>
  );
}

function Checker({ kind }: { kind: Kind }) {
  const who = REVIEWER[kind];
  const questions = QUESTIONS[kind];
  const items = CHECKLIST[kind].filter((item) => item.how === "look");
  const [text, setText] = useState("");
  const [answers, setAnswers] = useState<Answers>({});
  const [looks, setLooks] = useState<Looks>({});
  const [picture, setPicture] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [stale, setStale] = useState(false);
  const [missing, setMissing] = useState<string[]>([]);
  const [noText, setNoText] = useState(false);
  const out = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLTextAreaElement>(null);

  useEffect(() => () => {
    if (picture) URL.revokeObjectURL(picture);
  }, [picture]);

  // The answer sits below a long form, so the page moves to it and so does the keyboard.
  useEffect(() => {
    if (!result) return;
    const el = out.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
  }, [result]);

  function changed() {
    if (result) {
      setResult(null);
      setStale(true);
    }
  }

  function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setPicture(file ? URL.createObjectURL(file) : "");
    changed();
  }

  function ask(keys: string[], empty: boolean) {
    setMissing(keys);
    setNoText(empty);
    setResult(null);
    setStale(false);
    if (empty) copy.current?.focus();
    else box.current?.querySelector<HTMLInputElement>(`[data-q="${keys[0]}"] input`)?.focus();
  }

  function run() {
    const unanswered = questions.filter((q) => !answers[q.k]).map((q) => q.k);
    const empty = kind === "copy" && !text.trim();
    if (unanswered.length || empty) return ask(unanswered, empty);
    const next = evaluate(kind, answers, looks, text);
    // No answer can be given yet: these are the only things standing between the work and "ready to ship".
    if (next.state === "open") return ask(next.open.map((o) => o.id), false);
    setMissing([]);
    setNoText(false);
    setStale(false);
    setResult(next);
  }

  const missingQuestions = questions.filter((q) => missing.includes(q.k)).length;
  const missingLooks = items.filter((item) => missing.includes(item.id)).length;
  const almost = missing.length > 0 || noText;

  return (
    <div className="ad-check" ref={box}>
      <Card variant="primary" className="ad-check-form">
        <CardBody roomy>
          {kind === "copy" && (
            <div className="ad-ask">
              <label htmlFor="check-copy">
                <Typography as="span" textStyle="heading-lg">
                  Paste your copy
                </Typography>
              </label>
              <Textarea
                ref={copy}
                id="check-copy"
                placeholder="e.g. Couldn't load this page. Check your connection and try again. [Try again]"
                helperText="Put button text in square brackets so it can be checked."
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  if (noText) setNoText(false);
                  changed();
                }}
                error={noText}
                errorText={noText ? "Paste your copy first." : undefined}
              />
            </div>
          )}

          {kind === "image" && (
            <div className="flex w-full flex-col gap-12">
              <Typography as="h2" textStyle="heading-lg">
                Upload your image (optional)
              </Typography>
              <div className="grid grid-cols-3 gap-12">
                <label className="ad-upload">
                  <input type="file" accept="image/*" className="sr-only" onChange={onFile} />
                  {picture ? <img src={picture} alt="Your image" /> : null}
                  <Typography as="span" textStyle="label-md-medium">
                    {picture ? "Choose another image" : "Choose an image"}
                  </Typography>
                </label>
                <SafeArea kind="do" />
                <SafeArea kind="dont" />
              </div>
              <Typography textStyle="helper-sm-regular" color="secondary">
                The site doesn't check the image itself: it is shown here so you can compare it with the drawings. Nothing is stored. The safe area is the middle part of an image that is never cropped or covered. The drawings are not to
                scale.
              </Typography>
            </div>
          )}

          {kind === "screen" && <CheckerIntro />}

          {questions.map((q) => (
            <div key={q.k} data-q={q.k} className="ad-ask">
              <RadioGroup
                size="sm"
                label={q.q}
                options={q.o}
                value={answers[q.k] ?? ""}
                orientation={q.o.length <= 3 ? "horizontal" : "vertical"}
                error={missing.includes(q.k)}
                onChange={(value) => {
                  setAnswers((a) => ({ ...a, [q.k]: value }));
                  setMissing((m) => m.filter((k) => k !== q.k));
                  changed();
                }}
              />
              {missing.includes(q.k) && <Unanswered />}
            </div>
          ))}

          <div className="ad-ask-part flex w-full flex-col gap-16" role="group" aria-labelledby="looks-title">
            <div className="flex flex-col gap-4">
              <Typography as="h2" textStyle="heading-lg" id="looks-title">
                Look at these yourself
              </Typography>
              <Typography textStyle="body-md-regular" color="secondary" className="ad-prose">
                “Not sure” is a fine answer. It sends {kind === "copy" ? "the copy" : `the ${kind}`} to {who.name} to check.
              </Typography>
            </div>
            {items.map((item) => (
              <div key={item.id} data-q={item.id} className="ad-ask">
                <RadioGroup
                  size="sm"
                  label={item.text}
                  options={LOOK}
                  value={looks[item.id] ?? ""}
                  orientation="horizontal"
                  error={missing.includes(item.id)}
                  onChange={(value) => {
                    setLooks((l) => ({ ...l, [item.id]: value as Look }));
                    setMissing((m) => m.filter((k) => k !== item.id));
                    changed();
                  }}
                />
                {item.hint && (
                  <Typography textStyle="helper-sm-regular" className="ad-ask-hint">
                    {item.hint}
                    {item.link && (
                      <>
                        {" "}
                        <A to={item.link.to}>{item.link.label}</A>
                      </>
                    )}
                  </Typography>
                )}
                {kind === "copy" && item.id === "fits" && text.trim() && (
                  <div className="ad-fit">
                    <span className="sr-only">Your copy at phone width: </span>
                    <Typography textStyle="body-md-regular">{text.trim()}</Typography>
                  </div>
                )}
                {missing.includes(item.id) && <Unanswered unsure />}
              </div>
            ))}
          </div>

          <Button size="md" onClick={run}>
            Get the answer
          </Button>

          {almost && (
            <div className="w-full">
              <Alert variant="warning" title="Almost there">
                {noText ? "Paste your copy. " : ""}
                {missingQuestions ? `Answer the ${missingQuestions > 1 ? `${missingQuestions} questions` : "question"} marked in red. ` : ""}
                {missingLooks
                  ? `Answer the ${missingLooks > 1 ? `${missingLooks} things` : "thing"} to look at, marked in red: without ${plural(missingLooks, "it", "them")} it can't be called ready. “Not sure” is a fine answer.`
                  : ""}
              </Alert>
            </div>
          )}
        </CardBody>
      </Card>

      <div ref={out} tabIndex={-1} role="status" aria-live="polite" className="ad-verdict ad-check-answer ad-focus" data-state={result ? (result.state === "ok" && result.customers ? "confirm" : result.state) : "wait"}>
        {result ? (
          <Verdict kind={kind} result={result} />
        ) : (
          <Typography textStyle="body-lg-regular" color="secondary">
            {stale ? "Something changed. Get the answer again." : "Your answer appears here: ready to ship, needs a review, or not ready."}
          </Typography>
        )}
      </div>

      <div className="ad-check-how">
      <Accordion type="single" size="md" defaultValue="how">
        <AccordionItem value="how" title="How the answer is worked out">
          <div className="flex flex-col gap-16">
            <Bullets
              items={[
                kind === "copy"
                  ? "First, anything that fails means not ready, with the fix: a check run on your copy, or a “No” on something you looked at."
                  : "First, a “No” on anything you looked at means not ready, with the fix.",
                "Then the table below decides. Read it from the top: the first row that matches is the answer.",
                `A “Not sure” always means a review by ${who.name}, on a question or on something you looked at.`,
              ]}
            />
            <AnswerTable kind={kind} />
            <Small>
              These come from <A to={RULE_PAGE[kind].to}>{RULE_PAGE[kind].name}</A>. {who.named ? `They can be changed by ${who.name}.` : "They have no owner yet."} While they are a draft, “ships as it is” for something customers
              will see means ready once {who.name} confirms.
            </Small>
          </div>
        </AccordionItem>
      </Accordion>
      </div>
    </div>
  );
}

export function Check({ kind: raw }: { kind?: string }) {
  const { ver } = useStore();
  const kind: Kind = SUBJECTS.some((k) => k.id === raw) ? (raw as Kind) : "copy";
  const rule = RULE_PAGE[kind];

  return (
    <Page
      title="Check if it can ship"
      lead={
        ver === "A"
          ? "For copy, images and screens: made here, by an agency, or with another AI tool. The table tells you whether it ships as it is or needs a review, and who reviews it."
          : "For copy, images and screens: made here, by an agency, or with another AI tool. You get one of three answers: ready to ship, needs a review (and who by), or not ready (with the fix). While the rules are a draft, ready work that customers will see also needs the reviewer's yes."
      }
      owner={rule.owner}
      updated={rule.updated}
    >
      <div className="flex flex-col gap-24">
        <div className="flex flex-col gap-8">
          <Typography as="h2" textStyle="heading-md" id="check-kind">
            What are you checking?
          </Typography>
          <Tabs items={SUBJECTS} value={kind} onChange={(id) => go(`check/${id}`)} label="What are you checking?" idBase="check" />
        </div>
        <TabPanel idBase="check" id={kind}>
          <div className="flex flex-col gap-16">
            {ver === "A" ? <ReadAnswer kind={kind} /> : <Checker key={kind} kind={kind} />}
          </div>
        </TabPanel>
      </div>
    </Page>
  );
}
