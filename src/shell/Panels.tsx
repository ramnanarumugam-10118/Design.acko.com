import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@acko/button";
import { Chip } from "@acko/chip";
import { Drawer } from "@acko/drawer";
import { Close, Messages } from "@acko/icons";
import { RadioGroup } from "@acko/radio";
import { TextInput } from "@acko/text-input";
import { Typography } from "@acko/typography";
import { go } from "../lib/router";
import { DS_VERSION, PEOPLE, teamModel } from "../lib/site";
import { getState, setState, signOut, useStore } from "../lib/store";
import { openPanel, usePanel } from "../lib/ui";
import { A, Small, StandIn } from "../ui/basics";

/* ── Talk to design ───────────────────────────────────────── */

function close() {
  openPanel(null);
}

/** A link inside an answer: it closes the panel so the page is visible. */
function L({ to, children }: { to: string; children: ReactNode }) {
  return (
    <A to={to} onClick={close}>
      {children}
    </A>
  );
}

/** Pick who to ask. Chips, like the suggested questions: one treatment for "pick one". */
function People() {
  const [picked, setPicked] = useState<string | null>(null);
  const person = PEOPLE.find((p) => p.name === picked);
  return (
    <span className="flex flex-col items-start gap-8">
      {PEOPLE.map((p) => (
        <Chip key={p.name} size="sm" label={`${p.name} · ${p.about}`} selected={picked === p.name} onSelect={() => setPicked((current) => (current === p.name ? null : p.name))} />
      ))}
      {person && (
        <Typography as="span" textStyle="helper-sm-regular" color="secondary" role="status">
          Stand-in: {person.does}
        </Typography>
      )}
    </span>
  );
}

function TeamLine() {
  const { team, flow } = getState();
  const model = teamModel(team);
  if (!model || flow !== "2") return null;
  return (
    <span className="flex flex-col items-start gap-8">
      <span>
        Your team ({team}) has {model === "Embedded" ? "an embedded designer" : "a consultant designer"}.
      </span>
      <StandIn label="Message your designer" does="Opens a Slack message to your team's designer." size="xs" />
    </span>
  );
}

type Answer = (text: string) => ReactNode;

/** Canned answers, first match wins. Every one ends with a page or a person. */
const BOT: [RegExp, Answer][] = [
  [
    /\b(who|whom|human|person|people|someone|somebody|contact|talk to|speak to|reach)\b/,
    () => (
      <>
        <TeamLine />
        <span>Here's who to ask.</span>
        <People />
      </>
    ),
  ],
  [
    /ship|review|approve|can i use|go live|ok to|renewal/,
    (l) => {
      const image = /image|banner|picture|visual|illustration|photo/.test(l);
      const screen = /screen|\bui\b|prototype/.test(l);
      return (
        <span>
          Probably worth checking. Use <L to={`check/${image ? "image" : screen ? "screen" : "copy"}`}>Check if it can ship</L>: it tells you ready, needs a review (and who by), or not ready.{" "}
          {image ? "Image reviews go to a visual designer." : screen ? "Screen reviews go to the design help channel." : "Anything about money, like a renewal reminder, needs a copy review by a content designer."}
        </span>
      );
    },
  ],
  [
    /designer|embedded|consultant|role/,
    () => (
      <>
        <TeamLine />
        <span>
          See <L to="roles">Designer roles</L> for when each designer comes in. To build a screen yourself, start with <L to="screen">Build a screen with AI</L>.
        </span>
        <StandIn label="Ask a designer" does="Opens the design help channel in Slack, where product designers pick up requests." size="xs" />
      </>
    ),
  ],
  [
    /token|colour|color|spacing|radius|shadow|font size|typography/,
    () => (
      <span>
        Every value has a name. Look it up in <L to="foundations">Foundations</L>, or search <L to="foundations/tokens">All tokens</L>. Stuck? Ask the design system team.
      </span>
    ),
  ],
  [
    /component|date picker|calendar|bottom sheet|drawer|library|figma|dropdown|button/,
    () => (
      <span>
        Browse <L to="components">Components</L>, or search by what it does in the <L to="finder">Component finder</L>. Missing? <L to="request">Request a component</L>. Stuck? Ask the design system team.
      </span>
    ),
  ],
  [
    /copy|text|words|notification|error|email/,
    () => (
      <span>
        Write it with the content tool from <L to="write">Write copy</L>. The <L to="rule-copy">Copy rules</L> say when a content designer needs to review it.
      </span>
    ),
  ],
  [
    /image|banner|picture|visual|pixagen|illustration/,
    () => (
      <span>
        Make it in Pixagen from <L to="image">Create an image</L>. The <L to="rule-image">Image rules</L> say when a visual designer needs to see it.
      </span>
    ),
  ],
  [
    /screen|ui|prototype|build|code/,
    () => (
      <span>
        Start with <L to="screen">Build a screen with AI</L>. It goes from set-up to a dev handoff, and ends with <L to="check/screen">Check if it can ship</L>.
      </span>
    ),
  ],
  [
    /brand|logo|font/,
    () => (
      <span>
        The <L to="brand-guidelines">Brand guidelines</L> answer by question. Visual designers look after brand.
      </span>
    ),
  ],
  [
    /version|update|changelog|release/,
    () => (
      <span>
        The latest design system is v{DS_VERSION}. See <L to="version">Check your version</L> and the <L to="changelog">Changelog</L>.
      </span>
    ),
  ],
];

function answer(text: string): ReactNode {
  const lower = text.toLowerCase();
  const hit = BOT.find(([re]) => re.test(lower));
  if (hit) return hit[1](lower);
  return (
    <>
      <span>I don't know that one yet. Ask a person:</span>
      <People />
    </>
  );
}

