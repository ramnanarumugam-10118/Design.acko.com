import type { ReactNode } from "react";
import { Badge } from "@acko/badge";
import { Button } from "@acko/button";
import { Airplane, ArrowRight, Bike, Car, Claim, Coverage, Download, Garage, Hospital, Policy, Tick, Towing, TriangleWarning, Wallet } from "@acko/icons";
import { Typography } from "@acko/typography";
import { Ic } from "../../../ui/basics";
import type { ComponentDoc } from "../../types";

const IMPORT = `import { ArrowRight } from "@acko/icons";`;

/** The wrapper the shown code uses: a plain span that gives the icon its size. The live examples use this site's Ic, which prints the same span. */
function wrapper(size: string, colour?: string): string {
  return `<span className="inline-flex size-${size} shrink-0 ${colour ? `${colour} ` : ""}[&_svg]:size-full" aria-hidden="true">`;
}

const ICONS: Record<string, ReactNode> = {
  ArrowRight: <ArrowRight />,
  Car: <Car />,
  Bike: <Bike />,
  Hospital: <Hospital />,
  Airplane: <Airplane />,
  Policy: <Policy />,
  Claim: <Claim />,
  Wallet: <Wallet />,
};

/** Colour choice in the playground → the class that sets it. "text" takes the colour of the text around it. */
const COLOURS: Record<string, string | undefined> = {
  text: undefined,
  primary: "text-(--iconPrimary)",
  secondary: "text-(--iconSecondary)",
  brand: "text-(--iconBrand)",
  error: "text-(--iconError)",
};

