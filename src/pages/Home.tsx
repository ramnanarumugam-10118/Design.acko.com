import { useState, type FormEvent } from "react";
import { Alert } from "@acko/alert";
import { Button } from "@acko/button";
import { Card } from "@acko/card";
import { Chip } from "@acko/chip";
import { BookOpen, ClipboardCheck, Colour, Download, Edit, ImageSparkle, Layers, Magnifier, Plus, Refresh, Share, Tech, Time } from "@acko/icons";
import { TextInput } from "@acko/text-input";
import { Typography } from "@acko/typography";
import { findComponents } from "../ds/find";
import { COMPONENT_COUNTS, COMPONENTS } from "../ds/registry";
import { go } from "../lib/router";
import { DS_VERSION, VIEWS, teamModel, viewPhrase } from "../lib/site";
import { setState, useStore, type ViewId } from "../lib/store";
import { A, CardBody, CardTitle, Go, Ic, LinkCard, Section, Small, StandIn, type IconType } from "../ui/basics";
import artCheck from "../assets/home/check.svg";
import artImage from "../assets/home/image.svg";
import artScreen from "../assets/home/screen.svg";
import videoThumb from "../assets/home/video.svg";
import artWrite from "../assets/home/write.svg";

type Tone = "purple" | "blue" | "green" | "orange" | "pink";

interface Tile {
  to: string;
  title: string;
  desc: string;
  icon: IconType;
  tone: Tone;
  /** A drawing of the task. Cards without one show their icon on a tile. */
  art?: string;
}

function Art({ icon: Icon, tone, art }: { icon: IconType; tone: Tone; art?: string }) {
  return (
    <span className="ad-art" data-tone={tone}>
      {art ? (
        <img className="ad-art-img" src={art} alt="" />
      ) : (
        <span className="ad-art-tile">
          <Ic size={32}>
            <Icon />
          </Ic>
        </span>
      )}
    </span>
  );
}

/* Every card carries the name its page has in the menu: one name per thing. */
const T: Record<string, Tile> = {
  write: { to: "write", title: "Write copy", desc: "Words for a screen, notification or email", icon: Edit, tone: "purple", art: artWrite },
  image: { to: "image", title: "Create an image", desc: "Banners, posts and illustrations", icon: ImageSparkle, tone: "pink", art: artImage },
  screen: { to: "screen", title: "Build a screen with AI", desc: "Set up, build, check", icon: Tech, tone: "blue", art: artScreen },
  check: { to: "check", title: "Check if it can ship", desc: "Ready, needs a review, or not ready", icon: ClipboardCheck, tone: "green", art: artCheck },
  finder: { to: "finder", title: "Component finder", desc: "Search by what it does", icon: Magnifier, tone: "blue" },
  version: { to: "version", title: "Check your version", desc: `Latest is v${DS_VERSION}`, icon: Refresh, tone: "orange" },
  handoff: { to: "handoff", title: "Handoff and design QA", desc: "Hand a design over, then check the build", icon: Share, tone: "green" },
  request: { to: "request", title: "Request a component", desc: "Ask for one the library doesn't have", icon: Plus, tone: "purple" },
  components: { to: "components", title: "Components", desc: "Get the code for each one", icon: Layers, tone: "blue" },
  changelog: { to: "changelog", title: "Changelog", desc: "Breaking changes marked", icon: Time, tone: "purple" },
  brandGuide: { to: "brand-guidelines", title: "Brand guidelines", desc: "Answers by question: logo, colour, tone", icon: BookOpen, tone: "purple" },
  kit: { to: "brand-kit", title: "Brand kit", desc: "Logos and files to download", icon: Download, tone: "orange" },
};

/* What each kind of visitor comes for, in one click (principle 3). */
const SETS: Record<ViewId, Tile[]> = {
  pm: [T.write, T.image, T.screen, T.check],
  des: [T.finder, T.version, T.handoff, T.request],
  dev: [T.components, T.version, T.handoff, T.changelog],
  brand: [T.brandGuide, T.kit, T.image, T.check],
};

const TITLES: Record<ViewId, string> = {
  pm: "What's on your mind today?",
  des: "What's on your mind today?",
  dev: "Find the code for a design",
  brand: "Make something on brand",
};

