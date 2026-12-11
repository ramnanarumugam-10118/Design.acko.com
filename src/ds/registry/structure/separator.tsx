import { Card } from "@acko/card";
import { Separator } from "@acko/separator";
import type { SeparatorOrientation, SeparatorVariant } from "@acko/separator";
import { Typography } from "@acko/typography";
import { CardBody, CardTitle } from "../../../ui/basics";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";

const IMPORT = `import { Separator } from "@acko/separator";`;

export const separator: ComponentDoc = {
  slug: "separator",
  name: "Separator",
  tag: "Separator",
  pkg: "@acko/separator",
  category: "layout",
  summary: "A thin line that keeps two pieces of content apart.",
  keywords: "divider line rule hr horizontal vertical split border between sections hairline",
  preview: () => (
    <div className="flex w-220 flex-col gap-12">
      <div className="flex justify-between gap-16">
        <Typography textStyle="body-sm-regular" color="secondary">
          Premium
        </Typography>
        <Typography textStyle="body-sm-regular">₹7,202</Typography>
      </div>
      <Separator />
      <div className="flex justify-between gap-16">
        <Typography textStyle="body-sm-medium">Total</Typography>
        <Typography textStyle="body-sm-medium">₹8,499</Typography>
      </div>
    </div>
  ),

  playground: {
    controls: [
      { kind: "choice", id: "orientation", label: "Orientation", options: ["horizontal", "vertical"], initial: "horizontal" },
      { kind: "choice", id: "variant", label: "Variant", options: ["default", "strong"], initial: "default" },
      { kind: "bool", id: "decorative", label: "Decoration only (screen readers skip it)", initial: true },
    ],
    render: (v) => {
      const line = <Separator orientation={v.orientation as SeparatorOrientation} variant={v.variant as SeparatorVariant} decorative={v.decorative === true} />;
      return v.orientation === "vertical" ? (
        <div className="flex gap-16">
          <Typography textStyle="body-md-regular">Car</Typography>
          {line}
          <Typography textStyle="body-md-regular">Bike</Typography>
        </div>
      ) : (
        <div className="flex w-280 max-w-full flex-col gap-12">
          <Typography textStyle="body-md-regular">Third-party cover</Typography>
          {line}
          <Typography textStyle="body-md-regular">Own damage cover</Typography>
        </div>
      );
    },
    code: (v) =>
      `${IMPORT}\n\n` + jsx("Separator", { orientation: v.orientation, variant: v.variant, decorative: v.decorative }, undefined, { orientation: "horizontal", variant: "default", decorative: true }),
  },

  examples: [
    {
      id: "rows",
      title: "Between groups in a card",
      note: "Spacing does most of the work. The line marks the one real break: the total.",
      code: `<div className="w-360 max-w-full">
  <Card>
    <div className="acko-card__body">
      <Typography as="h3" textStyle="heading-lg" className="acko-card__title">Your premium</Typography>
      <div className="flex w-full flex-col gap-12">
        <div className="flex justify-between gap-16">
          <Typography textStyle="body-md-regular" color="secondary">Comprehensive cover</Typography>
          <Typography textStyle="body-md-regular">₹6,185</Typography>
        </div>
        <div className="flex justify-between gap-16">
          <Typography textStyle="body-md-regular" color="secondary">Zero depreciation</Typography>
          <Typography textStyle="body-md-regular">₹1,017</Typography>
        </div>
        <div className="flex justify-between gap-16">
          <Typography textStyle="body-md-regular" color="secondary">GST at 18%</Typography>
          <Typography textStyle="body-md-regular">₹1,297</Typography>
        </div>
        <Separator />
        <div className="flex justify-between gap-16">
          <Typography textStyle="body-md-semibold">Total</Typography>
          <Typography textStyle="body-md-semibold">₹8,499</Typography>
        </div>
      </div>
    </div>
  </Card>
</div>`,
      render: () => (
        <div className="w-360 max-w-full">
          <Card>
            <CardBody>
              <CardTitle>Your premium</CardTitle>
              <div className="flex w-full flex-col gap-12">
                <div className="flex justify-between gap-16">
                  <Typography textStyle="body-md-regular" color="secondary">
                    Comprehensive cover
                  </Typography>
                  <Typography textStyle="body-md-regular">₹6,185</Typography>
                </div>
                <div className="flex justify-between gap-16">
                  <Typography textStyle="body-md-regular" color="secondary">
                    Zero depreciation
                  </Typography>
                  <Typography textStyle="body-md-regular">₹1,017</Typography>
                </div>
                <div className="flex justify-between gap-16">
                  <Typography textStyle="body-md-regular" color="secondary">
                    GST at 18%
                  </Typography>
                  <Typography textStyle="body-md-regular">₹1,297</Typography>
                </div>
                <Separator />
                <div className="flex justify-between gap-16">
                  <Typography textStyle="body-md-semibold">Total</Typography>
                  <Typography textStyle="body-md-semibold">₹8,499</Typography>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      ),
    },
    {
      id: "vertical",
      title: "Vertical, between items in a row",
      note: "In a flex row, a vertical separator grows to the height of the row. Outside one, give it a height.",
      code: `<div className="flex gap-24">
  <div className="flex flex-col gap-2">
    <Typography textStyle="heading-md">3</Typography>
    <Typography textStyle="body-sm-regular" color="secondary">Active policies</Typography>
  </div>
  <Separator orientation="vertical" />
  <div className="flex flex-col gap-2">
    <Typography textStyle="heading-md">1</Typography>
    <Typography textStyle="body-sm-regular" color="secondary">Claim in review</Typography>
  </div>
  <Separator orientation="vertical" />
  <div className="flex flex-col gap-2">
    <Typography textStyle="heading-md">20%</Typography>
    <Typography textStyle="body-sm-regular" color="secondary">No-claim bonus</Typography>
  </div>
</div>`,
      render: () => (
        <div className="flex gap-24">
          <div className="flex flex-col gap-2">
            <Typography textStyle="heading-md">3</Typography>
            <Typography textStyle="body-sm-regular" color="secondary">
              Active policies
            </Typography>
          </div>
          <Separator orientation="vertical" />
          <div className="flex flex-col gap-2">
            <Typography textStyle="heading-md">1</Typography>
            <Typography textStyle="body-sm-regular" color="secondary">
              Claim in review
            </Typography>
          </div>
          <Separator orientation="vertical" />
          <div className="flex flex-col gap-2">
            <Typography textStyle="heading-md">20%</Typography>
            <Typography textStyle="body-sm-regular" color="secondary">
              No-claim bonus
            </Typography>
          </div>
        </div>
      ),
    },
    {
      id: "strong",
      title: "Default and strong",
      note: "The default line is soft. strong is darker, for a break that needs more weight.",
      code: `<div className="flex w-280 max-w-full flex-col gap-16">
  <Typography textStyle="body-md-regular">Default</Typography>
  <Separator />
  <Typography textStyle="body-md-regular">Strong</Typography>
  <Separator variant="strong" />
</div>`,
      render: () => (
        <div className="flex w-280 max-w-full flex-col gap-16">
          <Typography textStyle="body-md-regular">Default</Typography>
          <Separator />
          <Typography textStyle="body-md-regular">Strong</Typography>
          <Separator variant="strong" />
        </div>
      ),
    },
  ],

  when: [
    "A real break between two groups in a card, like the rows of a bill and its total.",
    "Between items in a row, like three numbers side by side.",
    "Between rows of a flat list.",
  ],
  notFor: [
    "Making space between things: use gap on the parent.",
    "Splitting a page into big sections: use spacing, a heading or a surface.",
    "Boxing something in: use a card.",
  ],
  choose: [
    "Try spacing first. Add a line only when spacing alone does not show the break.",
    "The default line suits most places. Use strong where the soft line gets lost, for example on a tinted background.",
  ],
  pairs: [
    ["Use a line for the one break that matters.", "Put a line between every row and every section."],
    ["Split a card into parts with a separator.", "Split a card by putting cards inside it."],
    ["Let the parent's gap set the space around the line.", "Add margins to the separator."],
    ["Use the Separator component for every line.", "Draw a line with a border class on a div."],
  ],
  a11y: [
    "By default the line is decoration, and screen readers skip it.",
    "Set decorative to false only when the line marks a real break between two groups. Screen readers then announce a separator and its direction.",
    "A separator takes no focus and can't be pressed.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "orientation", choices: ["horizontal", "vertical"], fallback: "horizontal" },
    { prop: "variant", choices: ["default", "strong"], fallback: "default", note: "strong is a darker line." },
    { prop: "decorative", choices: ["true", "false"], fallback: "true", note: "false tells screen readers it is a real separator." },
    { prop: "className", choices: ["layout classes"], fallback: "–", note: "For example a height on a vertical line outside a flex row." },
  ],
  compose: [
    "A horizontal line fills the width of its parent. A vertical line fills the height of a flex row.",
    "The line has no space around it. Set the space with gap on the parent.",
    "Inside a card body, wrap the rows and the line in a full-width column, so the line runs edge to edge of the content.",
  ],
};