const SUGGESTIONS = ["Do I need a review for a renewal reminder?", "Do I need a designer?", "Where is the date picker?"];

interface Msg {
  id: number;
  me: boolean;
  body: ReactNode;
}

/** The floating button in the bottom right corner, and the chat window it opens. */
export function ChatPanel() {
  const open = usePanel() === "chat";
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const last = useRef<HTMLElement>(null);
  const fab = useRef<HTMLButtonElement>(null);
  const win = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (msgs.length) last.current?.scrollIntoView({ block: "nearest" });
  }, [msgs.length]);

  // Opening moves focus to the question field. Closing gives it back to the button,
  // unless something else (a link, another panel) has already taken it.
  useEffect(() => {
    if (open) win.current?.querySelector("input")?.focus();
    else if (wasOpen.current && document.activeElement === document.body) fab.current?.focus();
    wasOpen.current = open;
  }, [open]);

  function ask(question: string) {
    setMsgs((m) => [...m, { id: m.length, me: true, body: question }, { id: m.length + 1, me: false, body: answer(question) }]);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    setText("");
    ask(value);
  }

  return (
    <>
      {open && (
        <div
          ref={win}
          id="chat-window"
          className="ad-chat"
          role="dialog"
          aria-labelledby="chat-title"
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
        >
          <div className="ad-chat-head">
            <div className="flex min-w-0 flex-col gap-2">
              <Typography as="h2" id="chat-title" textStyle="heading-sm">
                Talk to the design team
              </Typography>
              <Typography textStyle="body-md-regular" color="secondary">
                Ask about copy, images, screens or the rules. Every answer ends with a page or who to ask.
              </Typography>
            </div>
            <Button variant="ghost" size="xs" iconOnly iconRight={<Close />} onClick={close}>
              Close the chat
            </Button>
          </div>
          <div className="ad-chat-body">
            {msgs.length > 0 && (
              <div className="ad-msgs" aria-live="polite">
                {msgs.map((m, i) => (
                  <Typography key={m.id} as="div" textStyle="body-md-regular" className="ad-msg" data-me={m.me} ref={i === msgs.length - 1 ? last : undefined}>
                    {m.me && <span className="sr-only">You asked: </span>}
                    {m.body}
                  </Typography>
                ))}
              </div>
            )}
            <div className="flex flex-col gap-8">
              <Typography as="h3" textStyle="heading-sm">
                {msgs.length ? "Ask something else" : "Try asking"}
              </Typography>
              <div className="flex flex-col items-start gap-8">
                {SUGGESTIONS.map((s) => (
                  <Chip key={s} size="sm" label={s} onSelect={() => ask(s)} />
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-8">
              <Typography as="h3" textStyle="heading-sm">
                Or go straight to the right people
              </Typography>
              <People />
            </div>
            <Small>Stand-in: answers here are canned. The real one answers from this site's pages.</Small>
          </div>
          <form onSubmit={onSubmit} className="ad-chat-foot">
            <TextInput size="sm" aria-label="Ask a question" placeholder="Ask a question" autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} className="min-w-0 grow" />
            <Button type="submit" size="sm">
              Ask
            </Button>
          </form>
        </div>
      )}
      <div className="ad-fab" data-open={open ? "true" : undefined}>
        <span className="ad-fab-tip acko-text-label-sm-medium" aria-hidden="true">
          Talk to the design team
        </span>
        <span className="ad-fab-btn">
          <Button ref={fab} size="lg" iconOnly iconRight={open ? <Close /> : <Messages />} aria-expanded={open} aria-controls={open ? "chat-window" : undefined} onClick={() => openPanel(open ? null : "chat")}>
            {open ? "Close the chat" : "Talk to the design team"}
          </Button>
        </span>
      </div>
    </>
  );
}

/* ── Prototype settings ───────────────────────────────────── */

export function ProtoPanel() {
  const open = usePanel() === "proto";
  const { flow, ver } = useStore();

  function restart() {
    signOut();
    close();
    go("home");
  }

  return (
    <Drawer open={open} onClose={close} side="right" size="md" title="Prototype settings" description="These exist only to try the prototype. They are not part of the site.">
      <div className="flex flex-col gap-32">
        <div className="flex flex-col gap-8">
          <RadioGroup
            label="Onboarding"
            options={[
              { value: "1", label: "1 · No questions", description: "Lands on Home. Your profile changes the view." },
              { value: "2", label: "2 · Two questions", description: "Your answers set the Home view, then it lands on Home." },
            ]}
            value={flow}
            onChange={(value) => {
              setState({ flow: value === "2" ? "2" : "1" });
              restart();
            }}
          />
          <Small>Changing it signs you out so you can start again.</Small>
        </div>
        <RadioGroup
          label="“Check if it can ship” page"
          options={[
            { value: "A", label: "A · Read the answer", description: "A table: the first row that matches is the answer." },
            { value: "B", label: "B · Run the check", description: "Answer a few questions and get a verdict." },
          ]}
          value={ver}
          onChange={(value) => setState({ ver: value === "A" ? "A" : "B" })}
        />
        <div>
          <Button variant="secondary" size="sm" onClick={restart}>
            Start again
          </Button>
          <Small className="pt-8">Signs you out and goes back to the sign-in page.</Small>
        </div>
        <div className="flex flex-col items-start gap-4">
          <A to="sitemap" onClick={close} className="acko-text-label-md-medium">
            Site map
          </A>
          <Small>The menu from the handoff next to the one this site uses now.</Small>
        </div>
        <Small>Tools, Figma, Slack and downloads are stand-ins. Names come from the handoff; other content is sample.</Small>
      </div>
    </Drawer>
  );
}
