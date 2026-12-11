import { useState } from "react";
import { InputGroup } from "@acko/input-group";
import { Label } from "@acko/label";
import { Slider } from "@acko/slider";
import { FieldColumn } from "./shared";

/* Live pieces for the Label page. This file exports components only. */

export function PincodeField() {
  return (
    <FieldColumn tight>
      <Label htmlFor="pincode">Pincode</Label>
      <InputGroup>
        <input id="pincode" inputMode="numeric" maxLength={6} placeholder="560001" />
      </InputGroup>
    </FieldColumn>
  );
}

export function LabelledSlider() {
  const [years, setYears] = useState(3);
  return (
    <FieldColumn tight>
      <Label id="car-age-label">Age of your car, in years</Label>
      <Slider aria-labelledby="car-age-label" value={years} onChange={setYears} min={0} max={15} showValue />
    </FieldColumn>
  );
}
