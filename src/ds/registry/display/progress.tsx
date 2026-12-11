import { Progress } from "@acko/progress";
import type { ProgressColor, ProgressSize, ProgressVariant } from "@acko/progress";
import { Typography } from "@acko/typography";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";

const IMPORT = `import { Progress } from "@acko/progress";`;

export const progress: ComponentDoc = {
  slug: "progress",
  name: "Progress",
  tag: "Progress",
  pkg: "@acko/progress",
  category: "feedback",
  summary: "Shows how much of something is done, as a bar, a ring or a row of steps.",
  keywords: "progress bar loading upload percent percentage completion ring circle circular steps segmented meter status",
  preview: () => (
    <div className="w-220">
      <Progress value={60} label="Claim documents" showLabel helperText="3 of 5 uploaded" />
    </div>
  ),

  playground: {
    controls: [
      { kind: "choice", id: "variant", label: "Variant", options: ["bar", "circular", "segmented"], initial: "bar" },
      { kind: "choice", id: "value", label: "Value", options: ["0", "25", "60", "100"], initial: "60" },
      { kind: "choice", id: "color", label: "Colour", options: ["primary", "success", "error"], initial: "primary" },
      { kind: "choice", id: "size", label: "Size (circular only)", options: ["sm", "md", "lg"], initial: "md" },
      { kind: "text", id: "label", label: "Label", initial: "Claim documents" },
      { kind: "bool", id: "showLabel", label: "Show the percentage", initial: true },
    ],
    render: (v) => (
      <div className="flex w-320 max-w-full justify-center">
        <Progress
          variant={v.variant as ProgressVariant}
          value={Number(v.value)}
          color={v.color as ProgressColor}
          size={v.size as ProgressSize}
          label={String(v.label) || undefined}
          showLabel={v.showLabel === true}
        />
      </div>
    ),
    code: (v) =>
      `${IMPORT}\n\n` +
      jsx(
        "Progress",
        {
          variant: v.variant,
          value: `{${String(v.value)}}`,
          color: v.color,
          size: v.variant === "circular" ? v.size : undefined,
          label: v.label,
          showLabel: v.showLabel,
        },
        undefined,
        { variant: "bar", color: "primary", size: "md", showLabel: false },
      ),
  },

  examples: [
    {
      id: "bar",
      title: "Bar, with a label and a helper line",
      note: "The label says what is in progress. The helper line under the bar adds detail. Use the error colour when it has stopped.",
      fill: true,
      code: `<div className="flex flex-col gap-24">
  <Progress value={60} label="Claim documents" showLabel helperText="3 of 5 uploaded" />
  <Progress value={100} color="success" label="Identity check" showLabel helperText="All done" />
  <Progress value={35} color="error" label="Repair bill" showLabel helperText="Upload stopped. Check your connection and try again." />
</div>`,
      render: () => (
        <div className="flex flex-col gap-24">
          <Progress value={60} label="Claim documents" showLabel helperText="3 of 5 uploaded" />
          <Progress value={100} color="success" label="Identity check" showLabel helperText="All done" />
          <Progress value={35} color="error" label="Repair bill" showLabel helperText="Upload stopped. Check your connection and try again." />
        </div>
      ),
    },
    {
      id: "circular",
      title: "Circular",
      note: "Three sizes: 48, 64 and 96 wide. The label is not shown on a ring, but screen readers still read it. Children replace the percentage in the middle.",
      code: `<Progress variant="circular" size="sm" value={25} label="Profile complete" />
<Progress variant="circular" value={60} label="Profile complete" showLabel />
<Progress variant="circular" size="lg" value={80} label="Health score, 80 out of 100">
  <Typography as="span" textStyle="heading-md">80</Typography>
</Progress>`,
      render: () => (
        <>
          <Progress variant="circular" size="sm" value={25} label="Profile complete" />
          <Progress variant="circular" value={60} label="Profile complete" showLabel />
          <Progress variant="circular" size="lg" value={80} label="Health score, 80 out of 100">
            <Typography as="span" textStyle="heading-md">
              80
            </Typography>
          </Progress>
        </>
      ),
    },
    {
      id: "segmented",
      title: "Segmented, for steps",
      note: "One block per step. Set max to the number of steps and segments to the number of blocks.",
      fill: true,
      code: `<div className="flex flex-col gap-24">
  <Progress variant="segmented" value={2} max={4} label="Step 2 of 4: Add-ons" />
  <Progress variant="segmented" value={3} max={5} segments={5} color="success" label="3 of 5 family members added" />
</div>`,
      render: () => (
        <div className="flex flex-col gap-24">
          <Progress variant="segmented" value={2} max={4} label="Step 2 of 4: Add-ons" />
          <Progress variant="segmented" value={3} max={5} segments={5} color="success" label="3 of 5 family members added" />
        </div>
      ),
    },
    {
      id: "states",
      title: "Moving and paused",
      note: "animated adds a moving shine to a bar while work is going on. disabled greys the bar out and shows a dash in place of the percentage.",
      fill: true,
      code: `<div className="flex flex-col gap-24">
  <Progress value={45} label="Uploading your car photos" animated />
  <Progress value={45} label="Upload paused" disabled />
</div>`,
      render: () => (
        <div className="flex flex-col gap-24">
          <Progress value={45} label="Uploading your car photos" animated />
          <Progress value={45} label="Upload paused" disabled />
        </div>
      ),
    },
  ],

  when: [
    "Work whose progress you can measure: an upload, a claim moving through review.",
    "How far someone is through a flow with a known number of steps.",
    "How complete something is, like a profile or a set of documents.",
  ],
  notFor: [
    "Content that is loading, when you can't tell how long it will take: use a skeleton.",
    "A button that is busy: use the button's loading setting.",
    "Steps people need to read and follow: use steps.",
  ],
  choose: [
    "Bar is the default. It suits uploads and anything shown across a row.",
    "Circular suits a small space, or one number that should stand out.",
    "Segmented suits a small, fixed number of steps, where each block is one step.",
    "Use the success colour when it is complete, and the error colour when it has stopped.",
  ],
  pairs: [
    ["Give every progress a label that says what is in progress.", "Show a bare bar and leave people to guess."],
    ["Show a real value that moves as the work moves.", "Show a made-up value to make a wait feel shorter."],
    ["Use segmented for 3 to 6 steps.", "Split a bar into 12 tiny blocks."],
    ["Say why in the helper line when progress stops.", "Turn the bar red with no explanation."],
  ],
  a11y: [
    "Screen readers read it as a progress bar, with its value as a percentage.",
    "The label is its spoken name. An aria-label you pass is replaced by the label, so always set label, on rings too.",
    "The colour is extra. Say “done” or “stopped” in the label or the helper line as well.",
    "The moving shine keeps running when someone has asked their device for less motion, so turn animated off once the work stops.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "value", choices: ["a number"], fallback: "–", note: "Required. Kept between 0 and max." },
    { prop: "max", choices: ["a number"], fallback: "100", note: "The value that means complete." },
    { prop: "variant", choices: ["bar", "circular", "segmented"], fallback: "bar" },
    { prop: "size", choices: ["sm", "md", "lg"], fallback: "md", note: "Changes only the ring: 48, 64 or 96 wide. Bars and segments stay 8 high." },
    { prop: "color", choices: ["primary", "success", "error"], fallback: "primary" },
    { prop: "label", choices: ["text"], fallback: "–", note: "Shown above a bar or segments. Always the spoken name." },
    { prop: "showLabel", choices: ["true", "false"], fallback: "false", note: "Shows the percentage." },
    { prop: "helperText", choices: ["text"], fallback: "–", note: "A line under the bar. Bar only." },
    { prop: "segments", choices: ["a number"], fallback: "4", note: "How many blocks. Segmented only." },
    { prop: "animated", choices: ["true", "false"], fallback: "false", note: "A moving shine. Bar only." },
    { prop: "disabled", choices: ["true", "false"], fallback: "false", note: "Greyed out, with a dash for the value." },
    { prop: "children", choices: ["text or a component"], fallback: "–", note: "Shown in the middle of a ring, in place of the percentage." },
  ],
  compose: [
    "A bar or a segmented progress fills the width of its parent. A ring keeps its own size.",
    "Use label and helperText instead of placing your own text around the bar.",
    "For steps, set max to the number of steps and segments to the same number.",
    "Update value as the work moves. The component does not move on its own.",
  ],
};
