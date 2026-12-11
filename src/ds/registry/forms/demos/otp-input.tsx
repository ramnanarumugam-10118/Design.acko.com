import { useEffect, useState } from "react";
import { Button } from "@acko/button";
import { OtpInput } from "@acko/otp-input";
import type { OtpInputLength, OtpInputSize } from "@acko/otp-input";
import { Typography } from "@acko/typography";

/* Live pieces for the OTP input page. This file exports components only. */

export function OtpPlay({
  length,
  size,
  resend,
  errorText,
  success,
  disabled,
}: {
  length: OtpInputLength;
  size: OtpInputSize;
  resend: string;
  errorText: string;
  success: boolean;
  disabled: boolean;
}) {
  const [otp, setOtp] = useState("");
  return (
    <OtpInput
      value={otp}
      onChange={setOtp}
      length={length}
      size={size}
      errorText={errorText || undefined}
      success={success}
      successText={success ? "Mobile number verified" : undefined}
      resendIn={resend === "countdown" ? "00:30" : undefined}
      onResend={resend === "link" ? () => setOtp("") : undefined}
      disabled={disabled}
    />
  );
}

export function OtpCountdown() {
  const [otp, setOtp] = useState("");
  const [seconds, setSeconds] = useState(30);

  useEffect(() => {
    if (seconds === 0) return;
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  return (
    <div className="flex flex-col gap-12">
      <Typography id="otp-sent-to" textStyle="body-md-regular">
        Enter the 6-digit code sent to +91 98765 43210
      </Typography>
      <OtpInput
        aria-labelledby="otp-sent-to"
        value={otp}
        onChange={setOtp}
        resendIn={seconds > 0 ? "00:" + String(seconds).padStart(2, "0") : undefined}
        onResend={() => setSeconds(30)}
      />
    </div>
  );
}

export function OtpCheck() {
  const [otp, setOtp] = useState("");
  const done = otp.length === 4;
  const right = otp === "1234";
  return (
    <OtpInput
      length={4}
      value={otp}
      onChange={setOtp}
      errorText={done && !right ? "That code isn't right. Check the SMS and try again." : undefined}
      success={done && right}
      successText="Mobile number verified"
      onResend={() => setOtp("")}
    />
  );
}

export function OtpVerifyStep() {
  const [otp, setOtp] = useState("");
  return (
    <div className="flex flex-col items-start gap-24">
      <OtpInput size="lg" length={4} value={otp} onChange={setOtp} onResend={() => setOtp("")} />
      <Button disabled={otp.length < 4}>Verify mobile number</Button>
    </div>
  );
}
