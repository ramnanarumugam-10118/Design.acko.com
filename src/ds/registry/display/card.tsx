import { Badge } from "@acko/badge";
import { Button } from "@acko/button";
import { Card } from "@acko/card";
import type { CardVariant } from "@acko/card";
import { ArrowRight, Claim } from "@acko/icons";
import { Typography } from "@acko/typography";
import { CardAction, CardBody, CardTitle, Ic } from "../../../ui/basics";
import type { ComponentDoc } from "../../types";
import { imports, nest } from "./snippet";

const IMPORT = `import { Card } from "@acko/card";
import { Typography } from "@acko/typography";`;

/* What the shown code uses for each part: a plain element with the official class from @acko/css.
   The live examples use this site's CardBody, CardTitle and CardAction, which print the same markup. */
const TITLE = `<Typography as="h3" textStyle="heading-lg" className="acko-card__title">`;

export const card: ComponentDoc = {
  slug: "card",
  name: "Card",
  tag: "Card",
  pkg: "@acko/card",
  category: "display",
  summary: "Groups everything about one thing, like a policy or a claim, in one box.",
  keywords: "box container panel tile group policy summary plan section block clickable link grid",
  preview: () => (
    <div className="w-220">
      <Card>
        <CardBody>
          <Badge color="green">Active</Badge>
          <CardTitle as="p">Car insurance</CardTitle>
          <Typography textStyle="body-sm-regular" color="secondary">
            Renews on 14 March 2027
          </Typography>
        </CardBody>
      </Card>
    </div>
  ),

  playground: {
    controls: [
      { kind: "choice", id: "variant", label: "Variant", options: ["primary", "secondary", "muted", "accent", "ghost"], initial: "primary" },
      { kind: "text", id: "title", label: "Title", initial: "Car insurance" },
      { kind: "bool", id: "badge", label: "Badge above the title", initial: true },
      { kind: "bool", id: "action", label: "Action at the bottom", initial: true },
    ],
    render: (v) => (
      <div className="w-320 max-w-full">
        <Card variant={v.variant as CardVariant}>
          <CardBody>
            {v.badge === true && <Badge color="green">Active</Badge>}
            <CardTitle>{String(v.title) || "Car insurance"}</CardTitle>
            <Typography textStyle="body-md-regular" color="secondary">
              Renews on 14 March 2027.
            </Typography>
            {v.action === true && (
              <CardAction>
                <Button variant="secondary" size="sm">
                  View policy
                </Button>
              </CardAction>
            )}
          </CardBody>
        </Card>
      </div>
    ),
    code: (v) => {
      const body = nest("div", { className: "acko-card__body" }, [
        v.badge === true ? `<Badge color="green">Active</Badge>` : "",
        `${TITLE}${String(v.title) || "Car insurance"}</Typography>`,
        `<Typography textStyle="body-md-regular" color="secondary">Renews on 14 March 2027.</Typography>`,
        v.action === true ? `<div className="acko-card__action">\n  <Button variant="secondary" size="sm">View policy</Button>\n</div>` : "",
      ]);
      return (
        imports(
          v.badge === true && `import { Badge } from "@acko/badge";`,
          v.action === true && `import { Button } from "@acko/button";`,
          `import { Card } from "@acko/card";`,
          `import { Typography } from "@acko/typography";`,
        ) +
        "\n\n" +
        nest("div", { className: "w-320 max-w-full" }, [nest("Card", { variant: v.variant }, [body], { variant: "primary" })])
      );
    },
  },

  examples: [
    {
      id: "policy",
      title: "A policy card",
      note: "Badge above the title, then the title, the text and one action. They stack from top to bottom. The parent sets the card's width.",
      code: `<div className="w-320 max-w-full">
  <Card>
    <div className="acko-card__body">
      <Badge color="green">Active</Badge>
      <Typography as="h3" textStyle="heading-lg" className="acko-card__title">Car insurance</Typography>
      <Typography textStyle="body-md-regular" color="secondary">
        Maruti Swift, KA 01 AB 1234. Renews on 14 March 2027.
      </Typography>
      <div className="acko-card__action">
        <Button variant="secondary" size="sm">View policy</Button>
      </div>
    </div>
  </Card>
</div>`,
      render: () => (
        <div className="w-320 max-w-full">
          <Card>
            <CardBody>
              <Badge color="green">Active</Badge>
              <CardTitle>Car insurance</CardTitle>
              <Typography textStyle="body-md-regular" color="secondary">
                Maruti Swift, KA 01 AB 1234. Renews on 14 March 2027.
              </Typography>
              <CardAction>
                <Button variant="secondary" size="sm">
                  View policy
                </Button>
              </CardAction>
            </CardBody>
          </Card>
        </div>
      ),
    },
    {
      id: "variants",
      title: "Variants",
      note: "primary is raised. The other four are flat.",
      fill: true,
      code: `<div className="@container w-full">
  <div className="grid gap-16 @xl:grid-cols-3">
    <Card>
      <div className="acko-card__body">
        <Typography as="h3" textStyle="heading-lg" className="acko-card__title">Primary</Typography>
        <Typography textStyle="body-md-regular" color="secondary">Raised, with a soft shadow. The default on a normal page.</Typography>
      </div>
    </Card>
    <Card variant="secondary">
      <div className="acko-card__body">
        <Typography as="h3" textStyle="heading-lg" className="acko-card__title">Secondary</Typography>
        <Typography textStyle="body-md-regular" color="secondary">Flat, with a thin border. For cards on a tinted surface.</Typography>
      </div>
    </Card>
    <Card variant="muted">
      <div className="acko-card__body">
        <Typography as="h3" textStyle="heading-lg" className="acko-card__title">Muted</Typography>
        <Typography textStyle="body-md-regular" color="secondary">A grey tint. For quieter, supporting content.</Typography>
      </div>
    </Card>
    <Card variant="accent">
      <div className="acko-card__body">
        <Typography as="h3" textStyle="heading-lg" className="acko-card__title">Accent</Typography>
        <Typography textStyle="body-md-regular" color="secondary">A lavender tint. For the one card you want to stand out.</Typography>
      </div>
    </Card>
    <Card variant="ghost">
      <div className="acko-card__body">
        <Typography as="h3" textStyle="heading-lg" className="acko-card__title">Ghost</Typography>
        <Typography textStyle="body-md-regular" color="secondary">No fill and no border. Groups content without a box.</Typography>
      </div>
    </Card>
  </div>
</div>`,
      render: () => (
        <div className="@container w-full">
          <div className="grid gap-16 @xl:grid-cols-3">
            <Card>
              <CardBody>
                <CardTitle>Primary</CardTitle>
                <Typography textStyle="body-md-regular" color="secondary">
                  Raised, with a soft shadow. The default on a normal page.
                </Typography>
              </CardBody>
            </Card>
            <Card variant="secondary">
              <CardBody>
                <CardTitle>Secondary</CardTitle>
                <Typography textStyle="body-md-regular" color="secondary">
                  Flat, with a thin border. For cards on a tinted surface.
                </Typography>
              </CardBody>
            </Card>
            <Card variant="muted">
              <CardBody>
                <CardTitle>Muted</CardTitle>
                <Typography textStyle="body-md-regular" color="secondary">
                  A grey tint. For quieter, supporting content.
                </Typography>
              </CardBody>
            </Card>
            <Card variant="accent">
              <CardBody>
                <CardTitle>Accent</CardTitle>
                <Typography textStyle="body-md-regular" color="secondary">
                  A lavender tint. For the one card you want to stand out.
                </Typography>
              </CardBody>
            </Card>
            <Card variant="ghost">
              <CardBody>
                <CardTitle>Ghost</CardTitle>
                <Typography textStyle="body-md-regular" color="secondary">
                  No fill and no border. Groups content without a box.
                </Typography>
              </CardBody>
            </Card>
          </div>
        </div>
      ),
    },
    {
      id: "grid",
      title: "Cards in a grid",
      note: "Cards in a row are the same height, and each action is pinned to the bottom, so the buttons line up even when the text lengths differ.",
      fill: true,
      code: `<div className="@container w-full">
  <div className="grid gap-16 @xl:grid-cols-3">
    <Card className="flex h-full flex-col">
      <div className="acko-card__body grow">
        <Typography as="h3" textStyle="heading-lg" className="acko-card__title">Third-party</Typography>
        <Typography textStyle="body-md-regular" color="secondary">
          Covers harm to other people and their property.
        </Typography>
        <div className="acko-card__action mt-auto">
          <Button variant="secondary" size="sm">Choose third-party</Button>
        </div>
      </div>
    </Card>
    <Card className="flex h-full flex-col">
      <div className="acko-card__body grow">
        <Badge color="purple">Recommended</Badge>
        <Typography as="h3" textStyle="heading-lg" className="acko-card__title">Comprehensive</Typography>
        <Typography textStyle="body-md-regular" color="secondary">
          Covers your own car too: accidents, theft, fire and floods. Add zero depreciation for ₹1,200.
        </Typography>
        <div className="acko-card__action mt-auto">
          <Button size="sm">Choose comprehensive</Button>
        </div>
      </div>
    </Card>
    <Card className="flex h-full flex-col">
      <div className="acko-card__body grow">
        <Typography as="h3" textStyle="heading-lg" className="acko-card__title">Own damage</Typography>
        <Typography textStyle="body-md-regular" color="secondary">
          Covers only your own car. For people who already have third-party cover.
        </Typography>
        <div className="acko-card__action mt-auto">
          <Button variant="secondary" size="sm">Choose own damage</Button>
        </div>
      </div>
    </Card>
  </div>
</div>`,
      render: () => (
        <div className="@container w-full">
          <div className="grid gap-16 @xl:grid-cols-3">
            <Card className="flex h-full flex-col">
              <CardBody className="grow">
                <CardTitle>Third-party</CardTitle>
                <Typography textStyle="body-md-regular" color="secondary">
                  Covers harm to other people and their property.
                </Typography>
                <CardAction className="mt-auto">
                  <Button variant="secondary" size="sm">
                    Choose third-party
                  </Button>
                </CardAction>
              </CardBody>
            </Card>
            <Card className="flex h-full flex-col">
              <CardBody className="grow">
                <Badge color="purple">Recommended</Badge>
                <CardTitle>Comprehensive</CardTitle>
                <Typography textStyle="body-md-regular" color="secondary">
                  Covers your own car too: accidents, theft, fire and floods. Add zero depreciation for ₹1,200.
                </Typography>
                <CardAction className="mt-auto">
                  <Button size="sm">Choose comprehensive</Button>
                </CardAction>
              </CardBody>
            </Card>
            <Card className="flex h-full flex-col">
              <CardBody className="grow">
                <CardTitle>Own damage</CardTitle>
                <Typography textStyle="body-md-regular" color="secondary">
                  Covers only your own car. For people who already have third-party cover.
                </Typography>
                <CardAction className="mt-auto">
                  <Button variant="secondary" size="sm">
                    Choose own damage
                  </Button>
                </CardAction>
              </CardBody>
            </Card>
          </div>
        </div>
      ),
    },
    {
      id: "link",
      title: "A whole card that opens something",
      note: "The action is stretched, so a click anywhere on the card presses its one button. Only that button takes keyboard focus.",
      code: `<div className="w-320 max-w-full">
  <Card>
    <div className="acko-card__body">
      <span className="inline-flex size-24 shrink-0 text-(--iconBrand) [&_svg]:size-full" aria-hidden="true">
        <Claim />
      </span>
      <Typography as="h3" textStyle="heading-lg" className="acko-card__title">Raise a claim</Typography>
      <Typography textStyle="body-md-regular" color="secondary">
        Tell us what happened. It takes about 5 minutes.
      </Typography>
      <div className="acko-card__action acko-card__action--stretched">
        <Button variant="link" iconRight={<ArrowRight />}>Start a claim</Button>
      </div>
    </div>
  </Card>
</div>`,
      render: () => (
        <div className="w-320 max-w-full">
          <Card>
            <CardBody>
              <Ic size={24} className="text-(--iconBrand)">
                <Claim />
              </Ic>
              <CardTitle>Raise a claim</CardTitle>
              <Typography textStyle="body-md-regular" color="secondary">
                Tell us what happened. It takes about 5 minutes.
              </Typography>
              <CardAction stretched>
                <Button variant="link" iconRight={<ArrowRight />}>
                  Start a claim
                </Button>
              </CardAction>
            </CardBody>
          </Card>
        </div>
      ),
    },
  ],

  when: [
    "One thing people scan on its own: a policy, a claim, a plan, a family member.",
    "A few choices side by side, like plans to compare.",
    "A form or a group of fields. Form fields always sit inside a card, not on the bare page.",
    "A link to another place that needs a title and a line of help.",
  ],
  notFor: [
    "Rows in one long list: use a flat list with separators.",
    "A message that needs attention: use an alert.",
    "A full-width band of colour behind a section: use a surface.",
  ],
  choose: [
    "primary (raised) on the normal page background. secondary (flat) on a secondary or brand-light surface.",
    "accent for the one card that should stand out, muted for supporting content, ghost when you want the grouping without a box.",
    "If the whole card should open something, add acko-card__action--stretched to its one action. Use onTap only when the card has no button or link inside.",
  ],
  pairs: [
    ["Stack the title and the text under it, from top to bottom.", "Put the title on the left and its text on the right."],
    ["In a grid, make the cards the same height and pin each action to the bottom.", "Let the buttons sit at different heights because the text lengths differ."],
    ["Keep one main action per card.", "Put two primary buttons in one card."],
    ["Write every card title in heading-lg.", "Pick a smaller or larger heading style for some cards."],
    ["Split content inside a card with spacing or a separator.", "Put a card inside another card."],
  ],
  a11y: [
    "Make the title a real heading with as on Typography: h3 in most places. Pick the level that fits the page. The look stays heading-lg.",
    "A card with onTap becomes one button. Give it semanticLabel so screen readers say what it does, and put no other button or link inside it.",
    "With a stretched action, the whole card is clickable but only the one action takes keyboard focus. The focus ring is drawn around the card.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "variant", choices: ["primary", "secondary", "muted", "accent", "ghost"], fallback: "primary" },
    { prop: "onTap", choices: ["a function"], fallback: "–", note: "Makes the whole card one button." },
    { prop: "semanticLabel", choices: ["text"], fallback: "–", note: "The spoken name when onTap is set." },
    { prop: "className", choices: ["layout classes"], fallback: "–", note: "For layout only, like h-full. Never for colour, border, radius or shadow." },
    { prop: "children", choices: ["the parts of the card"], fallback: "–", note: "The body, and a picture above it if there is one." },
  ],
  propsNote: "The title, badge and action in the playground are not options of Card. They are parts you put inside it: see “How to put it together”.",
  compose: [
    "@acko/card ships only the shell, Card. The parts inside it are class names for now, from @acko/css: put them on plain elements, as the examples do.",
    "acko-card__body is the padded area: 16 padding, 12 between parts. Card has no padding of its own.",
    "acko-card__title goes on the title, written with Typography in heading-lg. A card title is always heading-lg.",
    "acko-card__action wraps the one action. Add acko-card__action--stretched to make the whole card clickable through it.",
    "A picture goes above the body, not inside it: a div with acko-card__media--bleed (edge to edge) or acko-card__media--inset (16 in from the edges), holding a div with acko-card__media-frame.",
    "Order inside the body: badge, title, text, then one action.",
    "The parent sets the card's width. In a grid, give Card “flex h-full flex-col”, the body “grow” and the action “mt-auto” so the actions line up.",
  ],
};
