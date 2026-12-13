import type { ReactNode } from "react";
import { Alert } from "@acko/alert";
import { Button } from "@acko/button";
import { Card } from "@acko/card";
import { ArrowRight } from "@acko/icons";
import { Typography } from "@acko/typography";
import { go, useRoute } from "../lib/router";
import { CardAction, CardBody, CardTitle, Ic, Small } from "../ui/basics";
import { Page } from "../ui/page";

/** The dashed box that marks where a tool will run. */
function ToolArea({ icon, name, note }: { icon?: ReactNode; name: string; note?: string }) {
  return (
    <div className="ad-placeholder">
      {icon && (
        <Ic size={32} className="ad-muted">
          {icon}
        </Ic>
      )}
      <Typography as="p" textStyle="heading-md">
        {name}
      </Typography>
      {note && <Small>{note}</Small>}
    </div>
  );
}

/** The step after the tool: a short prompt and the one main button on the page.
    Every action page ends with it, so the way to an answer is always the same button. */
export function NextStep({ title, text, to, note }: { title: string; text: string; to: string; note?: string }) {
  return (
    <Card variant="accent">
      <CardBody>
        <div className="flex w-full flex-wrap items-center justify-between gap-16">
          <div className="flex min-w-0 flex-col gap-4">
            <CardTitle as="h2">{title}</CardTitle>
            <Typography textStyle="body-lg-regular" color="secondary">
              {text}
            </Typography>
            {note && (
              <Typography textStyle="helper-sm-regular" color="secondary">
                {note}
              </Typography>
            )}
          </div>
          <CardAction>
            <Button variant="primary" size="sm" iconRight={<ArrowRight />} onClick={() => go(to)}>
              Check if it can ship
            </Button>
          </CardAction>
        </div>
      </CardBody>
    </Card>
  );
}

/** Write copy and Create an image open straight into the content tool, which takes the whole page.
    On the real site the tool itself runs here; in the prototype the page only names it. */
function ContentTool() {
  return (
    <article className="ad-enter ad-tool-page">
      <Typography as="h1" textStyle="display-md">
        Content tool
      </Typography>
    </article>
  );
}

export function WriteCopy() {
  return <ContentTool />;
}

export function CreateImage() {
  return <ContentTool />;
}

/**
 * Stand-in for the tool's own screen, at an address of its own.
 * `tool` shows the content tool; `tool/pixagen` shows Pixagen; a third part names the template it was opened with.
 */
export function ToolStandIn() {
  const { rest } = useRoute();
  const pixagen = rest[0] === "pixagen";
  const template = rest[1];
  const name = pixagen ? "Pixagen" : "Content tool";
  const action = pixagen ? { to: "image", name: "Create an image", check: "check/image" } : { to: "write", name: "Write copy", check: "check/copy" };

  return (
    <Page
      title={name}
      lead={`${pixagen ? "ACKO's tool for making images" : "ACKO's tool for writing copy"}, on a screen of its own. ${template ? `Opened with the template: ${template}.` : "Opened without a template."}`}
      crumbs={[{ label: action.name, to: action.to }, { label: name }]}
      owner={pixagen ? "Visual design" : "Content design"}
      updated="11 Dec 2026"
    >
      <div className="flex flex-col gap-16">
        <Alert variant="info" title="Stand-in.">
          On the real site the tool runs inside {action.name}, with your work login. It isn't part of this prototype.
        </Alert>
        <ToolArea name="The tool's own screen" />
        <NextStep title={pixagen ? "Made it?" : "Written it?"} text="Find out if it can ship, and who needs to see it." to={action.check} />
      </div>
    </Page>
  );
}
