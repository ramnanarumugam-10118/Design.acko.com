import { useState } from "react";
import { Dropdown } from "@acko/dropdown";
import type { DropdownOption, DropdownSize, DropdownVariant } from "@acko/dropdown";
import { FieldColumn } from "./shared";

/* Live pieces for the Dropdown page. This file exports components only. */

const noop = () => {};

const MEMBERS: DropdownOption[] = [
  { value: "self", label: "Me" },
  { value: "spouse", label: "My spouse" },
  { value: "son", label: "My son" },
  { value: "daughter", label: "My daughter" },
  { value: "father", label: "My father" },
  { value: "mother", label: "My mother" },
];

const CITIES: DropdownOption[] = [
  { value: "bengaluru", label: "Bengaluru" },
  { value: "chennai", label: "Chennai" },
  { value: "delhi", label: "Delhi" },
  { value: "hyderabad", label: "Hyderabad" },
  { value: "mumbai", label: "Mumbai" },
  { value: "pune", label: "Pune" },
];

const ADD_ONS: DropdownOption[] = [
  { value: "zero-dep", label: "Zero depreciation" },
  { value: "engine", label: "Engine protection" },
  { value: "roadside", label: "Roadside assistance" },
  { value: "consumables", label: "Consumables cover" },
  { value: "key", label: "Key replacement" },
];

const RELATIONS: DropdownOption[] = [
  { value: "spouse", label: "Spouse" },
  { value: "child", label: "Son or daughter" },
  { value: "parent", label: "Father or mother" },
  { value: "sibling", label: "Brother or sister" },
];

export function DropdownPreview() {
  return (
    <div className="w-240">
      <Dropdown label="City" options={CITIES} value="bengaluru" onChange={noop} />
    </div>
  );
}

export function DropdownPlay({
  variant,
  size,
  label,
  errorText,
  required,
  disabled,
}: {
  variant: DropdownVariant;
  size: DropdownSize;
  label: string;
  errorText: string;
  required: boolean;
  disabled: boolean;
}) {
  const [covered, setCovered] = useState<string | string[]>(variant === "multi" ? [] : "");
  return (
    <FieldColumn top>
      <Dropdown
        variant={variant}
        size={size}
        label={label}
        options={MEMBERS}
        value={covered}
        onChange={setCovered}
        errorText={errorText || undefined}
        required={required}
        disabled={disabled}
      />
    </FieldColumn>
  );
}

export function CityPicker() {
  const [city, setCity] = useState("");
  return (
    <FieldColumn>
      <Dropdown
        label="City"
        options={CITIES}
        value={city}
        onChange={(next) => setCity(next as string)}
        placeholder="Choose your city"
        helperText="The city where the car is driven most."
      />
    </FieldColumn>
  );
}

export function AddOnPicker() {
  const [addOns, setAddOns] = useState<string[]>(["zero-dep"]);
  return (
    <FieldColumn>
      <Dropdown variant="multi" label="Add-ons" options={ADD_ONS} value={addOns} onChange={(next) => setAddOns(next as string[])} placeholder="Choose add-ons" />
    </FieldColumn>
  );
}

export function NomineeRelation() {
  const [relation, setRelation] = useState("");
  return (
    <FieldColumn>
      <Dropdown
        label="Nominee's relationship to you"
        required
        options={RELATIONS}
        value={relation}
        onChange={(next) => setRelation(next as string)}
        errorText={relation === "" ? "Choose how the nominee is related to you." : undefined}
      />
    </FieldColumn>
  );
}
