import type { ReactNode } from "react";
import { Card } from "@acko/card";
import { ArrowRight } from "@acko/icons";
import { Typography } from "@acko/typography";
import { AI_TOOLS } from "../lib/site";
import { A, Bullets, CardBody, CardTitle, Ic, P, Section, Small, StandIn } from "../ui/basics";
import { ActionSteps, Page, type TocItem } from "../ui/page";
import { DataTable } from "../ui/table";

const HOW_CRUMB = { label: "How we work", to: "how" };

/** The three pages under How we work, with their sections. The landing page lists them; each page uses its own list as "On this page". */
const HOW_PAGES: { to: string; title: string; desc: string; sections: TocItem[] }[] = [
  {
    to: "setup",
    title: "Getting set up",
    desc: "Access and first steps",
    sections: [
      { id: "g-all", label: "For everyone" },
      { id: "g-des", label: "For designers" },
      { id: "g-first", label: "Your first task" },
    ],
  },
  {
    to: "roles",
    title: "Designer roles",
    desc: "When each designer comes in",
    sections: [
      { id: "r-three", label: "The three roles" },
      { id: "r-models", label: "How a designer works with your team" },
    ],
  },
  {
    to: "workflows",
    title: "AI workflows",
    desc: "From brief to shipped",
    sections: [
      { id: "f-copy", label: "Copy" },
      { id: "f-image", label: "Image" },
      { id: "f-ui", label: "Screen" },
      { id: "f-dev", label: "What a developer gets" },
    ],
  },
];

const sectionsOf = (to: string) => HOW_PAGES.find((p) => p.to === to)?.sections ?? [];

