import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Alert } from "@acko/alert";
import { Badge } from "@acko/badge";
import { Button } from "@acko/button";
import { ArrowLeft, ArrowRight, Magnifier } from "@acko/icons";
import { TextInput } from "@acko/text-input";
import { Typography } from "@acko/typography";
import { ExampleFrame, PlaygroundFrame, PropsTable } from "../ds/docs";
import { findComponents, type Found } from "../ds/find";
import { COMPONENTS, COMPONENT_COUNT_LINE, findComponent, inCategory } from "../ds/registry";
import { availability, isLocal, promptFor, specFor, statusLabel, statusNote } from "../ds/spec";
import { tokensUsedBy } from "../ds/tokens";
import { CATEGORIES, type ComponentDoc, type Part } from "../ds/types";
import { go } from "../lib/router";
import { AI_TOOLS, DARK_INTERIM, DS_VERSION, FIGMA_AHEAD, REGISTRY_LINE } from "../lib/site";
import { A, Bullets, Code, DoDont, Ic, LinkCard, P, Section, Small, StandIn } from "../ui/basics";
import { CodeBlock, copyText } from "../ui/feedback";
import { Page, type TocItem } from "../ui/page";
import { TabPanel, Tabs } from "../ui/tabs";

const TABS = [
  { id: "examples", label: "Examples" },
  { id: "usage", label: "Usage" },
  { id: "code", label: "Code" },
  // The address stays …/spec. The label says who the tab is for.
  { id: "spec", label: "For AI tools" },
];

/** How many token names "Tokens it uses" shows before "Show all". */
const TOKENS_SHOWN = 12;

/** A still picture of a component: nothing in it can be clicked or tabbed to.
    `render` swaps in another picture, for a part that lives on this component's page. */
export function Preview({ doc, render, fit = doc.fit }: { doc: ComponentDoc; render?: () => ReactNode; fit?: "tall" | "wide" }) {
  return (
    <div
      className="ad-thumb-live"
      data-fit={fit}
      aria-hidden="true"
      ref={(el) => {
        el?.setAttribute("inert", "");
      }}
    >
      <PreviewBody render={render ?? doc.preview} />
    </div>
  );
}

function PreviewBody({ render }: { render: () => ReactNode }) {
  return <>{render()}</>;
}

/** Marks a component with no package: "Styles only, no package yet" or "Not ready to use yet". */
export function StatusBadge({ doc, size = "sm" }: { doc: ComponentDoc; size?: "sm" | "md" }) {
  return (
    <Badge variant="outline" color="blue" size={size}>
      {statusLabel(doc)}
    </Badge>
  );
}

export function ComponentCard({ doc }: { doc: ComponentDoc }) {
  return <LinkCard to={`components/${doc.slug}`} title={doc.name} desc={doc.summary} media={<Preview doc={doc} />} tag={isLocal(doc) ? <StatusBadge doc={doc} /> : undefined} />;
}

/** A part that has no page of its own, like Date input. It opens the page that explains it. */
function PartCard({ doc, part }: { doc: ComponentDoc; part: Part }) {
  return (
    <LinkCard
      to={`components/${doc.slug}`}
      title={part.name}
      desc={part.summary}
      media={<Preview doc={doc} render={part.preview} fit={part.preview ? part.fit : doc.fit} />}
      cta={`Open ${doc.name}`}
      tag={
        <Badge variant="outline" color="grey" size="sm">
          On the {doc.name} page
        </Badge>
      }
    />
  );
}

function FoundCard({ found }: { found: Found }) {
  return found.part ? <PartCard doc={found.doc} part={found.part} /> : <ComponentCard doc={found.doc} />;
}

/* ── Index ────────────────────────────────────────────────── */

