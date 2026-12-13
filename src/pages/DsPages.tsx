import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { Alert } from "@acko/alert";
import { Badge } from "@acko/badge";
import { Button } from "@acko/button";
import { DateInput } from "@acko/calendar";
import { Card } from "@acko/card";
import { TextInput } from "@acko/text-input";
import { Textarea } from "@acko/textarea";
import { Typography } from "@acko/typography";
import { CSS_VERSION, DARK_INTERIM, DS_UPDATED, DS_VERSION, REGISTRY_LINE } from "../lib/site";
import { useStore } from "../lib/store";
import { A, Bullets, CardBody, Code, P, Section, Small, StandIn, Steps } from "../ui/basics";
import { CopyButton } from "../ui/feedback";
import { Page } from "../ui/page";

const DS_CRUMB = { label: "Design system", to: "ds" };
const DS_OWNER = "Design system team";

/** A name the reader will see on their screen: a panel, a button, a tool. */
function Name({ children }: { children: ReactNode }) {
  return (
    <Typography as="span" textStyle="body-lg-medium">
      {children}
    </Typography>
  );
}

/** One line to copy, shown as plain text: a command, or a line for a settings file. */
function CopyLine({ text, label }: { text: string; label: string }) {
  return (
    <div className="ad-codewrap ad-prose" data-solo="true">
      <pre className="ad-code" tabIndex={0} aria-label={label}>
        <code>{text}</code>
      </pre>
      <CopyButton text={text} done="Copied" className="ad-code-copy" />
    </div>
  );
}

/* ── Check your version ───────────────────────────────────── */

const UPDATE_COMMAND = `npm install @acko/button@${DS_VERSION}`;

export function Version() {
  return (
    <Page
      title="Check your version"
      lead={`The latest design system is v${DS_VERSION}.`}
      crumbs={[DS_CRUMB, { label: "Check your version" }]}
      owner={DS_OWNER}
      updated={DS_UPDATED}
      toc={[
        { id: "v-fig", label: "In Figma" },
        { id: "v-code", label: "In code" },
        { id: "v-update", label: "Update your code" },
      ]}
    >
      <Section id="v-fig" title="In Figma">
        <Steps
          items={[
            {
              title: (
                <>
                  Open your file and go to the <Name>Assets</Name> panel.
                </>
              ),
            },
            {
              title: (
                <>
                  Click the <Name>Libraries</Name> (book) icon.
                </>
              ),
            },
            {
              title: (
                <>
                  Find the ACKO library. If it says <Name>Updates available</Name>, click <Name>Review</Name> and accept them.
                </>
              ),
            },
            { title: `The library description shows the version. It should say v${DS_VERSION}.` },
          ]}
        />
      </Section>

      <Section id="v-code" title="In code">
        <Steps
          items={[
            {
              title: (
                <>
                  Open <Code>package.json</Code> and look at the <Code>@acko/…</Code> packages. The number beside each one is its version.
                </>
              ),
            },
            {
              title: (
                <>
                  Or run <Code>npm ls @acko/button</Code>.
                </>
              ),
            },
            {
              title: <>Older than v{DS_VERSION}? Update it with the command below.</>,
              note: (
                <>
                  One package is ahead of the rest: <Code>@acko/css</Code> is v{CSS_VERSION} in the boilerplate. That is expected, not a mistake in your file. In dark, this site shows {DARK_INTERIM.length}{" "}
                  tokens with a different Umbrella value so the parts can be seen. Each affected component page says which.
                </>
              ),
            },
          ]}
        />
      </Section>

      <Section id="v-update" title="Update your code">
        <div className="flex flex-col gap-8">
          <P>
            Read the <A to="changelog">Changelog</A> first: it marks the changes that break existing code. Then run this, once for each <Code>@acko/…</Code> package you use.
          </P>
          <CopyLine text={UPDATE_COMMAND} label="Update command" />
        </div>
        <div className="flex flex-col gap-8">
          <P>
            npm finds the <Code>@acko/…</Code> packages only if your project's <Code>.npmrc</Code> file has this line. Projects started from the ACKO boilerplate already have it.
          </P>
          <CopyLine text={REGISTRY_LINE} label="Registry line for .npmrc" />
        </div>
      </Section>
    </Page>
  );
}

/* ── Request a component ──────────────────────────────────── */

type Field = "name" | "problem" | "where" | "you";

const FIELD_ID: Record<Field, string> = {
  name: "request-name",
  problem: "request-problem",
  where: "request-where",
  you: "request-you",
};

/** Fields that must be filled in, in the order they appear, with what to say when one is empty. */
const REQUIRED: { field: Field; message: string }[] = [
  { field: "name", message: "Enter a name for the component." },
  { field: "problem", message: "Say what problem it solves." },
  { field: "you", message: "Enter your name." },
];

