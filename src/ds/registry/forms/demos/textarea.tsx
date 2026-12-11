import { useState } from "react";
import { Textarea } from "@acko/textarea";
import type { TextareaSize } from "@acko/textarea";
import { FieldColumn } from "./shared";

/* Live pieces for the Textarea page. This file exports components only. */

export function TextareaPreview() {
  return (
    <div className="w-240">
      <Textarea size="sm" label="What happened?" defaultValue="A bike scraped the rear bumper while the car was parked." readOnly />
    </div>
  );
}

export function TextareaPlay({
  size,
  label,
  helperText,
  errorText,
  showCount,
  disabled,
}: {
  size: TextareaSize;
  label: string;
  helperText: string;
  errorText: string;
  showCount: boolean;
  disabled: boolean;
}) {
  return (
    <FieldColumn>
      <Textarea
        size={size}
        label={label}
        helperText={helperText || undefined}
        errorText={errorText || undefined}
        maxLength={showCount ? 500 : undefined}
        showCount={showCount}
        disabled={disabled}
      />
    </FieldColumn>
  );
}

export function DamageNote() {
  return (
    <FieldColumn>
      <Textarea
        label="Describe the damage"
        placeholder="For example: the rear bumper is dented and the left tail light is broken."
        helperText="Say which parts are damaged. Photos come next."
        maxLength={500}
        showCount
      />
    </FieldColumn>
  );
}

export function CancelReason() {
  const [reason, setReason] = useState("");
  const [left, setLeft] = useState(false);
  return (
    <FieldColumn>
      <Textarea
        label="Why are you cancelling?"
        required
        value={reason}
        onChange={(event) => setReason(event.target.value)}
        onBlur={() => setLeft(true)}
        errorText={left && reason.trim() === "" ? "Tell us why you're cancelling." : undefined}
      />
    </FieldColumn>
  );
}

export function TextareaStates() {
  return (
    <FieldColumn>
      <Textarea size="sm" label="Note for the garage" defaultValue="Please call before you come to pick up the car." success helperText="Saved." />
      <Textarea size="sm" label="Claim summary" defaultValue="Rear bumper dented in a parking area on 12 January." disabled />
    </FieldColumn>
  );
}
