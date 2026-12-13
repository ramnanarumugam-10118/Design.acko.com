import { useState, type ReactNode } from "react";
import { Button } from "@acko/button";
import { Chip } from "@acko/chip";
import { Refresh } from "@acko/icons";
import { Switch } from "@acko/switch";
import { TextInput } from "@acko/text-input";
import { Typography } from "@acko/typography";
import { useStore } from "../lib/store";
import { Code } from "../ui/basics";
import { CodeBlock, copyText } from "../ui/feedback";
import { DataTable } from "../ui/table";
import type { Control, Example, Playground, PropRow, Value, Values } from "./types";

/* The pieces of a component page: playground, example frame, options table. The text for AI tools is in ./spec. */

/** Runs a render function as its own component, so examples may keep state. */
function Live({ render }: { render: () => ReactNode }) {
  return <>{render()}</>;
}

function ControlField({ control, value, onChange }: { control: Control; value: Value; onChange: (v: Value) => void }) {
  if (control.kind === "choice") {
    return (
      <div className="flex flex-col gap-8" role="group" aria-label={control.label}>
        <Typography textStyle="label-sm-medium" color="secondary">
          {control.label}
        </Typography>
        <div className="flex flex-wrap gap-6">
          {control.options.map((option) => (
            <Chip key={option} size="sm" label={option} selected={value === option} onSelect={() => onChange(option)} />
          ))}
        </div>
      </div>
    );
  }
  if (control.kind === "text") {
    return <TextInput size="sm" label={control.label} value={String(value)} onChange={(e) => onChange(e.target.value)} />;
  }
  return <Switch size="sm" label={control.label} checked={value === true} onCheckedChange={(checked) => onChange(checked)} />;
}

function initial(play: Playground): Values {
  return Object.fromEntries(play.controls.map((c) => [c.id, c.initial]));
}

/** `code` is false for a component that can't be installed yet: its code would not run anywhere else. */
export function PlaygroundFrame({ play, name, code = true }: { play: Playground; name: string; code?: boolean }) {
  const [values, setValues] = useState<Values>(() => initial(play));
  const field = (control: Control) => (
    <ControlField key={control.id} control={control} value={values[control.id]} onChange={(v) => setValues((s) => ({ ...s, [control.id]: v }))} />
  );
  // Choices (rows of chips) take the wide column; text fields and switches take the narrow one.
  const choices = play.controls.filter((c) => c.kind === "choice");
  const rest = play.controls.filter((c) => c.kind !== "choice");
  return (
    <div className="ad-frame">
      <div className="ad-play">
        <div className="ad-canvas" data-fill={play.fill}>
          <Live render={() => play.render(values)} />
        </div>
        <div className="ad-controls">
          <div className="ad-controls-head">
            <Typography as="h3" textStyle="heading-sm">
              Settings
            </Typography>
            <Button variant="ghost" size="xs" iconLeft={<Refresh />} onClick={() => setValues(initial(play))}>
              Reset
            </Button>
          </div>
          {choices.length > 0 && (
            <div className="ad-controls-col" data-solo={rest.length === 0 || undefined}>
              {choices.map(field)}
            </div>
          )}
          {rest.length > 0 && (
            <div className="ad-controls-col" data-solo={choices.length === 0 || undefined}>
              {rest.map(field)}
            </div>
          )}
        </div>
      </div>
      {code && <CodeBlock code={play.code(values)} solo={false} copyLabel="Copy code" label={`Code for this ${name}`} />}
    </div>
  );
}

/** `code` is false for a component that can't be installed yet: the example runs, but there is no code to hand out. */
export function ExampleFrame({ example, code = true }: { example: Example; code?: boolean }) {
  const site = useStore().theme;
  const [showCode, setShowCode] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [run, setRun] = useState(0);
  const other = site === "dark" ? "light" : "dark";
  const theme = flipped ? other : site;

  return (
    <div className="ad-frame">
      <div className="ad-canvas" data-theme={theme} data-fill={example.fill && !narrow}>
        {narrow ? (
          <div className="ad-phone" data-fill={example.fill}>
            <Live key={run} render={example.render} />
          </div>
        ) : (
          <Live key={run} render={example.render} />
        )}
      </div>
      <div className="ad-frame-bar">
        {code && (
          <>
            <Button variant="ghost" size="xs" aria-expanded={showCode} onClick={() => setShowCode((s) => !s)}>
              {showCode ? "Hide code" : "Show code"}
            </Button>
            <Button variant="ghost" size="xs" onClick={() => void copyText(example.code, "Code copied")}>
              Copy code
            </Button>
          </>
        )}
        <span className="grow" />
        {example.overlay ? (
          <Typography as="span" textStyle="helper-sm-regular" color="secondary" className="px-8">
            Opens over the page, so it follows the page's theme and width.
          </Typography>
        ) : (
          <>
            <Button variant="ghost" size="xs" onClick={() => setFlipped((f) => !f)}>
              Show in {flipped ? site : other}
            </Button>
            <Button variant="ghost" size="xs" onClick={() => setNarrow((n) => !n)}>
              {narrow ? "Show full width" : "Show phone width"}
            </Button>
          </>
        )}
        <Button variant="ghost" size="xs" iconLeft={<Refresh />} onClick={() => setRun((r) => r + 1)}>
          Reset
        </Button>
      </div>
      {code && showCode && <CodeBlock code={example.code} solo={false} label={`Code for ${example.title}`} />}
    </div>
  );
}

/** `classes` is for a component that is written as plain markup: each row is a part and the class name that goes on it. */
export function PropsTable({ rows, note, classes = false }: { rows: PropRow[]; note?: string; classes?: boolean }) {
  const name = (row: PropRow) => (
    <div className="flex flex-col gap-4">
      {classes ? (
        <Typography as="span" textStyle="label-md-medium">
          {row.prop}
        </Typography>
      ) : (
        <span>
          <Code>{row.prop}</Code>
        </span>
      )}
      {row.note && (
        <Typography textStyle="helper-sm-regular" color="secondary">
          {row.note}
        </Typography>
      )}
    </div>
  );
  const choices = (row: PropRow) => (
    <div className="flex flex-wrap gap-6">
      {row.choices.map((choice) => (
        <Code key={choice}>{choice}</Code>
      ))}
    </div>
  );
  const table = classes ? (
    <DataTable head={["Part", "Class name"]} rows={rows.map((row) => [name(row), choices(row)])} />
  ) : (
    <DataTable head={["Option", "Choices", "Default"]} rows={rows.map((row) => [name(row), choices(row), row.fallback === "–" ? "–" : <Code>{row.fallback}</Code>])} />
  );
  if (!note) return table;
  return (
    <>
      {table}
      <Typography as="p" textStyle="body-md-regular" color="secondary" className="ad-prose">
        {note}
      </Typography>
    </>
  );
}