/** Second-tier links, by the names the menu uses. */
const ALSO: Partial<Record<ViewId, { links: [string, string][]; note: string }>> = {
  des: {
    links: [
      ["write", "Write copy"],
      ["image", "Create an image"],
      ["screen", "Build a screen with AI"],
      ["check", "Check if it can ship"],
      ["rules", "Guidelines"],
      ["roles", "Designer roles"],
    ],
    note: "Guidelines holds the copy, image and UI rules. They are the same ones product managers see.",
  },
  dev: {
    links: [
      ["finder", "Component finder"],
      ["workflows", "AI workflows"],
      ["request", "Request a component"],
    ],
    note: "AI workflows says what you get when a PM builds a screen with AI.",
  },
  brand: {
    links: [
      ["rule-copy", "Copy rules"],
      ["rule-image", "Image rules"],
      ["write", "Write copy"],
      ["roles", "Designer roles"],
    ],
    note: "Campaign copy and campaign images always need a review. Check if it can ship says who reviews them.",
  },
};

/** Developer Home: type a name and land on the component. One match (or an exact name) opens its page;
    anything else opens the Component finder with the search filled in. */
function FindForm() {
  const [query, setQuery] = useState("");
  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return go("finder");
    const lower = q.toLowerCase();
    const found = findComponents(q);
    // A result can be a part that is explained on another component's page, so count pages, not results.
    const pages = Array.from(new Set(found.hits.map((hit) => hit.doc)));
    const exact =
      COMPONENTS.find((doc) => doc.name.toLowerCase() === lower || doc.tag.toLowerCase() === lower || doc.slug === lower) ??
      found.hits.find((hit) => hit.part?.name.toLowerCase() === lower)?.doc;
    const page = exact ?? (!found.near && pages.length === 1 ? pages[0] : undefined);
    go(page ? `components/${page.slug}/code` : `finder/${encodeURIComponent(q)}`);
  }
  return (
    <Card variant="secondary">
      <CardBody>
        <form onSubmit={onSubmit} className="flex w-full items-center gap-12">
          <TextInput inputType="search" aria-label="Search components" placeholder="Type the component name from the handoff, or what it does" leftIcon={<Magnifier />} value={query} onChange={(e) => setQuery(e.target.value)} className="grow" />
          <Button type="submit" size="md">
            Find
          </Button>
        </form>
        <Typography textStyle="helper-sm-regular" color="secondary">
          One match opens that component's code. More than one opens the Component finder.
        </Typography>
      </CardBody>
    </Card>
  );
}

/** "Show Home for": one click changes what Home leads with. It lives in Your profile. */
export function ViewSwitch() {
  const { view } = useStore();
  return (
    <div className="flex flex-wrap items-center gap-8" role="group" aria-label="Show Home for">
      <Typography as="span" textStyle="label-md-medium" color="secondary" className="pr-4">
        Show Home for
      </Typography>
      {VIEWS.map((v) => (
        <Chip key={v.id} size="sm" label={v.label} selected={view === v.id} onSelect={() => setState({ view: v.id })} />
      ))}
    </div>
  );
}

/** The walkthrough: one strip above the cards, with a thumbnail and a play button. A stand-in until the video is recorded. */
function Video() {
  const [shown, setShown] = useState(false);
  return (
    <div className="ad-video">
      <button type="button" className="ad-video-strip" aria-expanded={shown} onClick={() => setShown((s) => !s)}>
        <span className="ad-video-thumb" aria-hidden="true">
          <img src={videoThumb} alt="" />
          <span className="ad-video-play" />
        </span>
        <span className="flex min-w-0 grow flex-col gap-2">
          <Typography as="span" textStyle="label-lg-medium">
            Watch the video
          </Typography>
          <Typography as="span" textStyle="body-md-regular" color="secondary">
            What this site does and where to start.
          </Typography>
        </span>
        <Typography as="span" textStyle="body-md-regular" color="secondary" className="flex-none">
          2 min
        </Typography>
      </button>
      {shown && (
        <Typography as="p" textStyle="helper-sm-regular" color="secondary" role="status">
          Stand-in: plays the walkthrough. It is not recorded yet.
        </Typography>
      )}
    </div>
  );
}

