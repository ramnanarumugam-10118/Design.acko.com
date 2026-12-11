import { useState } from "react";
import type { ReactNode } from "react";
import { Button } from "@acko/button";
import { InputGroup } from "@acko/input-group";
import type { InputGroupSize } from "@acko/input-group";
import { Label } from "@acko/label";
import { Typography } from "@acko/typography";
import { FieldColumn } from "./shared";

/* Live pieces for the Input group page. This file exports components only. */

/** The text style that matches the text inside the field at each size. */
const AFFIX_STYLE = { sm: "body-sm-regular", md: "body-md-regular", lg: "body-lg-regular" } as const;

/** Text for the prefix or suffix slot. */
function Affix({ children, size = "md" }: { children: ReactNode; size?: InputGroupSize }) {
  return (
    <Typography as="span" textStyle={AFFIX_STYLE[size]} color="secondary">
      {children}
    </Typography>
  );
}

export function InputGroupPreview() {
  return (
    <div className="w-200">
      <InputGroup prefix={<Affix>₹</Affix>}>
        <input aria-label="Premium budget" defaultValue="5,000" readOnly tabIndex={-1} />
      </InputGroup>
    </div>
  );
}

export function InputGroupPlay({ size, prefix, suffix, error, disabled }: { size: InputGroupSize; prefix: string; suffix: string; error: boolean; disabled: boolean }) {
  return (
    <FieldColumn tight>
      <Label htmlFor="premium-budget" disabled={disabled}>
        Budget for your premium
      </Label>
      <InputGroup
        size={size}
        prefix={prefix ? <Affix size={size}>{prefix}</Affix> : undefined}
        suffix={suffix ? <Affix size={size}>{suffix}</Affix> : undefined}
        error={error}
        disabled={disabled}
      >
        <input id="premium-budget" inputMode="numeric" placeholder="5,000" aria-invalid={error || undefined} disabled={disabled} />
      </InputGroup>
    </FieldColumn>
  );
}

export function KmDriven() {
  return (
    <FieldColumn tight>
      <Label htmlFor="km-driven">Kilometres driven so far</Label>
      <InputGroup suffix={<Affix>km</Affix>}>
        <input id="km-driven" inputMode="numeric" placeholder="24,500" />
      </InputGroup>
    </FieldColumn>
  );
}

export function CouponCode() {
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(false);
  return (
    <FieldColumn tight>
      <Label htmlFor="coupon-code">Coupon code</Label>
      <InputGroup
        suffix={
          <Button variant="link" size="xs" onClick={() => setApplied(code.trim() !== "")}>
            Apply code
          </Button>
        }
      >
        <input
          id="coupon-code"
          value={code}
          onChange={(event) => {
            setCode(event.target.value);
            setApplied(false);
          }}
          placeholder="Enter code"
        />
      </InputGroup>
      {applied && (
        <Typography textStyle="helper-sm-regular" color="success" role="status">
          Code applied. You save ₹500.
        </Typography>
      )}
    </FieldColumn>
  );
}

export function CarValue() {
  const [value, setValue] = useState("50000");
  const amount = Number(value);
  const wrong = value !== "" && (amount < 100000 || amount > 5000000);
  return (
    <FieldColumn tight>
      <Label htmlFor="car-value">Value of your car</Label>
      <InputGroup error={wrong} prefix={<Affix>₹</Affix>}>
        <input
          id="car-value"
          inputMode="numeric"
          value={value}
          onChange={(event) => setValue(event.target.value.replace(/\D/g, ""))}
          aria-invalid={wrong}
          aria-describedby="car-value-help"
        />
      </InputGroup>
      <Typography id="car-value-help" textStyle="helper-sm-regular" color={wrong ? "error" : "secondary"}>
        Enter a value between ₹1,00,000 and ₹50,00,000.
      </Typography>
    </FieldColumn>
  );
}
