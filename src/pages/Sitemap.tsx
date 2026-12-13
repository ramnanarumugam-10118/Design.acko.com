import { Badge } from "@acko/badge";
import { Card } from "@acko/card";
import { Typography } from "@acko/typography";
import { A, CardBody, CardTitle, Small } from "../ui/basics";
import { Page } from "../ui/page";

interface TreeNode {
  label: string;
  /** Address of the page, when the item has one. */
  to?: string;
  /** Dropped from the site: shown struck through. */
  gone?: boolean;
  /** Small grey chips: "new", "was Build". */
  tags?: string[];
  /** A few plain words after the label, e.g. where the item leads. */
  note?: string;
  children?: TreeNode[];
}

const gone = (label: string, children?: TreeNode[]): TreeNode => ({ label, gone: true, children });
const leaf = (label: string): TreeNode => ({ label });

/** The site flow in the handoff. */
const BEFORE: TreeNode[] = [
  {
    label: "acko.design",
    children: [
      { label: "Home", note: "shortcuts", children: ["Write copy", "Create image", "Create UI design", "Component finder"].map(leaf) },
      { label: "Build", children: ["Content tool", "Visual tool (Pixagen)", "Create UI design", "Getting set up", "AI workflow diagrams"].map(leaf) },
      { label: "Governance / Review", children: ["Copy rules", "Image rules", "UI rules", "Role explanation"].map(leaf) },
      {
        label: "Design system",
        children: ["Library", "Component finder", "Request a component", "Check your version", "Plugins", "Handoff and design QA", "Changelog"].map(leaf),
      },
      gone("Impact", [gone("How self-serve works"), gone("Product adoption"), gone("Time saved"), gone("Pilot stories")]),
      { label: "Brand", children: ["Brand guidelines", "Brand kit"].map(leaf) },
    ],
  },
  {
    label: "On every page",
    children: [
      gone("Notifications", [gone("What's new"), gone("Design system releases")]),
      { label: "Talk to design", children: [leaf("Bot"), gone("Who to contact")] },
    ],
  },
];

/** The menu of this site. Every item that has a page links to it. */
const NOW: TreeNode[] = [
  { label: "Home", to: "home", tags: ["4 views"] },
  {
    label: "Actions",
    tags: ["was Build"],
    children: [
      { label: "Write copy", to: "write", note: "→ Content tool" },
      { label: "Create an image", to: "image", note: "→ Pixagen tool" },
      { label: "Build a screen with AI", to: "screen", tags: ["was Create UI design"] },
      { label: "Check if it can ship", to: "check", tags: ["new"] },
    ],
  },
  {
    label: "Rules",
    children: [
      {
        label: "Guidelines",
        to: "rules",
        tags: ["was Governance / Review"],
        children: [
          { label: "Copy rules", to: "rule-copy" },
          { label: "Image rules", to: "rule-image" },
          { label: "UI rules", to: "rule-ui" },
        ],
      },
      {
        label: "How we work",
        to: "how",
        tags: ["new"],
        children: [
          { label: "Getting set up", to: "setup", tags: ["from Build"] },
          { label: "Designer roles", to: "roles", tags: ["was Role explanation"] },
          { label: "AI workflows", to: "workflows", tags: ["from Build"] },
        ],
      },
      {
        label: "Design system",
        to: "ds",
        children: [
          {
            label: "Foundations",
            to: "foundations",
            tags: ["new"],
            children: [
              { label: "Colour", to: "foundations/color" },
              { label: "Typography", to: "foundations/typography" },
              { label: "Spacing", to: "foundations/spacing" },
              { label: "Radius", to: "foundations/radius" },
              { label: "Elevation", to: "foundations/elevation" },
              { label: "Motion", to: "foundations/motion" },
              { label: "Icons", to: "foundations/icons" },
              { label: "All tokens", to: "foundations/tokens" },
            ],
          },
          { label: "Components", to: "components", tags: ["new"] },
          { label: "Component finder", to: "finder" },
          { label: "Check your version", to: "version" },
          { label: "Request a component", to: "request" },
          { label: "Handoff and design QA", to: "handoff", tags: ["QA by Chrome plugin"] },
          { label: "Plugins", to: "plugins" },
          { label: "Changelog", to: "changelog" },
        ],
      },
      {
        label: "Brand",
        to: "brand",
        children: [
          { label: "Brand guidelines", to: "brand-guidelines" },
          { label: "Brand kit", to: "brand-kit" },
        ],
      },
    ],
  },
  {
    label: "Header",
    children: [{ label: "Search" }, { label: "Talk to design" }, { label: "Your profile", to: "profile" }],
  },
  {
    label: "Prototype settings",
    tags: ["not on the real site"],
    children: [{ label: "Site map", to: "sitemap" }],
  },
];

function Tree({ nodes, root }: { nodes: TreeNode[]; root?: boolean }) {
  return (
    <ul className={root ? "ad-tree" : undefined}>
      {nodes.map((node, i) => (
        <li key={node.label} className={root && i > 0 ? "mt-12" : undefined}>
          <div className="flex flex-wrap items-center gap-8">
            <Typography as="span" textStyle={node.children ? "body-md-semibold" : "body-md-regular"}>
              {node.gone ? (
                <del>
                  {node.label}
                  <span className="sr-only"> (dropped)</span>
                </del>
              ) : node.to ? (
                <A to={node.to}>{node.label}</A>
              ) : (
                node.label
              )}
            </Typography>
            {node.note && (
              <Typography as="span" textStyle="body-md-regular" color="secondary">
                {node.note}
              </Typography>
            )}
            {node.tags?.map((tag) => (
              <Badge key={tag} color="grey" size="sm">
                {tag}
              </Badge>
            ))}
          </div>
          {node.children && <Tree nodes={node.children} />}
        </li>
      ))}
    </ul>
  );
}

function Column({ title, note, nodes }: { title: string; note: string; nodes: TreeNode[] }) {
  return (
    <Card variant="secondary" className="h-full">
      <CardBody>
        <div className="flex flex-col gap-4">
          <CardTitle as="h2" textStyle="heading-lg">
            {title}
          </CardTitle>
          <Small>{note}</Small>
        </div>
        <Tree nodes={nodes} root />
      </CardBody>
    </Card>
  );
}

/** Site map: the hierarchy from the handoff beside the one this site uses now. */
export function Sitemap() {
  return (
    <Page
      title="Site map"
      lead="A prototype aid, not a page of the real site. It shows the menu from the handoff next to the one this site uses now. Struck-through items were dropped."
      owner="Design system team"
      updated="11 Dec 2026"
    >
      <div className="grid grid-cols-2 gap-16">
        <Column title="Before: handoff" note="From the site flow in the handoff." nodes={BEFORE} />
        <Column title="Now: this site" note="What the menu and header show today." nodes={NOW} />
      </div>
    </Page>
  );
}
