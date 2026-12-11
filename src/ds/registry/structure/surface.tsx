import { Badge } from "@acko/badge";
import { Button } from "@acko/button";
import type { ButtonVariant } from "@acko/button";
import { Card } from "@acko/card";
import { Surface } from "@acko/surface";
import type { SurfacePadding, SurfaceVariant } from "@acko/surface";
import { Typography } from "@acko/typography";
import type { TypographyColor } from "@acko/typography";
import { CardBody, CardTitle } from "../../../ui/basics";
import type { ComponentDoc } from "../../types";
import { imports, nest } from "../display/snippet";

const IMPORT = `import { Surface } from "@acko/surface";`;

/** The text colour that reads well on each dark variant. The light ones use the default. */
const ON_DARK: Record<string, TypographyColor | undefined> = { brand: "static", staticBlack: "static", inverted: "invert" };

/** The footer button for each variant in the playground. */
const FOOTER_BUTTON: Record<string, ButtonVariant | undefined> = { brand: "primary-on-dark", staticBlack: "primary-on-dark" };

export const surface: ComponentDoc = {
  slug: "surface",
  name: "Surface",
  tag: "Surface",
  pkg: "@acko/surface",
  category: "layout",
  summary: "The flat background layer of a page or a section, which cards and content sit on.",
  keywords: "background layer section band panel page container fill tint brand inverted backdrop canvas",
  preview: () => (
    <Surface variant="brandLight" padding="md" className="w-220 rounded-3xl">
      <div className="flex flex-col gap-4">
        <Typography as="p" textStyle="heading-xs">
          Your car is covered
        </Typography>
        <Typography textStyle="body-sm-regular" color="secondary">
          Renews on 14 March 2027
        </Typography>
      </div>
    </Surface>
  ),

  playground: {
    controls: [
      { kind: "choice", id: "variant", label: "Variant", options: ["primary", "secondary", "brandLight", "brand", "inverted", "staticBlack"], initial: "brandLight" },
      { kind: "choice", id: "padding", label: "Padding", options: ["none", "sm", "md", "lg"], initial: "md" },
      { kind: "bool", id: "footer", label: "Footer with a button", initial: false },
    ],
    render: (v) => {
      const onDark = ON_DARK[String(v.variant)];
      return (
        <div className="w-320 max-w-full">
          <Surface
            variant={v.variant as SurfaceVariant}
            padding={v.padding as SurfacePadding}
            footer={v.footer === true ? <Button variant={FOOTER_BUTTON[String(v.variant)]}>Renew now</Button> : undefined}
          >
            <Typography textStyle="heading-sm" color={onDark}>
              Your car is covered
            </Typography>
            <Typography textStyle="body-md-regular" color={onDark ?? "secondary"}>
              Renews on 14 March 2027.
            </Typography>
          </Surface>
        </div>
      );
    },
    code: (v) => {
      const onDark = ON_DARK[String(v.variant)];
      const button = FOOTER_BUTTON[String(v.variant)];
      return (
        imports(v.footer === true && `import { Button } from "@acko/button";`, IMPORT, `import { Typography } from "@acko/typography";`) +
        "\n\n" +
        nest(
          "Surface",
          {
            variant: v.variant,
            padding: v.padding,
            footer: v.footer === true ? `{<Button${button ? ` variant="${button}"` : ""}>Renew now</Button>}` : undefined,
          },
          [
            `<Typography textStyle="heading-sm"${onDark ? ` color="${onDark}"` : ""}>Your car is covered</Typography>`,
            `<Typography textStyle="body-md-regular" color="${onDark ?? "secondary"}">Renews on 14 March 2027.</Typography>`,
          ],
          { variant: "primary", padding: "none" },
        )
      );
    },
  },

  examples: [
    {
      id: "band",
      title: "A band behind a section",
      note: "The surface is the layer. The cards sit on it. On a secondary surface, use secondary cards.",
      fill: true,
      code: `<Surface variant="secondary" padding="lg">
  <div className="flex flex-col gap-16">
    <Typography textStyle="heading-md">Your policies</Typography>
    <div className="@container">
      <div className="grid gap-16 @md:grid-cols-2">
        <Card variant="secondary">
          <div className="acko-card__body">
            <Badge color="green">Active</Badge>
            <Typography as="h4" textStyle="heading-lg" className="acko-card__title">Car insurance</Typography>
            <Typography textStyle="body-md-regular" color="secondary">Renews on 14 March 2027.</Typography>
          </div>
        </Card>
        <Card variant="secondary">
          <div className="acko-card__body">
            <Badge color="orange">Due soon</Badge>
            <Typography as="h4" textStyle="heading-lg" className="acko-card__title">Health insurance</Typography>
            <Typography textStyle="body-md-regular" color="secondary">Renews on 2 January 2027.</Typography>
          </div>
        </Card>
      </div>
    </div>
  </div>
</Surface>`,
      render: () => (
        <Surface variant="secondary" padding="lg">
          <div className="flex flex-col gap-16">
            <Typography textStyle="heading-md">Your policies</Typography>
            <div className="@container">
              <div className="grid gap-16 @md:grid-cols-2">
                <Card variant="secondary">
                  <CardBody>
                    <Badge color="green">Active</Badge>
                    <CardTitle as="h4">Car insurance</CardTitle>
                    <Typography textStyle="body-md-regular" color="secondary">
                      Renews on 14 March 2027.
                    </Typography>
                  </CardBody>
                </Card>
                <Card variant="secondary">
                  <CardBody>
                    <Badge color="orange">Due soon</Badge>
                    <CardTitle as="h4">Health insurance</CardTitle>
                    <Typography textStyle="body-md-regular" color="secondary">
                      Renews on 2 January 2027.
                    </Typography>
                  </CardBody>
                </Card>
              </div>
            </div>
          </div>
        </Surface>
      ),
    },
    {
      id: "variants",
      title: "Variants",
      note: "Pick the text colour to suit the surface: static on brand and static black, invert on inverted. Flip the theme to see which ones change.",
      fill: true,
      code: `<div className="@container w-full">
  <div className="grid gap-16 @xl:grid-cols-3">
    <Surface variant="primary" padding="md">
      <Typography textStyle="label-md-semibold">Primary</Typography>
      <Typography textStyle="body-sm-regular" color="secondary">The page itself.</Typography>
    </Surface>
    <Surface variant="secondary" padding="md">
      <Typography textStyle="label-md-semibold">Secondary</Typography>
      <Typography textStyle="body-sm-regular" color="secondary">A quieter band, set back from the page.</Typography>
    </Surface>
    <Surface variant="brandLight" padding="md">
      <Typography textStyle="label-md-semibold">Brand light</Typography>
      <Typography textStyle="body-sm-regular" color="secondary">A soft brand tint.</Typography>
    </Surface>
    <Surface variant="brand" padding="md">
      <Typography textStyle="label-md-semibold" color="static">Brand</Typography>
      <Typography textStyle="body-sm-regular" color="static">A strong brand band.</Typography>
    </Surface>
    <Surface variant="inverted" padding="md">
      <Typography textStyle="label-md-semibold" color="invert">Inverted</Typography>
      <Typography textStyle="body-sm-regular" color="invert">The opposite of the page: dark in light theme.</Typography>
    </Surface>
    <Surface variant="staticBlack" padding="md">
      <Typography textStyle="label-md-semibold" color="static">Static black</Typography>
      <Typography textStyle="body-sm-regular" color="static">Stays dark in both themes.</Typography>
    </Surface>
  </div>
</div>`,
      render: () => (
        <div className="@container w-full">
          <div className="grid gap-16 @xl:grid-cols-3">
            <Surface variant="primary" padding="md">
              <Typography textStyle="label-md-semibold">Primary</Typography>
              <Typography textStyle="body-sm-regular" color="secondary">
                The page itself.
              </Typography>
            </Surface>
            <Surface variant="secondary" padding="md">
              <Typography textStyle="label-md-semibold">Secondary</Typography>
              <Typography textStyle="body-sm-regular" color="secondary">
                A quieter band, set back from the page.
              </Typography>
            </Surface>
            <Surface variant="brandLight" padding="md">
              <Typography textStyle="label-md-semibold">Brand light</Typography>
              <Typography textStyle="body-sm-regular" color="secondary">
                A soft brand tint.
              </Typography>
            </Surface>
            <Surface variant="brand" padding="md">
              <Typography textStyle="label-md-semibold" color="static">
                Brand
              </Typography>
              <Typography textStyle="body-sm-regular" color="static">
                A strong brand band.
              </Typography>
            </Surface>
            <Surface variant="inverted" padding="md">
              <Typography textStyle="label-md-semibold" color="invert">
                Inverted
              </Typography>
              <Typography textStyle="body-sm-regular" color="invert">
                The opposite of the page: dark in light theme.
              </Typography>
            </Surface>
            <Surface variant="staticBlack" padding="md">
              <Typography textStyle="label-md-semibold" color="static">
                Static black
              </Typography>
              <Typography textStyle="body-sm-regular" color="static">
                Stays dark in both themes.
              </Typography>
            </Surface>
          </div>
        </div>
      ),
    },
    {
      id: "footer",
      title: "A small panel with a footer",
      note: "A surface has square corners. For a small panel, round them with a class. The footer stretches its button to the full width.",
      code: `<div className="w-320 max-w-full">
  <Surface variant="brandLight" padding="md" footer={<Button>Renew now</Button>} className="rounded-3xl">
    <div className="flex flex-col gap-4">
      <Typography textStyle="heading-sm">Your bike policy ends in 3 days</Typography>
      <Typography textStyle="body-md-regular" color="secondary">Renew today to keep your 20% no-claim bonus.</Typography>
    </div>
  </Surface>
</div>`,
      render: () => (
        <div className="w-320 max-w-full">
          <Surface variant="brandLight" padding="md" footer={<Button>Renew now</Button>} className="rounded-3xl">
            <div className="flex flex-col gap-4">
              <Typography textStyle="heading-sm">Your bike policy ends in 3 days</Typography>
              <Typography textStyle="body-md-regular" color="secondary">
                Renew today to keep your 20% no-claim bonus.
              </Typography>
            </div>
          </Surface>
        </div>
      ),
    },
  ],

  when: [
    "The background of a page, or of a full-width section of one.",
    "A tinted band that sets one section apart from the rest.",
    "A small flat panel with rounded corners, like a tip or a reminder.",
  ],
  notFor: [
    "One thing people scan, like a policy or a plan: use a card.",
    "A message that needs attention: use an alert.",
    "Something that opens over the page: use a dialog or a drawer.",
  ],
  choose: [
    "primary is the page. secondary is a quieter band. brandLight is a soft brand tint. brand and staticBlack are strong and dark. inverted is the opposite of the page.",
    "Match the card to the surface: primary cards on a primary surface, secondary cards on a secondary or brand light surface.",
    "Padding is none by default. sm is 12, md is 20 and lg is 24.",
  ],
  pairs: [
    ["Use a surface as the layer behind cards.", "Use a surface in place of a card. It has no shadow and none of the card parts."],
    ["Use flat secondary cards on a tinted surface.", "Put raised primary cards on a tinted surface."],
    ["Set the text colour to suit a dark surface: static or invert.", "Leave the default dark text on a dark surface."],
    ["Put form fields in a card, and the card on the surface.", "Place form fields straight on a surface."],
  ],
  a11y: [
    "A surface is a plain box. Screen readers don't announce it.",
    "With onTap, the whole surface becomes one button. Give it semanticLabel, and keep other buttons and links out of it.",
    "Check the text on every variant in both light and dark theme. brand, staticBlack and staticWhite keep their colour when the theme changes, but default text does not.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "variant", choices: ["primary", "secondary", "brandLight", "brand", "inverted", "staticBlack", "staticWhite"], fallback: "primary" },
    { prop: "padding", choices: ["none", "sm", "md", "lg"], fallback: "none", note: "0, 12, 20 or 24 around the content." },
    { prop: "footer", choices: ["a button or other content"], fallback: "–", note: "Sits at the bottom. What you put in it is stretched to the full width." },
    { prop: "onTap", choices: ["a function"], fallback: "–", note: "Makes the whole surface one button." },
    { prop: "semanticLabel", choices: ["text"], fallback: "–", note: "The spoken name when onTap is set." },
    { prop: "className", choices: ["layout classes"], fallback: "–", note: "Size and rounded corners. Never colour." },
  ],
  compose: [
    "A surface is flat: square corners, no shadow. Anything that pokes past its edge is cut off.",
    "Its content stacks in a column and stretches to the full width. For a gap or a row, wrap the content in your own div.",
    "Cards sit on a surface. Pick the card variant that matches it.",
    "staticWhite stays light in dark theme, and Typography has no colour that stays dark. Keep text off it, or check it in dark theme.",
  ],
};
