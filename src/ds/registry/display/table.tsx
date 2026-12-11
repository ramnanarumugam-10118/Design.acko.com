import { Badge } from "@acko/badge";
import { Button } from "@acko/button";
import { Download } from "@acko/icons";
import { DataTable } from "../../../ui/table";
import type { ComponentDoc } from "../../types";
import { indent } from "./snippet";

/** The plain markup a table is written in: the official class names from @acko/css/table.css on ordinary
    table elements. DataTable on this site prints the same markup, so the code shown is what runs. */
function markup({ caption, hoverable, head, rows }: { caption?: string; hoverable?: boolean; head: string[]; rows: string[][] }): string {
  const cell = (text: string) =>
    text.includes("\n") ? `<td className="acko-table-cell acko-text-body-md-regular">\n${indent(text)}\n</td>` : `<td className="acko-table-cell acko-text-body-md-regular">${text}</td>`;
  return [
    `<div className="acko-table-wrapper">`,
    `  <table className="acko-table${hoverable ? " acko-table-hoverable" : ""}">`,
    caption ? `    <caption className="acko-table-caption acko-text-helper-sm-regular">${caption}</caption>` : "",
    `    <thead>`,
    `      <tr className="acko-table-row">`,
    ...head.map((name) => `        <th scope="col" className="acko-table-head acko-text-label-sm-semibold">${name}</th>`),
    `      </tr>`,
    `    </thead>`,
    `    <tbody className="acko-table-body">`,
    ...rows.flatMap((row) => [`      <tr className="acko-table-row">`, ...row.map((text) => indent(cell(text), 8)), `      </tr>`]),
    `    </tbody>`,
    `  </table>`,
    `</div>`,
  ]
    .filter(Boolean)
    .join("\n");
}

const downloadCell = (what: string) => `<Button variant="ghost" size="xs" iconLeft={<Download />} aria-label="Download receipt for ${what}">\n  Download\n</Button>`;