function ComponentsIndex() {
  const [query, setQuery] = useState("");
  const found = useMemo(() => findComponents(query), [query]);
  const searching = query.trim() !== "";

  return (
    <Page
      title="Components"
      lead={`${COMPONENT_COUNT_LINE}. Open one to try it live, see when to use it, and copy its code.`}
      crumbs={[{ label: "Design system", to: "ds" }, { label: "Components" }]}
      owner="Design system team"
      updated="11 Dec 2026"
      toc={searching ? undefined : CATEGORIES.map((c) => ({ id: c.id, label: c.label }))}
      actions={
        <div className="w-360">
          <TextInput
            inputType="search"
            size="sm"
            aria-label="Filter components"
            placeholder="Filter by name or by what it does"
            leftIcon={<Magnifier />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      }
    >
      {searching ? (
        <section className="flex flex-col gap-16" aria-live="polite">
          <Typography as="h2" textStyle="heading-lg">
            {found.hits.length === 0
              ? `No component matches “${query.trim()}”`
              : found.near
                ? `No component matches “${query.trim()}” exactly. These are the closest:`
                : `${found.hits.length} ${found.hits.length === 1 ? "match" : "matches"} for “${query.trim()}”`}
          </Typography>
          {found.hits.length === 0 ? (
            <Small>
              It may not exist yet. <A to="request">Request a component</A>, or ask the design system team.
            </Small>
          ) : (
            <div className="grid grid-cols-3 gap-16">
              {found.hits.map((hit) => (
                <FoundCard key={hit.part ? `${hit.doc.slug}-${hit.part.tag}` : hit.doc.slug} found={hit} />
              ))}
            </div>
          )}
        </section>
      ) : (
        CATEGORIES.map((category) => (
          <Section key={category.id} id={category.id} title={category.label} lead={category.lead}>
            <div className="grid grid-cols-3 gap-16">
              {inCategory(category.id).map((doc) => (
                <ComponentCard key={doc.slug} doc={doc} />
              ))}
            </div>
          </Section>
        ))
      )}
      <Small>
        Can't find it? <A to="finder">Search by what it does</A> or <A to="request">request a component</A>.
      </Small>
    </Page>
  );
}

/* ── One component ────────────────────────────────────────── */

function TokenChip({ name }: { name: string }) {
  return (
    <button type="button" className="ad-code-inline ad-chipbtn ad-focus" onClick={() => void copyText(`var(${name})`, `${name} copied`)}>
      {name}
    </button>
  );
}

function tocFor(doc: ComponentDoc, tab: string): TocItem[] | undefined {
  if (tab === "examples") {
    return [
      ...(doc.playground ? [{ id: "playground", label: "Playground" }] : []),
      { id: "examples", label: "Examples" },
      ...doc.examples.map((e) => ({ id: `ex-${e.id}`, label: e.title, level: 3 as const })),
    ];
  }
  if (tab === "usage") {
    return [
      { id: "when", label: "When to use it" },
      { id: "not-for", label: "When not to" },
      ...(doc.choose?.length ? [{ id: "choose", label: "How to choose" }] : []),
      { id: "do-dont", label: "Do and don't" },
      { id: "a11y", label: "Accessibility" },
    ];
  }
  if (tab === "code") {
    if (doc.markup) {
      return [
        { id: "add", label: "Using it in a product" },
        { id: "markup", label: "Markup" },
        { id: "options", label: "Class names" },
        { id: "compose", label: "How to put it together" },
        { id: "tokens", label: "Tokens it uses" },
      ];
    }
    if (isLocal(doc)) {
      return [
        { id: "add", label: "Using it in a product" },
        { id: "tokens", label: "Tokens it uses" },
      ];
    }
    return [
      { id: "ask", label: "Ask for it" },
      { id: "import", label: "Import" },
      { id: "add", label: "Add it to a project" },
      { id: "options", label: "Options" },
      { id: "compose", label: "How to put it together" },
      { id: "tokens", label: "Tokens it uses" },
    ];
  }
  return undefined;
}

function ComponentPage({ doc, tab }: { doc: ComponentDoc; tab: string }) {
  const category = CATEGORIES.find((c) => c.id === doc.category);
  const use = useMemo(() => (doc.tokens ? { known: doc.tokens, stale: [] } : tokensUsedBy(doc.css ?? doc.slug)), [doc]);
  const interim = use.known.filter((name) => DARK_INTERIM.includes(name));
  const ahead = use.known.some((name) => FIGMA_AHEAD.includes(name));
  const at = COMPONENTS.findIndex((c) => c.slug === doc.slug);
  const prev = COMPONENTS[at - 1];
  const next = COMPONENTS[at + 1];
  const top = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const local = isLocal(doc);
  const state = availability(doc);
  /** Code is shown wherever a person could run it: packaged components, and markup that needs only @acko/css. */
  const hasCode = state !== "none";
  const spec = useMemo(() => specFor(doc, use.known), [doc, use]);
  const [allTokens, setAllTokens] = useState(false);
  const tokens = allTokens ? use.known : use.known.slice(0, TOKENS_SHOWN);

  // After switching tab, bring the start of the new tab into view if the title has scrolled away.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
  }, [tab]);

  return (
    <Page
      title={doc.name}
      lead={doc.summary}
      crumbs={[{ label: "Design system", to: "ds" }, { label: "Components", to: "components" }, { label: doc.name }]}
      owner="Design system team"
      updated="11 Dec 2026"
      meta={
        <>
          <Badge variant="outline" color="grey" size="md">
            {category?.label}
          </Badge>
          {doc.pkg ? (
            <Badge variant="outline" color="purple" size="md">
              {doc.pkg} · v{DS_VERSION}
            </Badge>
          ) : (
            <StatusBadge doc={doc} size="md" />
          )}
        </>
      }
      actions={
        <>
          <Button variant="secondary" size="sm" onClick={() => void copyText(spec, "Copied. Paste it into your AI tool.")}>
            Copy for AI
          </Button>
          {!local && <StandIn label="Open in Figma" does={`Opens ${doc.name} in the Umbrella library in Figma.`} variant="ghost" />}
        </>
      }
      aside={
        <div className="ad-thumb ad-thumb-hero">
          <Preview doc={doc} />
        </div>
      }
      sub={<Tabs items={TABS} value={tab} onChange={(id) => go(`components/${doc.slug}/${id}`)} label={`${doc.name} pages`} idBase="comp" />}
      toc={tocFor(doc, tab)}
    >
      <div ref={top} className="ad-section flex flex-col gap-48">
        {tab === "examples" && (
          <TabPanel idBase="comp" id="examples" className="flex flex-col gap-48">
            {doc.playground && (
              <Section
                id="playground"
                title="Playground"
                lead={
                  state === "package"
                    ? "Change the settings and watch the real component update. The code below changes with it."
                    : state === "markup"
                      ? "Change the settings and watch it update. The markup below changes with it."
                      : "Change the settings and watch it update."
                }
              >
                <PlaygroundFrame play={doc.playground} name={doc.name} code={hasCode} />
              </Section>
            )}
            <Section
              id="examples"
              title="Examples"
              lead={
                <>
                  {doc.examples.length} working {doc.examples.length === 1 ? "example" : "examples"}. Click, type and tab through them.
                  {!hasCode && (
                    <>
                      {" "}
                      There is no code to copy, because {doc.name} is not ready to use yet. <A to={`components/${doc.slug}/code`}>See why</A>.
                    </>
                  )}
                </>
              }
            >
              <div className="flex flex-col gap-32">
                {doc.examples.map((example) => (
                  <Section key={example.id} id={`ex-${example.id}`} title={example.title} lead={example.note} level={3}>
                    <ExampleFrame example={example} code={hasCode} />
                  </Section>
                ))}
              </div>
            </Section>
          </TabPanel>
        )}

        {tab === "usage" && (
          <TabPanel idBase="comp" id="usage" className="flex flex-col gap-48">
            <div className="grid grid-cols-2 items-start gap-32">
              <Section id="when" title="When to use it">
                <Bullets items={doc.when} />
              </Section>
              <Section id="not-for" title="When not to">
                <Bullets items={doc.notFor} />
              </Section>
            </div>
            {doc.choose && doc.choose.length > 0 && (
              <Section id="choose" title="How to choose">
                <Bullets items={doc.choose} />
              </Section>
            )}
            <Section id="do-dont" title="Do and don't">
              <DoDont pairs={doc.pairs} />
            </Section>
            <Section id="a11y" title="Accessibility" lead="What keeps it usable with a keyboard or a screen reader.">
              <Bullets items={doc.a11y} />
            </Section>
          </TabPanel>
        )}

        {tab === "code" && (
          <TabPanel idBase="comp" id="code" className="flex flex-col gap-48">
            {state === "markup" ? (
              <>
                <Section id="add" title="Using it in a product">
                  <Alert variant="info" title={statusLabel(doc)}>
                    {statusNote(doc)}
                  </Alert>
                  {doc.styleImport && (
                    <>
                      <Small>The project needs this line once, next to its other Umbrella stylesheets.</Small>
                      <CodeBlock code={doc.styleImport} copyLabel="Copy line" label="Stylesheet line" />
                    </>
                  )}
                  <Small>Want it as a component you can import? Ask for it.</Small>
                  <div className="flex">
                    <Button variant="secondary" size="sm" iconRight={<ArrowRight />} onClick={() => go("request")}>
                      Request it
                    </Button>
                  </div>
                </Section>
                {doc.playground && (
                  <Section id="markup" title="Markup" lead={`Ordinary elements with Umbrella's class names on them. The Examples tab has more.`}>
                    <CodeBlock code={doc.playground.code(Object.fromEntries(doc.playground.controls.map((c) => [c.id, c.initial])))} copyLabel="Copy markup" label={`Markup for ${doc.name}`} />
                  </Section>
                )}
              </>
            ) : state === "none" ? (
              <Section id="add" title="Using it in a product">
                <Alert variant="warning" title={statusLabel(doc)}>
                  {statusNote(doc)}
                </Alert>
                <Small>Need it in your product? Ask the design system owner for it.</Small>
                <div className="flex">
                  <Button size="sm" iconRight={<ArrowRight />} onClick={() => go("request")}>
                    Request it
                  </Button>
                </div>
              </Section>
            ) : (
              <>
                <Section
                  id="ask"
                  title="Ask for it"
                  lead={
                    <>
                      The short version, for a quick job. Paste it into {AI_TOOLS} inside an ACKO project, and replace the part in square brackets. Building a whole screen? Use the full instructions on the{" "}
                      <A to={`components/${doc.slug}/spec`}>For AI tools</A> tab.
                    </>
                  }
                >
                  <CodeBlock plain code={promptFor(doc)} copyLabel="Copy" label="Short prompt" />
                </Section>
                <Section id="import" title="Import">
                  <CodeBlock code={doc.importLine} label="Import line" />
                </Section>
                <Section id="add" title="Add it to a project" lead="A project set up from the ACKO boilerplate already has this package. Follow the steps below only in a project that adds parts one by one.">
                  <div className="flex">
                    <StandIn label="Open the boilerplate" does="Opens the ACKO boilerplate repository." />
                  </div>
                  <Small>
                    1. Put this line in <Code>.npmrc</Code>, at the project root. It tells npm where ACKO packages live.
                  </Small>
                  <CodeBlock plain code={REGISTRY_LINE} copyLabel="Copy line" label="Registry line for .npmrc" />
                  <Small>2. Install the package.</Small>
                  <CodeBlock code={`npm install ${doc.pkg}`} label="Install command" />
                  <Small>
                    Not sure which version you have? <A to="version">Check your version</A>.
                  </Small>
                </Section>
              </>
            )}
            {state !== "none" && (
              <>
                <Section
                  id="options"
                  title={state === "markup" ? "Class names" : "Options"}
                  lead={state === "package" ? "What you can set, the choices for each, and what you get if you set nothing." : "What each class is for, and where it goes."}
                >
                  <PropsTable rows={doc.props} note={doc.propsNote} classes={state === "markup"} />
                </Section>
                <Section id="compose" title="How to put it together">
                  <Bullets items={doc.compose} />
                </Section>
              </>
            )}
            <Section
              id="tokens"
              title="Tokens it uses"
              lead={
                use.known.length > TOKENS_SHOWN
                  ? `${use.known.length} tokens, the first ${TOKENS_SHOWN} shown. Click a name to copy it. You rarely need these: the component applies them for you.`
                  : "Click a name to copy it. You rarely need these: the component applies them for you."
              }
            >
              {use.known.length > 0 ? (
                <>
                  <div id="token-list" className="flex flex-wrap gap-8">
                    {tokens.map((name) => (
                      <TokenChip key={name} name={name} />
                    ))}
                  </div>
                  {use.known.length > TOKENS_SHOWN && (
                    <div className="flex">
                      <Button variant="ghost" size="xs" aria-expanded={allTokens} aria-controls="token-list" onClick={() => setAllTokens((all) => !all)}>
                        {allTokens ? "Show fewer" : "Show all tokens"}
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <Small>No tokens of its own: it takes its look from the components inside it.</Small>
              )}
              {use.stale.length > 0 && (
                <Alert variant="warning" title={`Its stylesheet is out of date: ${use.stale.length} old token ${use.stale.length === 1 ? "name" : "names"}`}>
                  The {doc.pkg ?? "Umbrella"} stylesheet still reads names that the token file no longer has: {use.stale.join(", ")}. This site points them at today's tokens so the component renders. The fix belongs in
                  the package. If the part looks unstyled in your project, your project is missing these names: tell the design system owner.
                </Alert>
              )}
              {interim.length > 0 && (
                <Alert variant="warning" title="In dark, this page is not what the package ships">
                  Umbrella's dark value for {interim.join(", ")} makes this part hard to see. Until Umbrella changes it, this site shows it with another Umbrella token. In your product you will see Umbrella's own
                  value.
                </Alert>
              )}
              {ahead && (
                <Alert variant="info" title="Primary and Secondary follow Figma here, not the package">
                  Figma has newer colours for these two types than v{DS_VERSION} of the package: Primary is a lighter purple, and Secondary is an outline with no fill. This site shows Figma's. In your product you will see the
                  package's until it catches up.
                </Alert>
              )}
              <Small>
                See every token in <A to="foundations/tokens">All tokens</A>.
              </Small>
            </Section>
          </TabPanel>
        )}

        {tab === "spec" && (
          <TabPanel idBase="comp" id="spec" className="flex flex-col gap-16">
            {state === "none" ? (
              <P>
                {doc.name} is not ready to use yet, so this text tells an AI tool not to import it and not to build a look-alike, but to send you to the design system owner. Paste it into {AI_TOOLS} with your request.
              </P>
            ) : state === "markup" ? (
              <P>
                The whole page as one document, written for an AI tool. {doc.name} has styles but no package yet, so it tells the tool to write the markup with Umbrella's class names. Paste it into {AI_TOOLS} before
                you ask for a screen that uses {doc.name}.
              </P>
            ) : (
              <P>
                The whole page as one document, written for an AI tool. Paste it into {AI_TOOLS} before you ask for a screen that uses {doc.name}. For a quick job, the short prompt on the{" "}
                <A to={`components/${doc.slug}/code`}>Code</A> tab is enough.
              </P>
            )}
            <Small>“Copy for AI” at the top of the page copies this same text.</Small>
            <CodeBlock plain code={spec} copyLabel="Copy all" label="Instructions for AI tools" />
          </TabPanel>
        )}

        <nav className="flex items-center justify-between gap-16" aria-label="More components">
          {prev ? (
            <a href={`#components/${prev.slug}`} className="ad-link ad-cta acko-text-label-md-medium">
              <Ic>
                <ArrowLeft />
              </Ic>
              {prev.name}
            </a>
          ) : (
            <span />
          )}
          {next && (
            <a href={`#components/${next.slug}`} className="ad-link ad-cta acko-text-label-md-medium">
              {next.name}
              <Ic>
                <ArrowRight />
              </Ic>
            </a>
          )}
        </nav>
      </div>
    </Page>
  );
}

export function Components({ slug, tab }: { slug?: string; tab?: string }) {
  if (!slug) return <ComponentsIndex />;
  const doc = findComponent(slug);
  if (!doc) {
    return (
      <Page title="No component at this address" lead={`Nothing is called “${slug}”.`} crumbs={[{ label: "Design system", to: "ds" }, { label: "Components", to: "components" }, { label: "Not found" }]} owner="Design system team">
        <div className="flex flex-wrap gap-12">
          <Button size="sm" onClick={() => go("components")}>
            See all components
          </Button>
          <Button variant="secondary" size="sm" onClick={() => go("request")}>
            Request a component
          </Button>
        </div>
      </Page>
    );
  }
  const active = TABS.some((t) => t.id === tab) ? (tab as string) : "examples";
  return <ComponentPage key={doc.slug} doc={doc} tab={active} />;
}