export function Home() {
  const { user, view, flow, team, welcomed } = useStore();
  const model = teamModel(team);
  const also = ALSO[view];
  const phrase = viewPhrase(view);
  /** A row shows drawings only when every card in it has one, so a row never mixes drawings and icon tiles. */
  const drawn = SETS[view].every((tile) => tile.art);

  return (
    <article className="ad-enter flex grow flex-col">
      <header className="ad-hero">
        <div className="ad-wrap flex flex-col gap-24">
          {!welcomed && (
            <Alert variant="info" title="Welcome to acko.design" dismissible onDismiss={() => setState({ welcomed: true })}>
              {flow === "1" ? (
                <>
                  Home is showing tasks for {phrase}. Do something else? Switch the view in <A to="profile">Your profile</A>. It changes only Home: the menu on the left is the same for everyone.
                </>
              ) : (
                <>
                  Home is set up for {phrase}, from your answers. To see another view, change it in <A to="profile">Your profile</A>. It changes only Home: the menu on the left is the same for everyone.
                </>
              )}
            </Alert>
          )}
          <div className="flex min-w-0 flex-col gap-8">
            <Typography as="p" textStyle="label-lg-medium" color="secondary">
              Hi {user?.name ?? "there"}
            </Typography>
            <Typography as="h1" textStyle="display-md">
              {TITLES[view]}
            </Typography>
            <Typography as="p" textStyle="body-lg-regular" color="secondary" className="ad-prose">
              Make copy, images and screens that look and sound like ACKO, and check if they can ship.
            </Typography>
          </div>
        </div>
      </header>

      <div className="ad-body">
        <div className="ad-wrap flex flex-col gap-48">
          {view === "dev" && <FindForm />}

          <div className="flex flex-col gap-16">
            <Video />
            <section aria-label="Start here" className="grid grid-cols-4 gap-16">
              {SETS[view].map((tile) => (
                <LinkCard key={tile.title} as="h2" to={tile.to} title={tile.title} desc={tile.desc} media={<Art icon={tile.icon} tone={tile.tone} art={drawn ? tile.art : undefined} />} />
              ))}
            </section>
          </div>

          {(view === "des" || view === "dev") && (
            <Section id="design-system" title="Design system" lead={`Umbrella v${DS_VERSION}: the same names in Figma and in code.`} aside={<Go to="ds">Everything in the design system</Go>}>
              <div className="grid grid-cols-2 gap-16">
                <LinkCard to="foundations" title="Foundations" desc="Colour, type, spacing, radius, shadows, motion, icons and every token." icon={<Colour />} />
                {view === "des" ? (
                  <LinkCard to="components" title="Components" desc={`${COMPONENT_COUNTS.packaged} ready-made parts you can install. Try each one live, see when to use it, copy its code.`} icon={<Layers />} />
                ) : (
                  <LinkCard to="foundations/tokens" title="All tokens" desc="Every token in one searchable list, with its value in light and dark." icon={<Magnifier />} />
                )}
              </div>
            </Section>
          )}

          {view === "des" && (
            <Card variant="secondary">
              <CardBody>
                <CardTitle as="h2">Latest release: v{DS_VERSION} · 1 Dec</CardTitle>
                <Typography textStyle="body-md-regular" color="secondary">
                  3 changes. 1 needs you to update your file: Drawer.
                </Typography>
                <Go to="changelog/c-drawer">See what to change</Go>
                <Typography textStyle="helper-sm-regular" color="secondary">
                  Sample entry.
                </Typography>
              </CardBody>
            </Card>
          )}

          {view === "dev" && (
            <Card variant="secondary">
              <CardBody>
                <CardTitle as="h2">v{DS_VERSION} · 1 breaking change</CardTitle>
                <Typography textStyle="body-md-regular" color="secondary">
                  Drawer: one prop renamed.
                </Typography>
                <Go to="changelog/c-drawer">Plan your upgrade</Go>
                <Typography textStyle="helper-sm-regular" color="secondary">
                  Sample entry.
                </Typography>
              </CardBody>
            </Card>
          )}

          {also && (
            <Section id="also" title="Also for you">
              <div className="flex flex-wrap items-center gap-x-24 gap-y-8">
                {also.links.map(([to, label]) => (
                  <Go key={to} to={to}>
                    {label}
                  </Go>
                ))}
              </div>
              <Small>{also.note}</Small>
            </Section>
          )}

          {flow === "2" && model && (
            <Card variant="secondary">
              <CardBody>
                <CardTitle as="h2">
                  Your team: {team} · {model === "Embedded" ? "embedded designer" : "consultant designer"}
                </CardTitle>
                <Typography textStyle="body-md-regular" color="secondary">
                  {model === "Embedded" ? "A designer sits in your team full time." : "A designer joins your team for a set piece of work."}
                </Typography>
                <div className="flex flex-wrap items-start gap-16">
                  <StandIn label="Message your designer" does="Opens a Slack message to your team's designer." />
                  <span className="flex flex-wrap items-center gap-16 pt-10">
                    <A to="roles" className="acko-text-label-md-medium">
                      Designer roles
                    </A>
                    <A to="profile" className="acko-text-label-md-medium">
                      Change team
                    </A>
                  </span>
                </div>
              </CardBody>
            </Card>
          )}
        </div>
      </div>
    </article>
  );
}
