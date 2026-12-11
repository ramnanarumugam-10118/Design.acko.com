import { Badge } from "@acko/badge";
import { Button } from "@acko/button";
import { Card } from "@acko/card";
import { Skeleton } from "@acko/skeleton";
import type { SkeletonAnimation, SkeletonVariant } from "@acko/skeleton";
import { Typography } from "@acko/typography";
import { CardAction, CardBody, CardTitle } from "../../../ui/basics";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";

const IMPORT = `import { Skeleton } from "@acko/skeleton";`;

/** The size each shape gets in the playground. Text takes the width of its parent. */
const SHAPE: Record<string, { width?: number; height?: number }> = {
  text: {},
  circular: { width: 48, height: 48 },
  rectangular: { width: 240, height: 120 },
  rounded: { width: 240, height: 120 },
};

export const skeleton: ComponentDoc = {
  slug: "skeleton",
  name: "Skeleton",
  tag: "Skeleton",
  pkg: "@acko/skeleton",
  category: "feedback",
  summary: "A grey placeholder in the shape of content that is still loading.",
  keywords: "loading placeholder shimmer wait pulse wave ghost content loader spinner fetch",
  // On a card, as it is used: the grey placeholder would not show against the grey thumbnail.
  preview: () => (
    <div className="w-220">
      <Card>
        <CardBody>
          <div className="flex w-full items-center gap-12">
            <Skeleton variant="circular" width={40} height={40} animation="none" />
            <div className="grow">
              <Skeleton lines={2} animation="none" />
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  ),

  playground: {
    controls: [
      { kind: "choice", id: "variant", label: "Variant", options: ["text", "circular", "rectangular", "rounded"], initial: "text" },
      { kind: "choice", id: "animation", label: "Animation", options: ["pulse", "wave", "none"], initial: "pulse" },
      { kind: "choice", id: "lines", label: "Lines (text only)", options: ["1", "2", "3", "4"], initial: "3" },
    ],
    render: (v) => {
      const shape = SHAPE[String(v.variant)] ?? {};
      const lines = v.variant === "text" && v.lines !== "1" ? Number(v.lines) : undefined;
      return (
        <div className="flex w-280 max-w-full justify-center">
          <Skeleton variant={v.variant as SkeletonVariant} animation={v.animation as SkeletonAnimation} width={shape.width} height={shape.height} lines={lines} />
        </div>
      );
    },
    code: (v) => {
      const shape = SHAPE[String(v.variant)] ?? {};
      return (
        `${IMPORT}\n\n` +
        jsx(
          "Skeleton",
          {
            variant: v.variant,
            width: shape.width ? `{${shape.width}}` : undefined,
            height: shape.height ? `{${shape.height}}` : undefined,
            lines: v.variant === "text" && v.lines !== "1" ? `{${String(v.lines)}}` : undefined,
            animation: v.animation,
          },
          undefined,
          { variant: "text", animation: "pulse" },
        )
      );
    },
  },

  examples: [
    {
      id: "shapes",
      title: "Four shapes",
      note: "text for lines of text, circular for avatars, rounded for cards and pictures, rectangular for anything with square corners. With lines, the last line is shorter.",
      code: `<Skeleton variant="circular" width={48} height={48} />
<Skeleton variant="rounded" width={160} height={96} />
<Skeleton variant="rectangular" width={160} height={96} />
<div className="w-200">
  <Skeleton lines={3} />
</div>`,
      render: () => (
        <>
          <Skeleton variant="circular" width={48} height={48} />
          <Skeleton variant="rounded" width={160} height={96} />
          <Skeleton variant="rectangular" width={160} height={96} />
          <div className="w-200">
            <Skeleton lines={3} />
          </div>
        </>
      ),
    },
    {
      id: "match",
      title: "Match the shape of what is loading",
      note: "The loading card has the same parts, in the same places, as the loaded card next to it. Nothing jumps when the content arrives.",
      fill: true,
      code: `<div className="@container w-full">
  <div className="grid gap-16 @xl:grid-cols-2">
    <Card>
      <div className="acko-card__body">
        <Skeleton variant="rounded" width={64} height={20} />
        <Skeleton width="60%" height={24} />
        <Skeleton lines={2} />
        <Skeleton variant="rounded" width={112} height={40} />
      </div>
    </Card>
    <Card>
      <div className="acko-card__body">
        <Badge color="green">Active</Badge>
        <Typography as="h3" textStyle="heading-lg" className="acko-card__title">Health insurance</Typography>
        <Typography textStyle="body-md-regular" color="secondary">
          Covers Priya, Arjun and 2 children. Renews on 2 January 2027.
        </Typography>
        <div className="acko-card__action">
          <Button variant="secondary" size="sm">View policy</Button>
        </div>
      </div>
    </Card>
  </div>
</div>`,
      render: () => (
        <div className="@container w-full">
          <div className="grid gap-16 @xl:grid-cols-2">
            <Card>
              <CardBody>
                <Skeleton variant="rounded" width={64} height={20} />
                <Skeleton width="60%" height={24} />
                <Skeleton lines={2} />
                <Skeleton variant="rounded" width={112} height={40} />
              </CardBody>
            </Card>
            <Card>
              <CardBody>
                <Badge color="green">Active</Badge>
                <CardTitle>Health insurance</CardTitle>
                <Typography textStyle="body-md-regular" color="secondary">
                  Covers Priya, Arjun and 2 children. Renews on 2 January 2027.
                </Typography>
                <CardAction>
                  <Button variant="secondary" size="sm">
                    View policy
                  </Button>
                </CardAction>
              </CardBody>
            </Card>
          </div>
        </div>
      ),
    },
    {
      id: "list",
      title: "A loading list, with a line for screen readers",
      note: "Skeletons are hidden from screen readers. The hidden line of text tells them what is loading.",
      code: `<div className="flex w-320 max-w-full flex-col gap-16" role="status">
  <Typography as="span" textStyle="label-sm-regular" className="sr-only">
    Loading your family members
  </Typography>
  <div className="flex items-center gap-12">
    <Skeleton variant="circular" />
    <div className="grow">
      <Skeleton lines={2} />
    </div>
  </div>
  <div className="flex items-center gap-12">
    <Skeleton variant="circular" />
    <div className="grow">
      <Skeleton lines={2} />
    </div>
  </div>
  <div className="flex items-center gap-12">
    <Skeleton variant="circular" />
    <div className="grow">
      <Skeleton lines={2} />
    </div>
  </div>
</div>`,
      render: () => (
        <div className="flex w-320 max-w-full flex-col gap-16" role="status">
          <Typography as="span" textStyle="label-sm-regular" className="sr-only">
            Loading your family members
          </Typography>
          <div className="flex items-center gap-12">
            <Skeleton variant="circular" />
            <div className="grow">
              <Skeleton lines={2} />
            </div>
          </div>
          <div className="flex items-center gap-12">
            <Skeleton variant="circular" />
            <div className="grow">
              <Skeleton lines={2} />
            </div>
          </div>
          <div className="flex items-center gap-12">
            <Skeleton variant="circular" />
            <div className="grow">
              <Skeleton lines={2} />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "animation",
      title: "Animation",
      note: "pulse fades in and out. wave sweeps a light band across. none stays still.",
      code: `<div className="flex w-280 max-w-full flex-col gap-16">
  <Skeleton animation="pulse" />
  <Skeleton animation="wave" />
  <Skeleton animation="none" />
</div>`,
      render: () => (
        <div className="flex w-280 max-w-full flex-col gap-16">
          <Skeleton animation="pulse" />
          <Skeleton animation="wave" />
          <Skeleton animation="none" />
        </div>
      ),
    },
  ],

  when: [
    "A page, card or list whose content is on its way, when you know its shape.",
    "The first load of a screen, in place of a blank page.",
    "A picture or an avatar that has not arrived yet.",
  ],
  notFor: [
    "Work you can measure, like an upload: use progress.",
    "A button that is busy after a press: use the button's loading setting.",
    "A list that turned out to be empty: show a message that says so, and what to do next.",
  ],
  choose: [
    "Match the shape to the content: text for lines, circular for avatars, rounded for cards and pictures.",
    "pulse is the default. wave is a stronger effect. Use none when the movement would distract.",
    "Use lines for a paragraph. The last line is shorter, so it reads like real text.",
  ],
  pairs: [
    ["Copy the layout of the real content, so nothing jumps when it loads.", "Show one big grey box for a whole page."],
    ["Show skeletons only for the parts that are loading.", "Hide text you already have behind a skeleton."],
    ["Swap the skeleton for the content as soon as it arrives.", "Keep a skeleton up after loading failed. Show an alert instead."],
    ["Tell screen readers what is loading, with a hidden line of text.", "Rely on the grey shapes alone."],
  ],
  a11y: [
    "A skeleton is always hidden from screen readers. Add your own “Loading…” text for them, as in the list example.",
    "The animation stops for people who have asked their device for less motion.",
    "A skeleton takes no keyboard focus and can't be pressed.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "variant", choices: ["text", "circular", "rectangular", "rounded"], fallback: "text" },
    { prop: "width", choices: ["a number, or a length like 60%"], fallback: "100% (40 for circular)", note: "The only way to set the width. A class won't do it." },
    { prop: "height", choices: ["a number, or a length"], fallback: "16 (40 for circular)", note: "With lines, the height of each line." },
    { prop: "lines", choices: ["a number"], fallback: "–", note: "Stacks that many lines, 8 apart. The last one is 75% wide." },
    { prop: "animation", choices: ["pulse", "wave", "none"], fallback: "pulse" },
  ],
  compose: [
    "Set the size with width and height. A plain number is in pixels.",
    "Build a loading layout from several skeletons inside the same card or row as the real content.",
    "For a paragraph, use one skeleton with lines, not one skeleton per line.",
  ],
};
