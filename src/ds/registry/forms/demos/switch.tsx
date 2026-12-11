import { useState } from "react";
import { Switch } from "@acko/switch";
import type { SwitchSize } from "@acko/switch";
import { Typography } from "@acko/typography";
import { FieldColumn } from "./shared";

/* Live pieces for the Switch page. This file exports components only. */

export function SwitchPlay({ size, label, startOn, disabled }: { size: SwitchSize; label: string; startOn: boolean; disabled: boolean }) {
  const [on, setOn] = useState(startOn);
  return <Switch size={size} label={label} checked={on} onCheckedChange={setOn} disabled={disabled} />;
}

export function AutoRenew() {
  const [autoRenew, setAutoRenew] = useState(true);
  return <Switch label="Auto-renew policy" checked={autoRenew} onCheckedChange={setAutoRenew} />;
}

export function Reminders() {
  const [renewals, setRenewals] = useState(true);
  const [claims, setClaims] = useState(true);
  const [offers, setOffers] = useState(false);
  return (
    <div className="flex flex-col gap-16">
      <Switch label="Renewal reminders" checked={renewals} onCheckedChange={setRenewals} />
      <Switch label="Claim updates on WhatsApp" checked={claims} onCheckedChange={setClaims} />
      <Switch label="Offers and news" checked={offers} onCheckedChange={setOffers} />
    </div>
  );
}

export function AddOnRow() {
  const [roadside, setRoadside] = useState(false);
  return (
    <FieldColumn>
      <div className="flex items-center justify-between gap-16">
        <div className="flex flex-col gap-4">
          <Typography id="roadside-title" textStyle="body-lg-medium">
            Roadside assistance
          </Typography>
          <Typography textStyle="body-md-regular" color="secondary">
            Towing and on-the-spot repairs. Adds ₹199 a year.
          </Typography>
        </div>
        <Switch aria-labelledby="roadside-title" checked={roadside} onCheckedChange={setRoadside} />
      </div>
    </FieldColumn>
  );
}

export function SwitchSizes() {
  const [on, setOn] = useState(true);
  return (
    <>
      <Switch size="sm" label="Auto-renew" checked={on} onCheckedChange={setOn} />
      <Switch size="md" label="Auto-renew" checked={on} onCheckedChange={setOn} />
      <Switch size="lg" label="Auto-renew" checked={on} onCheckedChange={setOn} />
    </>
  );
}
