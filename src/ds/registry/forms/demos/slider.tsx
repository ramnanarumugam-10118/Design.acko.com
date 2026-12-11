import { useState } from "react";
import { Label } from "@acko/label";
import { Slider } from "@acko/slider";
import type { SliderSize } from "@acko/slider";
import { Typography } from "@acko/typography";
import { FieldColumn } from "./shared";

/* Live pieces for the Slider page. This file exports components only. */

const noop = () => {};

export function SliderPreview() {
  return (
    <div className="w-200">
      <Slider aria-label="Cover amount" value={60} onChange={noop} />
    </div>
  );
}

export function SliderPlay({ size, step, showValue, showTicks, disabled }: { size: SliderSize; step: number; showValue: boolean; showTicks: boolean; disabled: boolean }) {
  const [cover, setCover] = useState(10);
  return (
    <FieldColumn>
      <Slider
        aria-label="Cover amount in lakh rupees"
        value={cover}
        onChange={setCover}
        min={5}
        max={50}
        step={step}
        size={size}
        showValue={showValue}
        showTicks={showTicks}
        disabled={disabled}
      />
    </FieldColumn>
  );
}

export function CoverAmount() {
  const [cover, setCover] = useState(10);
  return (
    <FieldColumn tight>
      <Label id="health-cover-label">Health cover</Label>
      <Typography textStyle="heading-md">₹{cover} lakh</Typography>
      <Slider aria-labelledby="health-cover-label" value={cover} onChange={setCover} min={5} max={50} step={5} />
      <div className="flex justify-between">
        <Typography textStyle="helper-sm-regular" color="secondary">
          ₹5 lakh
        </Typography>
        <Typography textStyle="helper-sm-regular" color="secondary">
          ₹50 lakh
        </Typography>
      </div>
    </FieldColumn>
  );
}

export function PolicyYears() {
  const [years, setYears] = useState(1);
  return (
    <FieldColumn>
      <Slider aria-label="Years of cover" value={years} onChange={setYears} min={1} max={5} showTicks showValue />
    </FieldColumn>
  );
}

export function SliderSizes() {
  const [value, setValue] = useState(40);
  return (
    <FieldColumn>
      <Slider size="sm" aria-label="Small slider" value={value} onChange={setValue} />
      <Slider size="md" aria-label="Medium slider" value={value} onChange={setValue} />
      <Slider size="lg" aria-label="Large slider" value={value} onChange={setValue} />
    </FieldColumn>
  );
}
