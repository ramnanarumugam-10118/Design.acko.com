import { useState } from "react";
import { Avatar } from "@acko/avatar";
import { Button } from "@acko/button";
import { Card } from "@acko/card";
import { RadioGroup } from "@acko/radio";
import { Typography } from "@acko/typography";
import { go } from "../lib/router";
import { grouped, search } from "../lib/search";
import { TEAMS, VIEWS, viewPhrase } from "../lib/site";
import { setState, signOut, useStore, type ViewId } from "../lib/store";
import { openPanel } from "../lib/ui";
import { NoResults } from "../shell/Shell";
import { A, CardBody, Section, Small } from "../ui/basics";
import { Page } from "../ui/page";
import { ViewSwitch } from "./Home";

export function Profile() {
  const { user, flow, view, team } = useStore();
  const [saved, setSaved] = useState(false);
  if (!user) return null;

  return (
    <Page title="Your profile" owner="Design system team" updated="3 Dec 2026">
      <div className="ad-panel flex flex-wrap items-center justify-between gap-16">
        <Avatar size={48} initials={user.name.charAt(0).toUpperCase()} name={user.name} subtext={user.email} layout="horizontal" />
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            signOut();
            go("home");
          }}
        >
          Sign out
        </Button>
      </div>

      {flow === "2" ? (
        <Section id="role" title="Your role and team" lead="This decides what Home shows first. The menu stays the same for everyone.">
          <Card variant="primary">
            <CardBody roomy>
              <RadioGroup
                label="Your role"
                options={VIEWS.map((v) => ({ value: v.id, label: v.label, description: v.hint }))}
                value={view}
                onChange={(value) => {
                  setState({ view: value as ViewId });
                  setSaved(true);
                }}
              />
              <RadioGroup
                label="Your team"
                orientation="horizontal"
                options={TEAMS.map((t) => ({ value: t.name, label: t.name }))}
                value={team}
                onChange={(value) => {
                  setState({ team: value });
                  setSaved(true);
                }}
              />
              <div className="flex flex-wrap items-center gap-16">
                <Button size="md" onClick={() => go("home")}>
                  Go to Home
                </Button>
                <Typography as="p" textStyle="body-md-regular" color="success" role="status">
                  {saved ? `Saved. Home shows tasks for ${viewPhrase(view)}.` : ""}
                </Typography>
              </div>
            </CardBody>
          </Card>
        </Section>
      ) : (
        <Section id="view" title="Home view" lead="This decides what Home shows first. The menu stays the same for everyone.">
          <ViewSwitch />
          <Small>
            Now showing tasks for {viewPhrase(view)} on <A to="home">Home</A>.
          </Small>
        </Section>
      )}
    </Page>
  );
}

export function SearchResults({ query }: { query: string }) {
  const q = query.trim();
  const groups = grouped(search(q));
  const count = groups.reduce((n, g) => n + g.hits.length, 0);

  return (
    <Page title="Search results" lead={q ? `${count} ${count === 1 ? "result" : "results"} for “${q}”` : "Type in the search box at the top of the page."} owner="Design system team" updated="11 Dec 2026">
      {q && count === 0 && (
        <div className="ad-panel flex flex-col gap-8">
          <NoResults query={q} />
          <Typography as="p" textStyle="helper-sm-regular" color="secondary">
            Searches that find nothing are logged, so the page owners know what to write next.
          </Typography>
        </div>
      )}
      {groups.map((group) => (
        <Section key={group.group} id={`g-${group.group.toLowerCase().replace(/\s+/g, "-")}`} title={group.group}>
          <div className="ad-frame">
            {group.hits.map((hit) => (
              <a
                key={hit.to}
                href={`#${hit.to}`}
                className="ad-row grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
                onClick={(e) => {
                  if (hit.to === "talk") {
                    e.preventDefault();
                    openPanel("chat");
                  }
                }}
              >
                <Typography as="span" textStyle="label-lg-medium">
                  {hit.title}
                </Typography>
                <Typography as="span" textStyle="body-md-regular" color="secondary">
                  {hit.desc}
                </Typography>
              </a>
            ))}
          </div>
        </Section>
      ))}
    </Page>
  );
}
