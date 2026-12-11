import { useState } from "react";
import { Bookmark } from "@acko/icons";
import { Label } from "@acko/label";
import { Toggle, ToggleGroup, ToggleGroupItem } from "@acko/toggle";
import type { ToggleProps } from "@acko/toggle";

/* Live pieces for the Toggle page. This file exports components only. */

export function TogglePreview() {
  return (
    <ToggleGroup type="single" variant="outline" value="yes" aria-label="Yes or no">
      <ToggleGroupItem value="yes" intent="positive">
        Yes
      </ToggleGroupItem>
      <ToggleGroupItem value="no" intent="negative">
        No
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

export function TogglePlay({
  variant,
  size,
  intent,
  label,
  icon,
  disabled,
}: {
  variant: ToggleProps["variant"];
  size: ToggleProps["size"];
  intent: ToggleProps["intent"];
  label: string;
  icon: boolean;
  disabled: boolean;
}) {
  return (
    <Toggle variant={variant} size={size} intent={intent} icon={icon ? <Bookmark /> : undefined} disabled={disabled}>
      {label}
    </Toggle>
  );
}

export function ClaimedLastYear() {
  const [claimed, setClaimed] = useState("");
  return (
    <div className="flex w-320 flex-col gap-8">
      <Label id="claimed-question">Did you make a claim last year?</Label>
      <ToggleGroup type="single" variant="outline" stretch aria-labelledby="claimed-question" value={claimed} onValueChange={(next) => setClaimed(next as string)}>
        <ToggleGroupItem value="yes" intent="positive">
          Yes
        </ToggleGroupItem>
        <ToggleGroupItem value="no" intent="negative">
          No
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}

export function WhoToCover() {
  const [members, setMembers] = useState<string[]>(["me"]);
  return (
    <div className="flex flex-col gap-8">
      <Label id="cover-question">Who do you want to cover?</Label>
      <ToggleGroup type="multiple" variant="outline" aria-labelledby="cover-question" value={members} onValueChange={(next) => setMembers(next as string[])}>
        <ToggleGroupItem value="me">Me</ToggleGroupItem>
        <ToggleGroupItem value="spouse">Spouse</ToggleGroupItem>
        <ToggleGroupItem value="children">Children</ToggleGroupItem>
        <ToggleGroupItem value="parents">Parents</ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}

export function SaveQuote() {
  const [saved, setSaved] = useState(false);
  return (
    <Toggle variant="outline" pressed={saved} onPressedChange={setSaved}>
      Save this quote
    </Toggle>
  );
}