export function RequestComponent() {
  const { user } = useStore();
  const [values, setValues] = useState<Record<Field, string>>(() => ({ name: "", problem: "", where: "", you: user?.name ?? "" }));
  /** "Needed by" is a date: typed as DD/MM/YYYY or picked from the calendar. Today is the earliest. */
  const [by, setBy] = useState<Date | null>(null);
  const [today] = useState(() => new Date());
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  /** The component name that was sent; null while the form is showing. */
  const [sent, setSent] = useState<string | null>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const wasSent = useRef(false);

  // The form and the confirmation swap places, so move keyboard focus with them.
  useEffect(() => {
    if (sent !== null) doneRef.current?.focus();
    else if (wasSent.current) document.getElementById(FIELD_ID.name)?.focus();
    wasSent.current = sent !== null;
  }, [sent]);

  function setField(field: Field, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Partial<Record<Field, string>> = {};
    for (const { field, message } of REQUIRED) {
      if (!values[field].trim()) next[field] = message;
    }
    setErrors(next);
    const first = REQUIRED.find(({ field }) => next[field]);
    if (first) {
      document.getElementById(FIELD_ID[first.field])?.focus();
      return;
    }
    setSent(values.name.trim());
  }

  // Enter sends the form from a one-line field. In the big text field Enter starts a new line, so Ctrl or Cmd + Enter sends it.
  function onKeyDown(e: KeyboardEvent<HTMLFormElement>) {
    if (e.target instanceof HTMLTextAreaElement && e.key === "Enter" && (e.metaKey || e.ctrlKey)) e.currentTarget.requestSubmit();
  }

  function startAgain() {
    setValues((v) => ({ ...v, name: "", problem: "", where: "" }));
    setBy(null);
    setErrors({});
    setSent(null);
  }

  return (
    <Page
      title="Request a component"
      lead={
        <>
          Need something the design system doesn't have? Search the <A to="finder">Component finder</A> first, or browse{" "}
          <A to="components">Components</A>: many requests turn out to be an existing component with a different name.
        </>
      }
      crumbs={[DS_CRUMB, { label: "Request a component" }]}
      owner={DS_OWNER}
      updated={DS_UPDATED}
      toc={[
        { id: "q-form", label: "The request" },
        { id: "q-next", label: "What happens next" },
      ]}
    >
      <Section id="q-form" title="The request">
        <Card variant="primary" className="ad-prose">
          <CardBody>
            {sent !== null ? (
              <div ref={doneRef} tabIndex={-1} className="ad-focus flex w-full flex-col items-start gap-12 rounded-lg">
                <Alert variant="success" title={`Request sent to the design system team: “${sent}”`}>
                  The team replies within two working days. You'll see it in the Changelog if it's built.
                  <br />
                  Stand-in: nothing is sent in this prototype.
                </Alert>
                <Button variant="secondary" size="sm" onClick={startAgain}>
                  Send another request
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} onKeyDown={onKeyDown} className="flex w-full flex-col gap-20" noValidate>
                <TextInput
                  id={FIELD_ID.name}
                  name="component"
                  label="Component name"
                  required
                  placeholder="e.g. Policy comparison card"
                  autoComplete="off"
                  value={values.name}
                  onChange={(e) => setField("name", e.target.value)}
                  errorText={errors.name}
                />
                <Textarea
                  id={FIELD_ID.problem}
                  name="problem"
                  label="What problem does it solve?"
                  required
                  placeholder="What are you trying to show, or let the customer do?"
                  value={values.problem}
                  onChange={(e) => setField("problem", e.target.value)}
                  errorText={errors.problem}
                />
                <TextInput
                  id={FIELD_ID.where}
                  name="where"
                  label="Where will it be used?"
                  placeholder="Team and journey, e.g. Auto renewal"
                  autoComplete="off"
                  value={values.where}
                  onChange={(e) => setField("where", e.target.value)}
                />
                <div className="w-320">
                  <DateInput name="needed-by" label="Needed by" helperText="Leave empty if there is no date." value={by} onChange={setBy} minDate={today} outOfRangeText="Pick today or a later date." />
                </div>
                <TextInput
                  id={FIELD_ID.you}
                  name="name"
                  inputType="name"
                  label="Your name"
                  required
                  value={values.you}
                  onChange={(e) => setField("you", e.target.value)}
                  errorText={errors.you}
                />
                <div className="flex">
                  <Button type="submit" variant="primary" size="sm">
                    Send request
                  </Button>
                </div>
              </form>
            )}
          </CardBody>
        </Card>
      </Section>

      <Section id="q-next" title="What happens next">
        <Steps
          items={[
            { title: "The design system team reviews it within two working days and replies to you." },
            { title: "If it's accepted, it's designed in Figma and built in code.", note: "If it isn't, the reply says why and what to use instead." },
            {
              title: (
                <>
                  It ships in the library and appears in the <A to="changelog">Changelog</A>.
                </>
              ),
            },
          ]}
        />
        <Small>
          Can't wait? You can build it yourself, but a part made from scratch needs a review before it ships: see the <A to="rule-ui">UI rules</A>.
        </Small>
      </Section>
    </Page>
  );
}

