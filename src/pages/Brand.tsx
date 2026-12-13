import { Card } from "@acko/card";
import { Typography } from "@acko/typography";
import { A, CardAction, CardBody, CardTitle, Go, LinkCard, P, Section, Small, StandIn } from "../ui/basics";
import { Page, WhatChanged } from "../ui/page";

const BRAND_CRUMB = { label: "Brand", to: "brand" };

/** Said plainly wherever an answer has not been written yet, with the two ways to get it today. */
function NotYet() {
  return (
    <div className="flex flex-col items-start gap-12">
      <Small>This answer is still to be moved over from the brand guidelines doc. Until it is, read it in the doc or ask a visual designer.</Small>
      <div className="flex flex-wrap items-start gap-12">
        <StandIn label="Open the doc" does="Opens the brand guidelines doc." />
        <StandIn label="Message a visual designer" does="Opens a Slack message to a visual designer." />
      </div>
    </div>
  );
}

/** Brand: the landing page. */
export function BrandHome() {
  return (
    <Page
      title="Brand"
      lead="The brand guidelines and files, in one place. Three answers are still being moved here from the brand guidelines doc: each of those links to the doc and to a visual designer."
      owner="Visual design"
      updated="28 Nov 2026"
    >
      <div className="grid grid-cols-2 gap-16">
        <LinkCard as="h2" to="brand-guidelines" title="Brand guidelines" desc="Answers by question" />
        <LinkCard as="h2" to="brand-kit" title="Brand kit" desc="Logos and files" />
      </div>
    </Page>
  );
}

/** One section per question. */
export function BrandGuidelines() {
  return (
    <Page
      title="Brand guidelines"
      lead="Find your question. Each answer has its files beside it."
      crumbs={[BRAND_CRUMB, { label: "Brand guidelines" }]}
      owner="Visual design"
      updated="28 Nov 2026"
      toc={[
        { id: "changes", label: "What changed" },
        { id: "b-logo", label: "Logo" },
        { id: "b-colour", label: "Colours" },
        { id: "b-type", label: "Fonts" },
        { id: "b-voice", label: "Voice" },
        { id: "b-img", label: "Images" },
        { id: "b-mkt", label: "Marketing or product" },
      ]}
    >
      <WhatChanged page="brand-guidelines">
        <Small>
          The updated answer is still in the brand guidelines doc. It will sit under <A to="brand-guidelines/b-logo">Which logo do I use, and where?</A>
        </Small>
      </WhatChanged>

      <Section id="b-logo" title="Which logo do I use, and where?">
        <NotYet />
        <div>
          <Go to="brand-kit">Logo files, in the Brand kit</Go>
        </div>
      </Section>

      <Section id="b-colour" title="What are the brand colours?">
        <NotYet />
        <P>
          The colours in use today are in the design system: <A to="foundations/color">Colour</A>.
        </P>
      </Section>

      <Section id="b-type" title="Which fonts do we use?">
        <NotYet />
        <P>
          The fonts and text sizes in use today are in the design system: <A to="foundations/typography">Typography</A>.
        </P>
      </Section>

      <Section id="b-voice" title="How should we sound?">
        <P>
          Simple, honest, helpful. For product copy, see the <A to="rule-copy">Copy rules</A>.
        </P>
      </Section>

      <Section id="b-img" title="What kind of images?">
        <P>
          See the <A to="rule-image">Image rules</A>, with do and don't examples.
        </P>
      </Section>

      <Section id="b-mkt" title="Does this apply to marketing or to the product?">
        <P>Both. Where they differ, the page says so.</P>
      </Section>
    </Page>
  );
}

const KIT: { title: string; formats?: string; label: string; does: string }[] = [
  { title: "Logo pack", formats: "SVG, PNG", label: "Download", does: "Downloads the logo pack." },
  { title: "Presentation template", label: "Download", does: "Downloads the presentation template." },
  { title: "Approved imagery", label: "Open", does: "Opens the approved imagery folder." },
];

/** Three files to download or open. The buttons are stand-ins. */
export function BrandKit() {
  return (
    <Page
      title="Brand kit"
      lead="Logos, templates and approved imagery."
      crumbs={[BRAND_CRUMB, { label: "Brand kit" }]}
      owner="Visual design"
      updated="28 Nov 2026"
    >
      <div className="grid grid-cols-3 gap-16">
        {KIT.map((item) => (
          <Card key={item.title} variant="primary" className="flex h-full flex-col">
            <CardBody className="grow">
              <div className="flex flex-col gap-4">
                <CardTitle as="h2">{item.title}</CardTitle>
                {item.formats && (
                  <Typography textStyle="body-md-regular" color="secondary">
                    {item.formats}
                  </Typography>
                )}
              </div>
              <CardAction className="mt-auto">
                <StandIn label={item.label} does={item.does} />
              </CardAction>
            </CardBody>
          </Card>
        ))}
      </div>
    </Page>
  );
}

/** Shown for every Brand address while the section is being built. */
export function BrandSoon() {
  return (
    <article className="ad-enter ad-soon">
      <Typography as="h1" textStyle="display-md">
        Under construction
      </Typography>
      <Typography as="p" textStyle="body-lg-regular" color="secondary">
        The Brand section is being built.
      </Typography>
    </article>
  );
}