/** How we work: the landing page. One card per page, each listing what is inside it. */
export function HowHome() {
  return (
    <Page title="How we work" lead="Setup, who does what, and how work moves from a brief to something shipped." owner="Design system team" updated="14 Dec 2026">
      <div className="ad-hub">
        {HOW_PAGES.map((page) => (
          <Card key={page.to} variant="primary" className="flex h-full flex-col">
            <CardBody className="grow">
              <div className="flex flex-col gap-4">
                <CardTitle as="h2">
                  <a href={`#${page.to}`} className="ad-hub-title">
                    {page.title}
                  </a>
                </CardTitle>
                <Typography textStyle="body-md-regular" color="secondary">
                  {page.desc}
                </Typography>
              </div>
              <ul className="ad-hub-list" aria-label={`In ${page.title}`}>
                {page.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${page.to}/${section.id}`} className="ad-hub-link acko-text-label-md-medium">
                      {section.label}
                      <Ic>
                        <ArrowRight />
                      </Ic>
                    </a>
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
        ))}
      </div>
    </Page>
  );
}

export function Setup() {
  return (
    <Page
      title="Getting set up"
      lead="Everything you need in your first week."
      crumbs={[HOW_CRUMB, { label: "Getting set up" }]}
      owner="Design system team"
      updated="2 Dec 2026"
      toc={sectionsOf("setup")}
    >
      <Section id="g-all" title="For everyone" lead="Three things to have. Each one says how to get it.">
        <ActionSteps
          items={[
            {
              title: "Content tool and Pixagen: sign in with your work account.",
              note: (
                <>
                  The content tool is on <A to="write">Write copy</A>. Pixagen is on <A to="image">Create an image</A>.
                </>
              ),
            },
            {
              title: "Figma, the design app: viewer access is enough to browse.",
              action: <StandIn variant="link" label="Request Figma access" does="Opens a Slack message to the design system team." />,
            },
            {
              title: "The design help channel in Slack.",
              note: "Where to ask when no page answers your question.",
              action: <StandIn variant="link" label="Open the channel" does="Opens the design help channel in Slack." />,
            },
          ]}
        />
      </Section>

      <Section id="g-des" title="For designers">
        <ActionSteps
          items={[
            {
              title: "Figma editor access to the ACKO library",
              note: "You know it worked when the library appears in your Assets panel.",
              action: <StandIn variant="link" label="Request editor access" does="Opens a Slack message to the design system team." />,
            },
            {
              title: "Plugins",
              note: (
                <>
                  In progress. Install guides will appear on <A to="plugins">Plugins</A>.
                </>
              ),
            },
            {
              title: `AI tools: ${AI_TOOLS}`,
              note: (
                <>
                  The steps are under Set up, once on <A to="screen/setup">Build a screen with AI</A>.
                </>
              ),
            },
          ]}
        />
      </Section>

      <Section id="g-first" title="Your first task">
        <P>
          Write the copy for your next notification on <A to="write">Write copy</A>, then <A to="check/copy">check if it can ship</A>.
        </P>
      </Section>
    </Page>
  );
}

/** The name in the first column of a table row. */
function RowName({ children }: { children: ReactNode }) {
  return (
    <Typography as="span" textStyle="body-md-semibold">
      {children}
    </Typography>
  );
}

export function Roles() {
  return (
    <Page
      title="Designer roles"
      lead="Who does what in design, and when each designer comes in."
      crumbs={[HOW_CRUMB, { label: "Designer roles" }]}
      meta={
        <Typography as="span" textStyle="body-md-regular" color="secondary">
          Not final yet. Until it is, ask in the design help channel if you're not sure which designer you need.
        </Typography>
      }
      owner="Design system team"
      updated="2 Dec 2026 · draft"
      toc={sectionsOf("roles")}
    >
      <Section id="r-three" title="The three roles">
        <DataTable
          head={["Role", "Looks after", "Comes in when", "Who to ask"]}
          rows={[
            [
              <RowName>Content designer</RowName>,
              "Words: the copy on screens, how ACKO sounds, which words we use",
              "A new journey needs copy from scratch; money, claims, policy or legal copy; bad-news messages",
              "A content designer, for copy",
            ],
            [
              <RowName>Visual designer</RowName>,
              "Images, illustration, brand visuals, campaigns",
              "A campaign; images of people, vehicles or health; a new format with no template",
              "A visual designer, for images and brand",
            ],
            [
              <RowName>Product designer</RowName>,
              "Whole journeys: the screens, their order, and how each one works",
              "A new set of screens customers will use; payments, claims or sign-up; a part that isn't among the ready-made ones; testing with customers",
              "The design help channel. No set reviewer yet.",
            ],
          ]}
        />
        <div className="flex flex-wrap items-start gap-12">
          <StandIn label="Message a content designer" does="Opens a Slack message to a content designer." />
          <StandIn label="Message a visual designer" does="Opens a Slack message to a visual designer." />
          <StandIn label="Ask a designer" does="Opens the design help channel in Slack, where product designers pick up requests." />
        </div>
      </Section>

      <Section id="r-models" title="How a designer works with your team">
        <DataTable
          head={["Way of working", "What it means", "Best for"]}
          rows={[
            [<RowName>Self-serve</RowName>, "You make it with the tools, within the rules", "Template-based, low-risk work"],
            [<RowName>Consultant</RowName>, "A designer joins for a set piece of work", "Scoped features and reviews"],
            [<RowName>Embedded</RowName>, "A designer sits in your team full time", "Core, ongoing product areas"],
          ]}
        />
      </Section>
    </Page>
  );
}

/** One row of steps. The arrow comes after each step, so a row that wraps never starts with one.
    A step that has a page is a link; the rest are plain text, so nothing looks pressable unless it is. */
function Flow({ steps }: { steps: ReactNode[] }) {
  return (
    <ol className="ad-flow ad-panel">
      {steps.map((step, i) => (
        <li key={i} className="flex items-center gap-8">
          <Typography as="span" textStyle="body-lg-regular">
            {step}
          </Typography>
          {i < steps.length - 1 && (
            <Ic className="ad-muted">
              <ArrowRight />
            </Ic>
          )}
        </li>
      ))}
    </ol>
  );
}

export function Workflows() {
  return (
    <Page
      title="AI workflows"
      lead="How work moves from a brief to something shipped, and where designers and developers come in."
      crumbs={[HOW_CRUMB, { label: "AI workflows" }]}
      owner="Design system team"
      updated="2 Dec 2026 · draft"
      toc={sectionsOf("workflows")}
    >
      <Section id="f-copy" title="Copy">
        <Flow
          steps={[
            "Brief",
            <>
              Content tool, on <A to="write">Write copy</A>
            </>,
            <A to="check/copy">Check if it can ship</A>,
            "Ship, or review by a content designer",
          ]}
        />
      </Section>

      <Section id="f-image" title="Image">
        <Flow
          steps={[
            "Brief",
            <>
              Pixagen, on <A to="image">Create an image</A>
            </>,
            <A to="check/image">Check if it can ship</A>,
            "Ship, or review by a visual designer",
          ]}
        />
      </Section>

      <Section id="f-ui" title="Screen">
        <Flow
          steps={[
            "Idea",
            <>
              {AI_TOOLS}, from <A to="screen">Build a screen with AI</A>
            </>,
            <A to="screen/check">ACKO UI checker</A>,
            <A to="check/screen">Check if it can ship</A>,
            "Ship, or review in the design help channel",
            <A to="handoff">Handoff and design QA</A>,
            "Release",
          ]}
        />
      </Section>

      <Section id="f-dev" title="What a developer gets when a PM builds with AI">
        <Bullets
          items={[
            "A screen built from design system components, with the version it used",
            "The ACKO UI checker's result",
            <>
              Treat it as a prototype until it passes design QA: see <A to="handoff">Handoff and design QA</A>
            </>,
          ]}
        />
        <Small>Draft. To be confirmed with the design system team.</Small>
      </Section>
    </Page>
  );
}
