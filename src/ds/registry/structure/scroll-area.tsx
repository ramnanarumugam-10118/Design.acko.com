import { Button } from "@acko/button";
import { Card } from "@acko/card";
import { ScrollArea } from "@acko/scroll-area";
import type { ScrollAreaOrientation } from "@acko/scroll-area";
import { Surface } from "@acko/surface";
import { Typography } from "@acko/typography";
import { CardAction, CardBody, CardTitle } from "../../../ui/basics";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";

const IMPORT = `import { ScrollArea } from "@acko/scroll-area";`;

const GARAGES = [
  "Sri Sai Motors, Indiranagar",
  "Lakshmi Auto Works, Koramangala",
  "Greenline Garage, HSR Layout",
  "Metro Car Care, Whitefield",
  "Cauvery Motors, Jayanagar",
  "Nandi Auto Clinic, Marathahalli",
  "Star Car Service, JP Nagar",
  "Royal Wheels Garage, Yelahanka",
];

/** What sits inside the scroll area in the playground: tall, wide, or both. */
function content(orientation: string) {
  if (orientation === "horizontal") {
    return (
      <div className="flex w-max gap-24 p-16">
        {GARAGES.map((name) => (
          <Typography key={name} textStyle="body-md-regular">
            {name}
          </Typography>
        ))}
      </div>
    );
  }
  return (
    <div className={orientation === "both" ? "flex w-max flex-col gap-12 p-16" : "flex flex-col gap-12 p-16"}>
      {GARAGES.map((name) => (
        <Typography key={name} textStyle="body-md-regular">
          {orientation === "both" ? `${name}, Bengaluru. Cashless repairs. Open every day until 8 pm.` : name}
        </Typography>
      ))}
    </div>
  );
}

