import { Surface } from "@acko/surface";
import { Typography } from "@acko/typography";
import type { TextStyle, TypographyAlign, TypographyColor } from "@acko/typography";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";

const IMPORT = `import { Typography } from "@acko/typography";`;
const SAMPLE = "Your car policy renews on 14 March 2027.";

export const typography: ComponentDoc = {
  slug: "typography",
  name: "Typography",
  tag: "Typography",
  pkg: "@acko/typography",
  category: "display",
  summary: "Every piece of text on a screen, in one of the set sizes and weights.",
  keywords: "text font type heading title body paragraph label caption helper size weight bold colour truncate copy words",
  preview: () => (
    <div className="flex w-220 flex-col gap-4">
      <Typography as="p" textStyle="heading-md">
        Your car is covered
      </Typography>
      <Typography textStyle="body-sm-regular" color="secondary">
        Accidents, theft, fire and floods.
      </Typography>
    </div>
  ),

  playground: {
    controls: [
      {
        kind: "choice",
        id: "textStyle",
        label: "Text style",
        options: ["heading-xl", "heading-md", "body-lg-regular", "body-md-regular", "body-md-semibold", "label-md-medium", "helper-sm-regular"],
        initial: "body-md-regular",
      },
      { kind: "choice", id: "color", label: "Colour", options: ["primary", "secondary", "brand", "success", "error"], initial: "primary" },
      { kind: "choice", id: "align", label: "Align", options: ["left", "center", "right"], initial: "left" },
      { kind: "text", id: "text", label: "Text", initial: SAMPLE },
      { kind: "bool", id: "truncate", label: "Cut off at one line", initial: false },
    ],
    render: (v) => (
      <div className="w-320 max-w-full">
        <Typography textStyle={v.textStyle as TextStyle} color={v.color as TypographyColor} align={v.align as TypographyAlign} truncate={v.truncate === true}>
          {String(v.text) || SAMPLE}
        </Typography>
      </div>
    ),
    code: (v) =>
      `${IMPORT}\n\n` +
      jsx("Typography", { textStyle: v.textStyle, color: v.color, align: v.align, truncate: v.truncate }, String(v.text) || SAMPLE, {
        color: "primary",
        align: "left",
        truncate: false,
      }),
  },

  examples: [
    {
      id: "families",
      title: "Four kinds of text",
      note: "Headings name things. Body is for reading. Labels are for short interface text. Helper is the small print.",
      code: `<div className="flex w-360 max-w-full flex-col gap-8">
  <Typography textStyle="heading-lg">Your car is covered</Typography>
  <Typography textStyle="body-md-regular">
    Your policy covers accidents, theft, fire and floods. It renews on 14 March 2027.
  </Typography>
  <Typography textStyle="label-md-medium">Policy number: DCAR00912345</Typography>
  <Typography textStyle="helper-sm-regular" color="secondary">
    You will find this number on your policy document.
  </Typography>
</div>`,
      render: () => (
        <div className="flex w-360 max-w-full flex-col gap-8">
          <Typography textStyle="heading-lg">Your car is covered</Typography>
          <Typography textStyle="body-md-regular">Your policy covers accidents, theft, fire and floods. It renews on 14 March 2027.</Typography>
          <Typography textStyle="label-md-medium">Policy number: DCAR00912345</Typography>
          <Typography textStyle="helper-sm-regular" color="secondary">
            You will find this number on your policy document.
          </Typography>
        </div>
      ),
    },
    {
      id: "weights",
      title: "The weight is part of the name",
      note: "There is no separate weight setting. Pick the style that ends in regular, medium or semibold.",
      code: `<div className="flex flex-col gap-8">
  <Typography textStyle="body-md-regular">Premium: ₹8,499 a year (regular)</Typography>
  <Typography textStyle="body-md-medium">Premium: ₹8,499 a year (medium)</Typography>
  <Typography textStyle="body-md-semibold">Premium: ₹8,499 a year (semibold)</Typography>
</div>`,
      render: () => (
        <div className="flex flex-col gap-8">
          <Typography textStyle="body-md-regular">Premium: ₹8,499 a year (regular)</Typography>
          <Typography textStyle="body-md-medium">Premium: ₹8,499 a year (medium)</Typography>
          <Typography textStyle="body-md-semibold">Premium: ₹8,499 a year (semibold)</Typography>
        </div>
      ),
    },
    {
      id: "colours",
      title: "Colours",
      note: "Colour comes from the color setting, never from a class. Use invert on a dark surface.",
      code: `<div className="flex flex-col gap-8">
  <Typography textStyle="body-md-regular">Primary, for the main text.</Typography>
  <Typography textStyle="body-md-regular" color="secondary">Secondary, for supporting text.</Typography>
  <Typography textStyle="body-md-regular" color="brand">Brand, for a short highlight.</Typography>
  <Typography textStyle="body-md-regular" color="success">Success: your claim is approved.</Typography>
  <Typography textStyle="body-md-regular" color="error">Error: enter a valid vehicle number.</Typography>
  <Surface variant="inverted" padding="sm" className="rounded-2xl">
    <Typography textStyle="body-md-regular" color="invert">Invert, for text on a dark surface.</Typography>
  </Surface>
</div>`,
      render: () => (
        <div className="flex flex-col gap-8">
          <Typography textStyle="body-md-regular">Primary, for the main text.</Typography>
          <Typography textStyle="body-md-regular" color="secondary">
            Secondary, for supporting text.
          </Typography>
          <Typography textStyle="body-md-regular" color="brand">
            Brand, for a short highlight.
          </Typography>
          <Typography textStyle="body-md-regular" color="success">
            Success: your claim is approved.
          </Typography>
          <Typography textStyle="body-md-regular" color="error">
            Error: enter a valid vehicle number.
          </Typography>
          <Surface variant="inverted" padding="sm" className="rounded-2xl">
            <Typography textStyle="body-md-regular" color="invert">
              Invert, for text on a dark surface.
            </Typography>
          </Surface>
        </div>
      ),
    },
    {
      id: "as-and-truncate",
      title: "Heading level, and cutting off long text",
      note: "as sets the heading level without changing the look: here an h4, because it sits under this example's own heading. truncate keeps text to one line and ends it with three dots.",
      code: `<div className="flex w-280 max-w-full flex-col gap-4">
  <Typography as="h4" textStyle="heading-md">Your vehicle</Typography>
  <Typography textStyle="body-md-regular" color="secondary" truncate>
    Maruti Suzuki Swift VXi 1.2 petrol, registered in Bengaluru in 2021
  </Typography>
</div>`,
      render: () => (
        <div className="flex w-280 max-w-full flex-col gap-4">
          <Typography as="h4" textStyle="heading-md">
            Your vehicle
          </Typography>
          <Typography textStyle="body-md-regular" color="secondary" truncate>
            Maruti Suzuki Swift VXi 1.2 petrol, registered in Bengaluru in 2021
          </Typography>
        </div>
      ),
    },
  ],

  when: [
    "Any text on a screen: headings, paragraphs, labels, small print.",
    "Text inside a card, a dialog, a table cell or a banner.",
    "A heading that needs one look but a different heading level, with as.",
  ],
  notFor: [
    "The label of a form field: use the field's own label setting, or Label.",
    "A status like “Active”: use a badge.",
    "The words on a button: use the button's own label, which styles itself.",
  ],
  choose: [
    "Heading styles for titles. Body for sentences people read. Label for short interface text. Helper for small print under something.",
    "Display styles are for the one big line at the top of a marketing page. Article styles are for long reading, like a blog post.",
    "The size is in the name, from xs to 2xl. body-md-regular is the everyday size on product screens.",
    "Use secondary colour for supporting text. Keep error and success for real problems and real good news.",
  ],
  pairs: [
    ["Pick a text style and let it set the size, weight and line height.", "Set a font size or weight yourself with a class or a style."],
    ["Space text with gap on the parent.", "Add a margin class to Typography. Its own stylesheet removes margins."],
    ["Set the level with as when a heading needs a different one: as=\"h2\".", "Pick a bigger text style just to get a higher heading level."],
    ["Write in sentence case: “Your car is covered”.", "Write In Title Case or ALL CAPITALS."],
  ],
  a11y: [
    "The text style picks the tag: display styles become h1, heading-xl and 2xl become h2, other headings h3, body and article become paragraphs, label and helper become spans.",
    "Keep one h1 per screen. Display styles are h1 by default, so set as when you use one for anything else.",
    "Don't skip heading levels. Set as to keep them in order, whatever the size.",
    "truncate hides the end of the text for everyone. Use it only when the full text is shown somewhere else.",
  ],

  importLine: IMPORT,
  props: [
    {
      prop: "textStyle",
      choices: ["display-md to 2xl", "heading-xs to 2xl", "body-sm, md, lg", "label-xs to 3xl", "helper-xs, sm", "article-md, lg"],
      fallback: "–",
      note: "Required. Body, label, helper and article names end in the weight: body-md-regular. See TEXT_STYLES for all 44.",
    },
    { prop: "children", choices: ["text"], fallback: "–", note: "The words to show." },
    { prop: "as", choices: ["any tag, like h2, p or span"], fallback: "set by the text style", note: "Changes the tag, not the look." },
    { prop: "color", choices: ["primary", "secondary", "invert", "brand", "error", "success", "static"], fallback: "primary", note: "static stays light in both themes." },
    { prop: "align", choices: ["left", "center", "right"], fallback: "left" },
    { prop: "truncate", choices: ["true", "false"], fallback: "false", note: "One line, ending in three dots." },
    { prop: "italic", choices: ["true", "false"], fallback: "false" },
    { prop: "underline", choices: ["true", "false"], fallback: "false" },
  ],
  compose: [
    "All text goes through Typography. Don't style a bare p, span or heading tag.",
    "There is no variant or weight setting. The weight is the last part of the style name.",
    "TEXT_STYLES, exported from the same package, lists every style name.",
    "Typography has no margin. Put text in a flex column and space it with gap.",
  ],
};