/* ── Handoff and design QA ────────────────────────────────── */

export function Handoff() {
  return (
    <Page
      title="Handoff and design QA"
      lead="How designs move to development, and how to check the build before release."
      crumbs={[DS_CRUMB, { label: "Handoff and design QA" }]}
      owner={DS_OWNER}
      updated={DS_UPDATED}
      toc={[
        { id: "h-hand", label: "Handoff" },
        { id: "h-qa", label: "Design QA" },
      ]}
    >
      <Section id="h-hand" title="Handoff">
        <Steps
          items={[
            { title: "Build with library components." },
            { title: "Note every state and edge case." },
            {
              title: (
                <>
                  Walk the developer through it, with links to <A to="components">each component page</A>.
                </>
              ),
            },
          ]}
        />
      </Section>

      <Section id="h-qa" title="Design QA: approved by the ACKO UI checker">
        <P>
          Run the <Name>ACKO UI checker</Name>, an add-on for the Chrome browser, on the build. When it passes, design QA is approved. No manual checklist.
        </P>
        <Bullets
          items={[
            "Who runs it: the designer who handed the screen over, on the developer's build, before release.",
            "If it flags something: the developer fixes what it lists and it is run again.",
            "If the fix isn't clear: it goes back to the designer, or to the design help channel when no designer is on the work.",
          ]}
        />
        <div className="flex">
          <StandIn label="Get the checker" does="Opens the Chrome Web Store page for the ACKO UI checker." variant="primary" />
        </div>
      </Section>
    </Page>
  );
}

/* ── Plugins ──────────────────────────────────────────────── */

export function Plugins() {
  return (
    <Page
      title="Plugins"
      lead="Figma plugins for the design system are being built."
      crumbs={[DS_CRUMB, { label: "Plugins" }]}
      meta={
        <Badge color="blue" size="md">
          In progress
        </Badge>
      }
      owner={DS_OWNER}
      updated={DS_UPDATED}
    >
      <div className="flex flex-col gap-16">
        <P>
          Install guides will appear here as each one is released, and in What changed on <A to="home">Home</A>.
        </P>
        <P>Plugins are owned and approved by the design system team.</P>
      </div>
    </Page>
  );
}

/* ── Changelog ────────────────────────────────────────────── */

/** A component, by the name this site uses, linked to its page. */
function Comp({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <A to={`components/${slug}`} className="acko-text-body-lg-medium">
      {children}
    </A>
  );
}

/** Home links to the breaking entry as `changelog/c-drawer`: the app scrolls to the id after the slash. */
export function Changelog() {
  return (
    <Page
      title="Changelog"
      lead="What changed in the design system, newest first."
      crumbs={[DS_CRUMB, { label: "Changelog" }]}
      owner={DS_OWNER}
      updated={DS_UPDATED}
      toc={[
        { id: "changelog-latest", label: `v${DS_VERSION}` },
        { id: "changelog-4-0-2", label: "v4.0.2" },
      ]}
    >
      <Alert variant="warning" title="Sample entries">
        These show the shape real entries will take: the component under the name this site uses, linked to its page, and for a breaking change what to change, old to new. Replace them with real releases.
      </Alert>

      <Section id="changelog-latest" title={`v${DS_VERSION} · ${DS_UPDATED}`}>
        <Typography as="ul" textStyle="body-lg-regular" className="ad-list">
          <li id="c-drawer" className="ad-section ad-focus flex flex-col items-start gap-8 rounded-lg">
            <span>
              <Badge color="red" size="sm" className="mr-8 align-middle">
                Breaking
              </Badge>
              <Comp slug="drawer">Drawer</Comp>: one prop renamed. Update before you upgrade.
            </span>
            <span>
              In code: rename <Code>oldName</Code> to <Code>newName</Code> wherever you use Drawer. These two names are placeholders: the real entry gives the real ones.
            </span>
            <span>In Figma: accept the library update, then look over any Drawer in your file.</span>
          </li>
          <li>
            <Comp slug="calendar">Calendar</Comp>: range selection added.
          </li>
          <li>
            <Comp slug="toast">Toast</Comp>: new “undo” action.
          </li>
        </Typography>
      </Section>

      <Section id="changelog-4-0-2" title="v4.0.2 · 10 Nov 2026">
        <Bullets
          items={[
            <>
              <A to="foundations/color" className="acko-text-body-lg-medium">
                Colour
              </A>
              : tokens updated so text is easier to read.
            </>,
          ]}
        />
      </Section>
    </Page>
  );
}
