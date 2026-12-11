import { useState } from "react";
import { Magnifier } from "@acko/icons";
import { TextInput } from "@acko/text-input";
import type { AckoTextInputType, TextInputSize } from "@acko/text-input";
import { FieldColumn } from "./shared";

/* Live pieces for the Text input page. This file exports components only. */

export function TextInputPreview() {
  return (
    <div className="w-240">
      <TextInput label="Mobile number" inputType="phone" defaultValue="9876543210" readOnly />
    </div>
  );
}

export function TextInputPlay({
  inputType,
  size,
  label,
  helperText,
  errorText,
  disabled,
}: {
  inputType: AckoTextInputType;
  size: TextInputSize;
  label: string;
  helperText: string;
  errorText: string;
  disabled: boolean;
}) {
  return (
    <FieldColumn>
      <TextInput inputType={inputType} size={size} label={label} helperText={helperText || undefined} errorText={errorText || undefined} disabled={disabled} />
    </FieldColumn>
  );
}

export function Formats() {
  return (
    <FieldColumn>
      <TextInput label="Mobile number" inputType="phone" />
      <TextInput label="Car number" inputType="registrationNumber" placeholder="KA 01 AB 1234" />
      <TextInput label="PAN" inputType="pan" placeholder="ABCDE1234F" />
      <TextInput label="Pincode" inputType="pincode" showCount />
    </FieldColumn>
  );
}

export function EmailField() {
  const [email, setEmail] = useState("");
  const [left, setLeft] = useState(false);
  const wrong = left && !email.includes("@");
  return (
    <FieldColumn>
      <TextInput
        label="Email"
        inputType="email"
        required
        onChange={(event) => setEmail(event.target.value)}
        onBlur={() => setLeft(true)}
        helperText="We'll send your policy here."
        errorText={wrong ? "Enter an email address, like name@example.com." : undefined}
      />
    </FieldColumn>
  );
}

export function Extras() {
  return (
    <FieldColumn>
      <TextInput label="Value of your car" inputType="currency" prefix="₹" placeholder="500000" />
      <TextInput label="Weight of your bag" inputType="number" suffix="kg" placeholder="15" />
      <TextInput label="Find a garage" inputType="search" leftIcon={<Magnifier />} placeholder="Area or pincode" />
    </FieldColumn>
  );
}

export function States() {
  return (
    <FieldColumn>
      <TextInput label="Coupon code" defaultValue="ACKO500" success helperText="Code applied. You save ₹500." />
      <TextInput label="Policy number" defaultValue="DCAR10098765432" readOnly helperText="You can't change this." />
      <TextInput label="Registered owner" defaultValue="Priya Sharma" disabled />
    </FieldColumn>
  );
}