export const table: ComponentDoc = {
  slug: "table",
  name: "Table",
  tag: "DataTable",
  pkg: null,
  markup: true,
  styleImport: `@import "@acko/css/table.css";`,
  source: "src/ui/table.tsx",
  fit: "wide",
  css: "table",
  category: "display",
  summary: "Shows the same details for several things in rows and columns, so people can compare them.",
  keywords: "data grid rows columns list compare policies claims payments history premium breakdown spreadsheet",
  preview: () => (
    <div className="w-240">
      <DataTable
        head={["Policy", "Status"]}
        rows={[
          ["Car", <Badge color="green">Active</Badge>],
          ["Health", <Badge color="orange">Due soon</Badge>],
        ]}
      />
    </div>
  ),

  playground: {
    fill: true,
    controls: [
      { kind: "text", id: "caption", label: "Caption", initial: "Your policies" },
      { kind: "bool", id: "hoverable", label: "Highlight the row under the pointer", initial: false },
      { kind: "bool", id: "badges", label: "Status as badges", initial: true },
    ],
    render: (v) => {
      const status = (label: string, color: "green" | "orange") => (v.badges === true ? <Badge color={color}>{label}</Badge> : label);
      return (
        <div>
          <DataTable
            caption={String(v.caption) || undefined}
            hoverable={v.hoverable === true}
            head={["Policy", "Renews on", "Status"]}
            rows={[
              ["Car insurance", "14 March 2027", status("Active", "green")],
              ["Health insurance", "2 January 2027", status("Due soon", "orange")],
              ["Bike insurance", "30 August 2027", status("Active", "green")],
            ]}
          />
        </div>
      );
    },
    code: (v) => {
      const status = (label: string, color: string) => (v.badges === true ? `<Badge color="${color}">${label}</Badge>` : label);
      return markup({
        caption: String(v.caption),
        hoverable: v.hoverable === true,
        head: ["Policy", "Renews on", "Status"],
        rows: [
          ["Car insurance", "14 March 2027", status("Active", "green")],
          ["Health insurance", "2 January 2027", status("Due soon", "orange")],
          ["Bike insurance", "30 August 2027", status("Active", "green")],
        ],
      });
    },
  },

  examples: [
    {
      id: "policies",
      title: "A list of policies",
      note: "One th for each column name, then one tr for each row, with its cells in the same order as the columns.",
      fill: true,
      code: markup({
        head: ["Policy", "Vehicle or member", "Renews on", "Premium", "Status"],
        rows: [
          ["Car insurance", "Maruti Swift", "14 March 2027", "₹8,499", `<Badge color="green">Active</Badge>`],
          ["Bike insurance", "Honda Activa", "30 August 2027", "₹1,299", `<Badge color="green">Active</Badge>`],
          ["Health insurance", "Priya Sharma", "2 January 2027", "₹14,200", `<Badge color="orange">Due soon</Badge>`],
          ["Travel insurance", "Trip to Singapore", "–", "₹650", `<Badge color="grey">Expired</Badge>`],
        ],
      }),
      render: () => (
        <DataTable
          head={["Policy", "Vehicle or member", "Renews on", "Premium", "Status"]}
          rows={[
            ["Car insurance", "Maruti Swift", "14 March 2027", "₹8,499", <Badge color="green">Active</Badge>],
            ["Bike insurance", "Honda Activa", "30 August 2027", "₹1,299", <Badge color="green">Active</Badge>],
            ["Health insurance", "Priya Sharma", "2 January 2027", "₹14,200", <Badge color="orange">Due soon</Badge>],
            ["Travel insurance", "Trip to Singapore", "–", "₹650", <Badge color="grey">Expired</Badge>],
          ]}
        />
      ),
    },
    {
      id: "caption",
      title: "With a caption and row highlight",
      note: "The caption says what the table holds. It shows under the table. acko-table-hoverable tints the row under the pointer, which helps in wide tables.",
      fill: true,
      code: markup({
        caption: "Claims on your car policy since 2024",
        hoverable: true,
        head: ["Claim", "Raised on", "Amount", "Status"],
        rows: [
          ["Windshield repair", "3 June 2026", "₹6,400", `<Badge color="blue">In review</Badge>`],
          ["Bumper damage", "19 November 2025", "₹12,750", `<Badge color="green">Paid</Badge>`],
          ["Towing after breakdown", "8 February 2024", "₹1,500", `<Badge color="green">Paid</Badge>`],
        ],
      }),
      render: () => (
        <DataTable
          caption="Claims on your car policy since 2024"
          hoverable
          head={["Claim", "Raised on", "Amount", "Status"]}
          rows={[
            ["Windshield repair", "3 June 2026", "₹6,400", <Badge color="blue">In review</Badge>],
            ["Bumper damage", "19 November 2025", "₹12,750", <Badge color="green">Paid</Badge>],
            ["Towing after breakdown", "8 February 2024", "₹1,500", <Badge color="green">Paid</Badge>],
          ]}
        />
      ),
    },
    {
      id: "action",
      title: "A row with an action",
      note: "A cell can hold any component. Keep it to one small action per row, and say in the label which row it acts on.",
      fill: true,
      code: markup({
        head: ["Payment", "Paid on", "Amount", "Receipt"],
        rows: [
          ["Car insurance renewal", "14 March 2026", "₹8,499", downloadCell("car insurance renewal")],
          ["Zero depreciation add-on", "14 March 2026", "₹1,200", downloadCell("zero depreciation add-on")],
        ],
      }),
      render: () => (
        <DataTable
          head={["Payment", "Paid on", "Amount", "Receipt"]}
          rows={[
            [
              "Car insurance renewal",
              "14 March 2026",
              "₹8,499",
              <Button variant="ghost" size="xs" iconLeft={<Download />} aria-label="Download receipt for car insurance renewal">
                Download
              </Button>,
            ],
            [
              "Zero depreciation add-on",
              "14 March 2026",
              "₹1,200",
              <Button variant="ghost" size="xs" iconLeft={<Download />} aria-label="Download receipt for zero depreciation add-on">
                Download
              </Button>,
            ],
          ]}
        />
      ),
    },
  ],

  when: [
    "Several things with the same details, where people compare across rows: policies, claims, payments.",
    "Numbers that need to line up, like a premium breakdown.",
    "A history people scan by date or status.",
  ],
  notFor: [
    "One thing with many details: use a card.",
    "Two or three items with a picture or a long description each: use cards in a grid.",
    "Laying out a page or a form: use the layout utilities.",
  ],
  choose: [
    "Add a caption when the heading above doesn't already say what the table holds.",
    "Add row highlight to wide tables, so the eye can follow one row across.",
    "On a phone, a wide table scrolls sideways. If people need every column, show each row as a card instead.",
  ],
  pairs: [
    ["Keep column names to one or two words: “Renews on”.", "Write a question or a sentence as a column name."],
    ["Show a status as a badge, with words.", "Show a status as a coloured dot with no words."],
    ["Keep one kind of thing in each column, in the same format on every row.", "Mix dates, amounts and notes in one column."],
    ["Keep to the few columns people compare.", "Add every field you have and make people scroll sideways."],
  ],
  a11y: [
    "It is a real table. Each column name is marked as a column header, so screen readers read it with every cell.",
    "The caption is read out before the table, though it shows under it.",
    "A wide table scrolls sideways inside its own box. Keep to the columns that fit, so nobody has to scroll to read a row.",
    "Row highlight is for the pointer only. Never use it to carry meaning.",
  ],

  importLine: "",
  props: [
    { prop: "Box", choices: ["acko-table-wrapper"], fallback: "–", note: "On a div around the table. It draws the border and the rounded corners, and scrolls sideways on a narrow screen." },
    { prop: "Table", choices: ["acko-table"], fallback: "–", note: "On the table element." },
    { prop: "Row highlight", choices: ["acko-table-hoverable"], fallback: "–", note: "A second class on the table element. Tints the row under the pointer." },
    { prop: "Caption", choices: ["acko-table-caption"], fallback: "–", note: "On a caption element, first inside the table. Says what the table holds. Shown under the table." },
    { prop: "Column name", choices: ["acko-table-head"], fallback: "–", note: "On each th. Give each th scope=\"col\" too." },
    { prop: "Body", choices: ["acko-table-body"], fallback: "–", note: "On the tbody element." },
    { prop: "Row", choices: ["acko-table-row"], fallback: "–", note: "On each tr." },
    { prop: "Cell", choices: ["acko-table-cell"], fallback: "–", note: "On each td. A cell holds text or one small component, like a badge." },
  ],
  propsNote: "The text sizes come from Umbrella's type classes: acko-text-label-sm-semibold on column names, acko-text-body-md-regular on cells and acko-text-helper-sm-regular on the caption.",
  compose: [
    "There is no table component to import yet. A table is ordinary table markup with Umbrella's class names on it, from @acko/css/table.css.",
    "The table fills the width of its parent. It has its own border and rounded corners, so it needs no card around it.",
    "Give every row the same number of cells as there are column names.",
    "Cells can hold a badge or one small button. Keep longer content out of a table.",
  ],
};
