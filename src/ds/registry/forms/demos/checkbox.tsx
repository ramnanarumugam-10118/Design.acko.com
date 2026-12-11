import { useState } from "react";
import { Button } from "@acko/button";
import { Checkbox } from "@acko/checkbox";
import type { CheckboxSize } from "@acko/checkbox";
import { Typography } from "@acko/typography";

/* Live pieces for the Checkbox page. This file exports components only. */

export function CheckboxPlay({
  size,
  label,
  description,
  indeterminate,
  error,
  disabled,
}: {
  size: CheckboxSize;
  label: string;
  description: string;
  indeterminate: boolean;
  error: boolean;
  disabled: boolean;
}) {
  const [checked, setChecked] = useState(false);
  return (
    <Checkbox
      size={size}
      label={label}
      description={description || undefined}
      checked={checked}
      onChange={setChecked}
      indeterminate={indeterminate}
      error={error}
      disabled={disabled}
    />
  );
}

export function AddOns() {
  const [zeroDep, setZeroDep] = useState(true);
  const [engine, setEngine] = useState(false);
  const [roadside, setRoadside] = useState(false);
  return (
    <div className="flex flex-col gap-16">
      <Checkbox label="Zero depreciation" description="Get the full cost of new parts, with nothing taken off for wear." checked={zeroDep} onChange={setZeroDep} />
      <Checkbox label="Engine protection" description="Covers engine damage from flooding or an oil leak." checked={engine} onChange={setEngine} />
      <Checkbox label="Roadside assistance" description="Towing, a flat tyre or a dead battery, any time of day." checked={roadside} onChange={setRoadside} />
    </div>
  );
}

export function SelectAll() {
  const [members, setMembers] = useState({ ramesh: true, priya: false, aarav: false });
  const count = Object.values(members).filter(Boolean).length;
  const all = count === 3;
  return (
    <div className="flex flex-col gap-12">
      <Checkbox
        label="Everyone in the family"
        checked={all}
        indeterminate={count > 0 && !all}
        onChange={(next) => setMembers({ ramesh: next, priya: next, aarav: next })}
      />
      <div className="flex flex-col gap-12 pl-32">
        <Checkbox label="Ramesh Iyer" checked={members.ramesh} onChange={(next) => setMembers({ ...members, ramesh: next })} />
        <Checkbox label="Priya Iyer" checked={members.priya} onChange={(next) => setMembers({ ...members, priya: next })} />
        <Checkbox label="Aarav Iyer" checked={members.aarav} onChange={(next) => setMembers({ ...members, aarav: next })} />
      </div>
    </div>
  );
}

export function ConfirmDetails() {
  const [agreed, setAgreed] = useState(false);
  const [tried, setTried] = useState(false);
  const missing = tried && !agreed;
  return (
    <div className="flex flex-col items-start gap-12">
      <Checkbox label="I confirm these details are correct" checked={agreed} onChange={setAgreed} error={missing} />
      {missing && (
        <Typography textStyle="helper-sm-regular" color="error" role="alert">
          Tick the box to continue.
        </Typography>
      )}
      <Button onClick={() => setTried(true)}>Continue to payment</Button>
    </div>
  );
}

export function Sizes() {
  const [on, setOn] = useState(true);
  return (
    <>
      <Checkbox size="sm" label="Personal accident cover" checked={on} onChange={setOn} />
      <Checkbox size="md" label="Personal accident cover" checked={on} onChange={setOn} />
      <Checkbox size="lg" label="Personal accident cover" checked={on} onChange={setOn} />
    </>
  );
}