export const icon: ComponentDoc = {
  slug: "icon",
  name: "Icon",
  tag: "ArrowRight",
  pkg: "@acko/icons",
  category: "display",
  summary: "A small picture that helps people spot a thing or an action faster than words alone.",
  keywords: "icons symbol glyph pictogram svg arrow car bike hospital airplane tick close plus download image picture",
  preview: () => (
    <>
      <Ic size={32}>
        <Car />
      </Ic>
      <Ic size={32}>
        <Bike />
      </Ic>
      <Ic size={32}>
        <Hospital />
      </Ic>
      <Ic size={32}>
        <Airplane />
      </Ic>
    </>
  ),

  playground: {
    controls: [
      { kind: "choice", id: "icon", label: "Icon", options: Object.keys(ICONS), initial: "Car" },
      { kind: "choice", id: "size", label: "Size", options: ["16", "24", "32"], initial: "24" },
      { kind: "choice", id: "colour", label: "Colour", options: Object.keys(COLOURS), initial: "text" },
    ],
    render: (v) => (
      <Ic size={Number(v.size) as 16 | 24 | 32} className={COLOURS[String(v.colour)]}>
        {ICONS[String(v.icon)] ?? <Car />}
      </Ic>
    ),
    code: (v) =>
      `import { ${String(v.icon)} } from "@acko/icons";\n\n${wrapper(String(v.size), COLOURS[String(v.colour)])}\n  <${String(v.icon)} />\n</span>`,
  },

  examples: [
    {
      id: "sizes",
      title: "Three sizes",
      note: "An icon takes its size from a span around it: size-16, size-24 or size-32. The rest of the span's classes stay the same every time.",
      code: `<span className="inline-flex size-16 shrink-0 [&_svg]:size-full" aria-hidden="true"><Car /></span>
<span className="inline-flex size-24 shrink-0 [&_svg]:size-full" aria-hidden="true"><Car /></span>
<span className="inline-flex size-32 shrink-0 [&_svg]:size-full" aria-hidden="true"><Car /></span>`,
      render: () => (
        <>
          <Ic>
            <Car />
          </Ic>
          <Ic size={24}>
            <Car />
          </Ic>
          <Ic size={32}>
            <Car />
          </Ic>
        </>
      ),
    },
    {
      id: "with-text",
      title: "Next to text",
      note: "The words carry the meaning. The icon helps people find the line.",
      code: `<div className="flex flex-col gap-12">
  <div className="flex items-center gap-12">
    <span className="inline-flex size-24 shrink-0 text-(--iconBrand) [&_svg]:size-full" aria-hidden="true"><Garage /></span>
    <Typography textStyle="body-md-regular">Cashless repairs at 4,000 garages</Typography>
  </div>
  <div className="flex items-center gap-12">
    <span className="inline-flex size-24 shrink-0 text-(--iconBrand) [&_svg]:size-full" aria-hidden="true"><Towing /></span>
    <Typography textStyle="body-md-regular">Free towing up to 50 km</Typography>
  </div>
  <div className="flex items-center gap-12">
    <span className="inline-flex size-24 shrink-0 text-(--iconBrand) [&_svg]:size-full" aria-hidden="true"><Coverage /></span>
    <Typography textStyle="body-md-regular">Cover for accidents, theft and floods</Typography>
  </div>
</div>`,
      render: () => (
        <div className="flex flex-col gap-12">
          <div className="flex items-center gap-12">
            <Ic size={24} className="text-(--iconBrand)">
              <Garage />
            </Ic>
            <Typography textStyle="body-md-regular">Cashless repairs at 4,000 garages</Typography>
          </div>
          <div className="flex items-center gap-12">
            <Ic size={24} className="text-(--iconBrand)">
              <Towing />
            </Ic>
            <Typography textStyle="body-md-regular">Free towing up to 50 km</Typography>
          </div>
          <div className="flex items-center gap-12">
            <Ic size={24} className="text-(--iconBrand)">
              <Coverage />
            </Ic>
            <Typography textStyle="body-md-regular">Cover for accidents, theft and floods</Typography>
          </div>
        </div>
      ),
    },
    {
      id: "in-components",
      title: "Inside a button or a badge",
      note: "Pass the icon straight in, with no wrapper. The button or badge sizes it.",
      code: `<Button iconRight={<ArrowRight />}>Renew now</Button>
<Button variant="secondary" iconLeft={<Download />}>Download policy</Button>
<Badge color="green" size="md" icon={<Tick />}>Paid</Badge>`,
      render: () => (
        <>
          <Button iconRight={<ArrowRight />}>Renew now</Button>
          <Button variant="secondary" iconLeft={<Download />}>
            Download policy
          </Button>
          <Badge color="green" size="md" icon={<Tick />}>
            Paid
          </Badge>
        </>
      ),
    },
    {
      id: "colours",
      title: "Colours",
      note: "An icon takes the colour of the text around it. To set one, put an icon colour token on the span.",
      code: `<span className="inline-flex size-24 shrink-0 text-(--iconPrimary) [&_svg]:size-full" aria-hidden="true"><Policy /></span>
<span className="inline-flex size-24 shrink-0 text-(--iconSecondary) [&_svg]:size-full" aria-hidden="true"><Policy /></span>
<span className="inline-flex size-24 shrink-0 text-(--iconBrand) [&_svg]:size-full" aria-hidden="true"><Policy /></span>
<span className="inline-flex size-24 shrink-0 text-(--iconError) [&_svg]:size-full" aria-hidden="true"><TriangleWarning /></span>`,
      render: () => (
        <>
          <Ic size={24} className="text-(--iconPrimary)">
            <Policy />
          </Ic>
          <Ic size={24} className="text-(--iconSecondary)">
            <Policy />
          </Ic>
          <Ic size={24} className="text-(--iconBrand)">
            <Policy />
          </Ic>
          <Ic size={24} className="text-(--iconError)">
            <TriangleWarning />
          </Ic>
        </>
      ),
    },
  ],

  when: [
    "Next to a label, to help people spot it: a car beside “Car insurance”.",
    "Inside a button, a badge or an alert, through that component's icon setting.",
    "A well-known action in a tight space, like close or download, with a spoken name.",
  ],
  notFor: [
    "A large picture that sets a mood or tells a story: use an illustration.",
    "A person: use an avatar.",
    "A status on its own: use a badge with words.",
  ],
  choose: [
    "16 sits inline with text and inside small controls. 24 leads a row or a list item. 32 stands on its own, as in a tile.",
    "Arrows mean go somewhere or do something. Chevrons mean open or reveal more.",
    "Leave the colour alone and the icon matches the text around it. Set a token colour only when it should differ.",
  ],
  pairs: [
    ["Wrap a standalone icon in a span and pick size-16, size-24 or size-32.", "Put a class, a width or a height on the icon itself."],
    ["Pair an icon with words.", "Leave an icon to carry the meaning alone."],
    ["Use one icon for one meaning across the product.", "Use the same icon for “edit” on one screen and “settings” on another."],
    ["Take every icon from @acko/icons.", "Paste in an svg or add another icon library."],
  ],
  a11y: [
    "aria-hidden on the span hides the icon from screen readers, so the words next to it must carry the meaning.",
    "For a button that shows only an icon, use the button's iconOnly setting and write the name as its children. The name is read out but not shown.",
    "Colour alone is never the message. An error icon still needs error text beside it.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "icon", choices: ["any icon from @acko/icons"], fallback: "–", note: "Import it by name and put it inside the span." },
    { prop: "size", choices: ["size-16", "size-24", "size-32"], fallback: "–", note: "A class on the span around the icon. The icon fills the span." },
    { prop: "colour", choices: ["text-(--iconPrimary)", "text-(--iconSecondary)", "text-(--iconBrand)", "text-(--iconError)"], fallback: "–", note: "A class on the span. Leave it out and the icon matches the text around it." },
    { prop: "aria-hidden", choices: ["true"], fallback: "–", note: "On the span, always. The words beside the icon carry the meaning." },
  ],
  compose: [
    "Icons are named components: import each one by name from @acko/icons. They take no settings of their own, so the options above are classes on the span around them.",
    "A standalone icon always sits in a span with these classes: inline-flex size-24 shrink-0 [&_svg]:size-full. Change only the size.",
    "Inside Button iconLeft or iconRight, Badge icon and Alert icon, pass the icon with no wrapper.",
    "Two icons are named Typography and Slider, like the components. Rename them when you import them: import { Slider as SliderIcon }.",
  ],
  tokens: ["--iconPrimary", "--iconSecondary", "--iconTertiary", "--iconDisabled", "--iconInvert", "--iconBrand", "--iconLink", "--iconError"],
};