export const scrollArea: ComponentDoc = {
  slug: "scroll-area",
  name: "Scroll area",
  tag: "ScrollArea",
  pkg: "@acko/scroll-area",
  category: "layout",
  summary: "A box of a set size whose content scrolls inside it, with a thin scrollbar.",
  keywords: "scroll scrolling overflow scrollbar long list carousel sideways horizontal vertical box container scrollarea",
  preview: () => (
    <div className="w-220">
      <Card>
        <ScrollArea maxHeight={112} className="rounded-5xl">
          <div className="flex flex-col gap-8 p-16">
            {GARAGES.slice(0, 5).map((name) => (
              <Typography key={name} textStyle="body-sm-regular" truncate>
                {name}
              </Typography>
            ))}
          </div>
        </ScrollArea>
      </Card>
    </div>
  ),

  playground: {
    controls: [
      { kind: "choice", id: "orientation", label: "Scrolls", options: ["vertical", "horizontal", "both"], initial: "vertical" },
      { kind: "choice", id: "maxHeight", label: "Most height", options: ["120", "160", "240"], initial: "160" },
      { kind: "bool", id: "focusable", label: "Can be reached with the keyboard", initial: true },
    ],
    render: (v) => {
      const focus = v.focusable === true ? { tabIndex: 0, role: "region", "aria-label": "Garages near you" } : {};
      return (
        <div className="w-320 max-w-full">
          <Card>
            <ScrollArea key={String(v.orientation)} orientation={v.orientation as ScrollAreaOrientation} maxHeight={Number(v.maxHeight)} className="rounded-5xl" {...focus}>
              {content(String(v.orientation))}
            </ScrollArea>
          </Card>
        </div>
      );
    },
    code: (v) =>
      `${IMPORT}\n\n` +
      jsx(
        "ScrollArea",
        {
          orientation: v.orientation,
          maxHeight: `{${String(v.maxHeight)}}`,
          tabIndex: v.focusable === true ? "{0}" : undefined,
          role: v.focusable === true ? "region" : undefined,
          "aria-label": v.focusable === true ? "Garages near you" : undefined,
        },
        v.focusable === true ? "{/* Your long content goes here */}" : "\n  {/* Your long content goes here */}\n",
        { orientation: "vertical" },
      ),
  },

  examples: [
    {
      id: "list",
      title: "A long list in a small card",
      note: "maxHeight sets how tall the box can get. Past that, the content scrolls. tabIndex, role and aria-label let keyboard and screen reader users reach it.",
      code: `<div className="w-320 max-w-full">
  <Card>
    <ScrollArea maxHeight={200} tabIndex={0} role="region" aria-label="Garages near you" className="rounded-5xl">
      <div className="acko-card__body">
        <Typography textStyle="body-md-regular">Sri Sai Motors, Indiranagar</Typography>
        <Typography textStyle="body-md-regular">Lakshmi Auto Works, Koramangala</Typography>
        <Typography textStyle="body-md-regular">Greenline Garage, HSR Layout</Typography>
        <Typography textStyle="body-md-regular">Metro Car Care, Whitefield</Typography>
        <Typography textStyle="body-md-regular">Cauvery Motors, Jayanagar</Typography>
        <Typography textStyle="body-md-regular">Nandi Auto Clinic, Marathahalli</Typography>
        <Typography textStyle="body-md-regular">Star Car Service, JP Nagar</Typography>
        <Typography textStyle="body-md-regular">Royal Wheels Garage, Yelahanka</Typography>
      </div>
    </ScrollArea>
  </Card>
</div>`,
      render: () => (
        <div className="w-320 max-w-full">
          <Card>
            <ScrollArea maxHeight={200} tabIndex={0} role="region" aria-label="Garages near you" className="rounded-5xl">
              <CardBody>
                <Typography textStyle="body-md-regular">Sri Sai Motors, Indiranagar</Typography>
                <Typography textStyle="body-md-regular">Lakshmi Auto Works, Koramangala</Typography>
                <Typography textStyle="body-md-regular">Greenline Garage, HSR Layout</Typography>
                <Typography textStyle="body-md-regular">Metro Car Care, Whitefield</Typography>
                <Typography textStyle="body-md-regular">Cauvery Motors, Jayanagar</Typography>
                <Typography textStyle="body-md-regular">Nandi Auto Clinic, Marathahalli</Typography>
                <Typography textStyle="body-md-regular">Star Car Service, JP Nagar</Typography>
                <Typography textStyle="body-md-regular">Royal Wheels Garage, Yelahanka</Typography>
              </CardBody>
            </ScrollArea>
          </Card>
        </div>
      ),
    },
    {
      id: "sideways",
      title: "Sideways, for a row of cards",
      note: "With orientation horizontal, a row that is wider than the space scrolls sideways. The cards are the same height and each action sits at the bottom.",
      fill: true,
      code: `<ScrollArea orientation="horizontal" tabIndex={0} role="region" aria-label="Add-ons for your car">
  <div className="flex w-max gap-16 p-4">
    <div className="w-240">
      <Card className="flex h-full flex-col">
        <div className="acko-card__body grow">
          <Typography as="h3" textStyle="heading-lg" className="acko-card__title">Zero depreciation</Typography>
          <Typography textStyle="body-md-regular" color="secondary">The full cost of new parts in a claim.</Typography>
          <div className="acko-card__action mt-auto">
            <Button variant="secondary" size="sm">Add for ₹1,200</Button>
          </div>
        </div>
      </Card>
    </div>
    <div className="w-240">
      <Card className="flex h-full flex-col">
        <div className="acko-card__body grow">
          <Typography as="h3" textStyle="heading-lg" className="acko-card__title">Engine protection</Typography>
          <Typography textStyle="body-md-regular" color="secondary">Repairs to the engine after water gets in or oil leaks out.</Typography>
          <div className="acko-card__action mt-auto">
            <Button variant="secondary" size="sm">Add for ₹850</Button>
          </div>
        </div>
      </Card>
    </div>
    <div className="w-240">
      <Card className="flex h-full flex-col">
        <div className="acko-card__body grow">
          <Typography as="h3" textStyle="heading-lg" className="acko-card__title">Roadside help</Typography>
          <Typography textStyle="body-md-regular" color="secondary">Towing, a flat tyre or a dead battery, any time of day.</Typography>
          <div className="acko-card__action mt-auto">
            <Button variant="secondary" size="sm">Add for ₹300</Button>
          </div>
        </div>
      </Card>
    </div>
    <div className="w-240">
      <Card className="flex h-full flex-col">
        <div className="acko-card__body grow">
          <Typography as="h3" textStyle="heading-lg" className="acko-card__title">Key replacement</Typography>
          <Typography textStyle="body-md-regular" color="secondary">A new key and lock if yours is lost or stolen.</Typography>
          <div className="acko-card__action mt-auto">
            <Button variant="secondary" size="sm">Add for ₹450</Button>
          </div>
        </div>
      </Card>
    </div>
  </div>
</ScrollArea>`,
      render: () => (
        <ScrollArea orientation="horizontal" tabIndex={0} role="region" aria-label="Add-ons for your car">
          <div className="flex w-max gap-16 p-4">
            <div className="w-240">
              <Card className="flex h-full flex-col">
                <CardBody className="grow">
                  <CardTitle>Zero depreciation</CardTitle>
                  <Typography textStyle="body-md-regular" color="secondary">
                    The full cost of new parts in a claim.
                  </Typography>
                  <CardAction className="mt-auto">
                    <Button variant="secondary" size="sm">
                      Add for ₹1,200
                    </Button>
                  </CardAction>
                </CardBody>
              </Card>
            </div>
            <div className="w-240">
              <Card className="flex h-full flex-col">
                <CardBody className="grow">
                  <CardTitle>Engine protection</CardTitle>
                  <Typography textStyle="body-md-regular" color="secondary">
                    Repairs to the engine after water gets in or oil leaks out.
                  </Typography>
                  <CardAction className="mt-auto">
                    <Button variant="secondary" size="sm">
                      Add for ₹850
                    </Button>
                  </CardAction>
                </CardBody>
              </Card>
            </div>
            <div className="w-240">
              <Card className="flex h-full flex-col">
                <CardBody className="grow">
                  <CardTitle>Roadside help</CardTitle>
                  <Typography textStyle="body-md-regular" color="secondary">
                    Towing, a flat tyre or a dead battery, any time of day.
                  </Typography>
                  <CardAction className="mt-auto">
                    <Button variant="secondary" size="sm">
                      Add for ₹300
                    </Button>
                  </CardAction>
                </CardBody>
              </Card>
            </div>
            <div className="w-240">
              <Card className="flex h-full flex-col">
                <CardBody className="grow">
                  <CardTitle>Key replacement</CardTitle>
                  <Typography textStyle="body-md-regular" color="secondary">
                    A new key and lock if yours is lost or stolen.
                  </Typography>
                  <CardAction className="mt-auto">
                    <Button variant="secondary" size="sm">
                      Add for ₹450
                    </Button>
                  </CardAction>
                </CardBody>
              </Card>
            </div>
          </div>
        </ScrollArea>
      ),
    },
    {
      id: "text",
      title: "Long text in a small box",
      note: "A rounded surface gives the box its edge. Cut the last visible line off part way, so people can see there is more.",
      code: `<div className="w-360 max-w-full">
  <Surface variant="secondary" className="rounded-3xl">
    <ScrollArea maxHeight={160} tabIndex={0} role="region" aria-label="What is not covered">
      <div className="flex flex-col gap-12 p-16">
        <Typography textStyle="body-md-semibold">What is not covered</Typography>
        <Typography textStyle="body-md-regular">Normal wear and tear, like worn tyres and brake pads.</Typography>
        <Typography textStyle="body-md-regular">Damage while driving without a valid licence.</Typography>
        <Typography textStyle="body-md-regular">Damage while driving after drinking alcohol.</Typography>
        <Typography textStyle="body-md-regular">A breakdown that was not caused by an accident.</Typography>
        <Typography textStyle="body-md-regular">Damage that happens outside India.</Typography>
        <Typography textStyle="body-md-regular">Any loss after the policy has expired.</Typography>
      </div>
    </ScrollArea>
  </Surface>
</div>`,
      render: () => (
        <div className="w-360 max-w-full">
          <Surface variant="secondary" className="rounded-3xl">
            <ScrollArea maxHeight={160} tabIndex={0} role="region" aria-label="What is not covered">
              <div className="flex flex-col gap-12 p-16">
                <Typography textStyle="body-md-semibold">What is not covered</Typography>
                <Typography textStyle="body-md-regular">Normal wear and tear, like worn tyres and brake pads.</Typography>
                <Typography textStyle="body-md-regular">Damage while driving without a valid licence.</Typography>
                <Typography textStyle="body-md-regular">Damage while driving after drinking alcohol.</Typography>
                <Typography textStyle="body-md-regular">A breakdown that was not caused by an accident.</Typography>
                <Typography textStyle="body-md-regular">Damage that happens outside India.</Typography>
                <Typography textStyle="body-md-regular">Any loss after the policy has expired.</Typography>
              </div>
            </ScrollArea>
          </Surface>
        </div>
      ),
    },
  ],

  when: [
    "A long list that should not push the rest of the page down, like garages near you.",
    "A row of cards that is wider than the screen, mostly on phones.",
    "Long text in a small box, like the fine print of a plan.",
  ],
  notFor: [
    "The page itself: let the page scroll on its own.",
    "Scrolling inside a dialog or a drawer: use their own body, which already scrolls.",
    "Hiding content people must read: show it in full, or use an accordion.",
  ],
  choose: [
    "vertical is the default. Use horizontal for one row of cards or chips. Use both only for something large in both directions.",
    "Set maxHeight for a vertical area. A horizontal area takes the width its parent gives it, or set maxWidth.",
  ],
  pairs: [
    ["Let the last visible item be cut off part way, so people see there is more.", "Fit the items exactly, so the box looks complete."],
    ["Add tabIndex, role and aria-label so everyone can reach it and scroll it.", "Leave a scroll area that only a mouse or a finger can scroll."],
    ["Keep one scroll area inside the page.", "Put a scroll area inside another one that scrolls the same way."],
    ["Use it for extra content people may want.", "Hide the main action at the bottom of a scroll area."],
  ],
  a11y: [
    "A scroll area is a plain box with no keyboard focus of its own. Add tabIndex={0} so keyboard users can focus it and scroll with the arrow keys.",
    "When you make it focusable, also give it role=\"region\" and an aria-label that says what is inside.",
    "Buttons and links inside it stay in the normal Tab order.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "orientation", choices: ["vertical", "horizontal", "both"], fallback: "vertical", note: "The direction it scrolls. The other direction is cut off." },
    { prop: "maxHeight", choices: ["a number, or a length like 50vh"], fallback: "–", note: "The most height before it scrolls. A plain number is in pixels." },
    { prop: "maxWidth", choices: ["a number, or a length"], fallback: "–", note: "The most width before it scrolls sideways." },
    { prop: "className", choices: ["layout classes"], fallback: "–", note: "For example rounded corners that match the card it sits in." },
    { prop: "tabIndex, role, aria-label", choices: ["any attribute of a div"], fallback: "–", note: "Passed straight through. Use them to make the area reachable by keyboard." },
  ],
  compose: [
    "It scrolls only when its content is bigger than the space it has. Set maxHeight or maxWidth, or let the parent set the size.",
    "For sideways scrolling, put the content in a row that does not wrap: flex with w-max.",
    "It has no padding and no edge of its own. Put it in a card or on a surface, and pad the content inside.",
    "Inside a card, give it the card's rounded corners, so its content does not poke out.",
  ],
};
