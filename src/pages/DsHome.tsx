import { useEffect, useMemo, useState } from "react";
import { Badge } from "@acko/badge";
import { ClipboardCheck, Magnifier, Plus, Refresh, Tech, Time } from "@acko/icons";
import { TextInput } from "@acko/text-input";
import { Typography } from "@acko/typography";
import { findComponents } from "../ds/find";
import { FOUNDATIONS } from "../ds/foundations";
import { COMPONENTS, COMPONENT_COUNTS, COMPONENT_COUNT_LINE } from "../ds/registry";
import { isLocal } from "../ds/spec";
import { DS_UPDATED, DS_VERSION } from "../lib/site";
import { A, Code, Go, LinkCard, Section, Small, StandIn } from "../ui/basics";
import { Page } from "../ui/page";
import { ComponentCard, Preview, StatusBadge } from "./Components";

const MOST_USED = ["button", "text-input", "card", "alert", "dropdown", "dialog"];

export function DsHome() {
  const button = COMPONENTS.find((c) => c.slug === "button");
  const used = MOST_USED.map((slug) => COMPONENTS.find((c) => c.slug === slug)).filter((c) => c !== undefined);

  return (
    <Page
      title="Design system"
      lead="Umbrella is what every ACKO screen is built from. Look up a colour or a size in Foundations, pick a ready-made part in Components, and copy the code."
      meta={
        <>
          <Badge variant="outline" color="purple" size="md">
            Umbrella v{DS_VERSION}
          </Badge>
          <Badge variant="outline" color="grey" size="md">
            {COMPONENT_COUNTS.packaged} components to install
          </Badge>
        </>
      }
      actions={<StandIn label="Open in Figma" does="Opens the full Umbrella library in Figma: foundations, components, icons, patterns." />}
      owner="Design system team"
      updated={DS_UPDATED}
    >
      <Section id="find" title="Find your way">
        <div className="grid grid-cols-2 gap-16">
          <LinkCard
            to="foundations"
            title="Foundations"
            desc={`${FOUNDATIONS.map((f) => f.label).slice(0, 6).join(", ")}, icons and every token. Each one has a name, so nothing is made up.`}
            cta="Open Foundations"
            media={
              <>
                {["Purple", "Orange", "Blue", "Green", "Pink"].map((c) => (
                  <span key={c} className="ad-pv-bar" style={{ background: `var(--surfaceAccent${c})` }} />
                ))}
                <Typography as="span" textStyle="display-xl" className="pl-16">
                  Aa
                </Typography>
              </>
            }
          />
          <LinkCard
            to="components"
            title="Components"
            desc={`${COMPONENT_COUNT_LINE}. Try each one live, see when to use it, and copy its code.`}
            cta="Open Components"
            media={button ? <Preview doc={button} /> : undefined}
          />
        </div>
      </Section>

      {used.length > 0 && (
        <Section id="most-used" title="Most used" aside={<Go to="components">All components</Go>}>
          <div className="grid grid-cols-3 gap-16">
            {used.map((doc) => (
              <ComponentCard key={doc.slug} doc={doc} />
            ))}
          </div>
        </Section>
      )}

      <Section id="work" title="Working with it" lead="Find a part, stay up to date, and hand work over.">
        <div className="grid grid-cols-3 gap-16">
          <LinkCard to="finder" title="Component finder" desc="Search by what it does" icon={<Magnifier />} />
          <LinkCard to="version" title="Check your version" desc="In Figma and in code" icon={<Refresh />} />
          <LinkCard to="request" title="Request a component" desc="And what happens next" icon={<Plus />} />
          <LinkCard to="handoff" title="Handoff and design QA" desc="Steps and the ACKO UI checker" icon={<ClipboardCheck />} />
          <LinkCard to="plugins" title="Plugins" desc="In progress" icon={<Tech />} />
          <LinkCard to="changelog" title="Changelog" desc="What changed, newest first" icon={<Time />} />
        </div>
      </Section>
    </Page>
  );
}

export function Finder({ initial = "" }: { initial?: string }) {
  const [query, setQuery] = useState(initial);
  const found = useMemo(() => findComponents(query), [query]);
  const q = query.trim();

  useEffect(() => {
    setQuery(initial);
  }, [initial]);

  return (
    <Page
      title="Component finder"
      lead="Search by name or by what it does, such as “pick a date” or “show an error”."
      crumbs={[{ label: "Design system", to: "ds" }, { label: "Component finder" }]}
      owner="Design system team"
      updated="11 Dec 2026"
      actions={
        <div className="w-480">
          <TextInput inputType="search" aria-label="Search components" placeholder="Search components" leftIcon={<Magnifier />} value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      }
    >
      <section className="flex flex-col gap-16" aria-live="polite">
        <Typography as="h2" textStyle="heading-lg">
          {!q
            ? "All components"
            : found.hits.length === 0
              ? `No component matches “${q}”`
              : found.near
                ? `No component matches “${q}” exactly. These are the closest:`
                : `${found.hits.length} ${found.hits.length === 1 ? "match" : "matches"} for “${q}”`}
        </Typography>
        {!q && <Small>{COMPONENT_COUNT_LINE}.</Small>}
        {found.hits.length > 0 && (
          <div className="ad-frame">
            {found.hits.map(({ doc, part }) => {
              const of = part ?? doc;
              return (
                <a key={part ? `${doc.slug}-${part.tag}` : doc.slug} href={`#components/${doc.slug}`} className="ad-row grid-cols-[minmax(0,2fr)_minmax(0,3fr)_minmax(0,3fr)]">
                  <span className="flex flex-col items-start gap-4">
                    <Typography as="span" textStyle="label-lg-medium">
                      {of.name}
                    </Typography>
                    {isLocal(doc) ? (
                      <StatusBadge doc={doc} />
                    ) : (
                      <Typography as="span" textStyle="helper-sm-regular" color="secondary">
                        {doc.slug === "icon" ? "In code: an icon name, such as " : "In code: "}
                        <Code>{of.tag}</Code>
                      </Typography>
                    )}
                  </span>
                  <Typography as="span" textStyle="body-md-regular">
                    {of.summary}
                  </Typography>
                  <Typography as="span" textStyle="body-md-regular" color="secondary">
                    {part ? `It is explained on the ${doc.name} page, which this row opens.` : `Use it for: ${doc.when[0]}`}
                  </Typography>
                </a>
              );
            })}
          </div>
        )}
      </section>
      <Small>
        Can't find it? <A to="request">Request a component</A>, or browse <A to="components">all components by group</A>.
      </Small>
    </Page>
  );
}
