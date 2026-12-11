import { useState } from "react";
import { Button } from "@acko/button";
import { RadioGroup } from "@acko/radio";
import type { RadioOption, RadioOrientation, RadioSize, RadioVariant } from "@acko/radio";
import { Typography } from "@acko/typography";

/* Live pieces for the Radio group page. This file exports components only. */

const noop = () => {};

const CLAIM_WAYS: RadioOption[] = [
  { value: "cashless", label: "Cashless" },
  { value: "reimbursement", label: "Reimbursement" },
];

const CLAIM_WAYS_EXPLAINED: RadioOption[] = [
  { value: "cashless", label: "Cashless", description: "We pay the garage directly." },
  { value: "reimbursement", label: "Reimbursement", description: "You pay the garage, then we pay you back." },
];

const PLANS: RadioOption[] = [
  { value: "third-party", label: "Third-party", description: "Covers damage you cause to other people and their property." },
  { value: "comprehensive", label: "Comprehensive", description: "Also covers damage to your own car, and theft." },
];

const YES_NO: RadioOption[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

const OWNERS: RadioOption[] = [
  { value: "me", label: "I do" },
  { value: "family", label: "Someone in my family" },
  { value: "company", label: "A company" },
];

export function RadioPreview() {
  return <RadioGroup label="Claim type" options={CLAIM_WAYS} value="cashless" onChange={noop} />;
}

export function RadioPlay({
  variant,
  size,
  orientation,
  label,
  error,
  disabled,
}: {
  variant: RadioVariant;
  size: RadioSize;
  orientation: RadioOrientation;
  label: string;
  error: boolean;
  disabled: boolean;
}) {
  const [claim, setClaim] = useState("cashless");
  return (
    <RadioGroup
      variant={variant}
      size={size}
      orientation={orientation}
      label={label}
      options={variant === "card" ? CLAIM_WAYS_EXPLAINED : CLAIM_WAYS}
      value={claim}
      onChange={setClaim}
      error={error}
      disabled={disabled}
    />
  );
}

export function ClaimWay() {
  const [claim, setClaim] = useState("cashless");
  return <RadioGroup label="How do you want to claim?" options={CLAIM_WAYS} value={claim} onChange={setClaim} />;
}

export function PlanType() {
  const [plan, setPlan] = useState("comprehensive");
  return <RadioGroup variant="card" label="Choose a plan" options={PLANS} value={plan} onChange={setPlan} />;
}

export function ClaimedBefore() {
  const [claimed, setClaimed] = useState("");
  return <RadioGroup orientation="horizontal" label="Did you make a claim last year?" options={YES_NO} value={claimed} onChange={setClaimed} />;
}

export function CarOwner() {
  const [owner, setOwner] = useState("");
  const [tried, setTried] = useState(false);
  const missing = tried && owner === "";
  return (
    <div className="flex flex-col items-start gap-12">
      <RadioGroup label="Who owns the car?" options={OWNERS} value={owner} onChange={setOwner} error={missing} />
      {missing && (
        <Typography textStyle="helper-sm-regular" color="error" role="alert">
          Choose one to continue.
        </Typography>
      )}
      <Button onClick={() => setTried(true)}>Continue</Button>
    </div>
  );
}
