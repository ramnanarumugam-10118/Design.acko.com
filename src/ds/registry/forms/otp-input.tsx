import { OtpInput } from "@acko/otp-input";
import type { OtpInputSize } from "@acko/otp-input";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";
import { OtpCheck, OtpCountdown, OtpPlay, OtpVerifyStep } from "./demos/otp-input";

const IMPORT = `import { OtpInput } from "@acko/otp-input";`;
const noop = () => {};

export const otpInput: ComponentDoc = {
  slug: "otp-input",
  name: "OTP input",
  tag: "OtpInput",
  pkg: "@acko/otp-input",
  category: "forms",
  summary: "Lets someone type the one-time code sent to their phone, one digit per box.",
  keywords: "otp one time password code verify verification sms pin login digits resend",
  preview: () => <OtpInput length={4} value="48" onChange={noop} />,

  playground: {
    controls: [
      { kind: "choice", id: "length", label: "Digits", options: ["4", "6"], initial: "6" },
      { kind: "choice", id: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
      { kind: "choice", id: "resend", label: "Resend row", options: ["none", "countdown", "link"], initial: "countdown" },
      { kind: "text", id: "errorText", label: "Error message", initial: "" },
      { kind: "bool", id: "success", label: "Success", initial: false },
      { kind: "bool", id: "disabled", label: "Disabled", initial: false },
    ],
    render: (v) => (
      <OtpPlay
        length={v.length === "4" ? 4 : 6}
        size={v.size as OtpInputSize}
        resend={String(v.resend)}
        errorText={String(v.errorText)}
        success={v.success === true}
        disabled={v.disabled === true}
      />
    ),
    code: (v) =>
      `import { useState } from "react";\n${IMPORT}\n\nconst [otp, setOtp] = useState("");\n\n` +
      jsx(
        "OtpInput",
        {
          value: "{otp}",
          onChange: "{setOtp}",
          length: v.length === "4" ? "{4}" : undefined,
          size: v.size,
          errorText: v.errorText,
          success: v.success,
          successText: v.success === true ? "Mobile number verified" : undefined,
          resendIn: v.resend === "countdown" ? "00:30" : undefined,
          onResend: v.resend === "link" ? `{() => setOtp("")}` : undefined,
          disabled: v.disabled,
        },
        undefined,
        { size: "md", success: false, disabled: false },
      ),
  },

  examples: [
    {
      id: "countdown",
      title: "With a countdown",
      note: "Pass resendIn while the timer runs. At zero, leave it out and the “Resend OTP” link takes its place.",
      code: `const [otp, setOtp] = useState("");
const [seconds, setSeconds] = useState(30);

useEffect(() => {
  if (seconds === 0) return;
  const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
  return () => clearTimeout(timer);
}, [seconds]);

<Typography id="otp-sent-to" textStyle="body-md-regular">
  Enter the 6-digit code sent to +91 98765 43210
</Typography>
<OtpInput
  aria-labelledby="otp-sent-to"
  value={otp}
  onChange={setOtp}
  resendIn={seconds > 0 ? "00:" + String(seconds).padStart(2, "0") : undefined}
  onResend={() => setSeconds(30)}
/>`,
      render: () => <OtpCountdown />,
    },
    {
      id: "check",
      title: "Wrong code and right code",
      note: "Type 1234 to see the success state, or any other four digits to see the error.",
      code: `const [otp, setOtp] = useState("");
const done = otp.length === 4;
const right = otp === "1234";

<OtpInput
  length={4}
  value={otp}
  onChange={setOtp}
  errorText={done && !right ? "That code isn't right. Check the SMS and try again." : undefined}
  success={done && right}
  successText="Mobile number verified"
  onResend={() => setOtp("")}
/>`,
      render: () => <OtpCheck />,
    },
    {
      id: "verify-step",
      title: "With a button",
      note: "The large size suits a screen where the code is the only thing to do.",
      code: `const [otp, setOtp] = useState("");

<OtpInput size="lg" length={4} value={otp} onChange={setOtp} onResend={() => setOtp("")} />
<Button disabled={otp.length < 4}>Verify mobile number</Button>`,
      render: () => <OtpVerifyStep />,
    },
  ],

  when: [
    "Checking a mobile number or an email with a short code sent to it.",
    "Confirming a sensitive step, like changing the nominee or the bank account a claim is paid into.",
  ],
  notFor: [
    "A password or a PIN the person chose: use Text input with inputType=\"password\".",
    "Other short numbers, like a pincode: use Text input with inputType=\"pincode\".",
  ],
  choose: [
    "Match length to the code you send. It can be 4 or 6 digits and nothing else.",
    "md (boxes 48 wide) is the default. Use lg (56) when the code is the only thing on a phone screen. Avoid sm (40) on phones: ACKO asks for at least 44 on anything people tap.",
    "Show resendIn while the timer runs, then onResend so the “Resend OTP” link appears.",
  ],
  pairs: [
    ["Say where the code went: “Enter the code sent to +91 98765 43210”.", "Show empty boxes with nothing to say what they are for."],
    ["Use errorText to say what went wrong and what to do next.", "Clear the boxes without saying why."],
    ["Start a countdown when the code is sent and show it with resendIn.", "Offer “Resend OTP” straight away, inviting tap after tap."],
    ["Give a way out when the SMS never arrives: resend, or change the number.", "Leave someone stuck on the screen."],
  ],
  a11y: [
    "Each box is read out with its place, like “Digit 1 of 6”.",
    "The group of boxes is named “One-time password”. Change it with aria-label, or point aria-labelledby at your own line of text.",
    "The first box asks the phone to offer the code from the SMS. A pasted code fills all the boxes at once.",
    "Typing moves to the next box, Backspace steps back, and the left and right arrow keys move between boxes.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "value", choices: ["the digits typed so far, as text"], fallback: "–", note: "Required." },
    { prop: "onChange", choices: ["a function that receives the digits"], fallback: "–", note: "Required. Anything that isn't a digit is dropped first." },
    { prop: "length", choices: ["4", "6"], fallback: "6", note: "A number: length={4}." },
    { prop: "size", choices: ["sm", "md", "lg"], fallback: "md" },
    { prop: "errorText", choices: ["text"], fallback: "–", note: "Shown under the boxes. Also turns them red." },
    { prop: "error", choices: ["true", "false"], fallback: "false", note: "The red state without a message." },
    { prop: "success", choices: ["true", "false"], fallback: "false", note: "Hides the resend row. Ignored while there is an error." },
    { prop: "successText", choices: ["text"], fallback: "–", note: "Shown under the boxes when success is on." },
    { prop: "resendIn", choices: ["the time left, as text"], fallback: "–", note: "\"00:30\" shows “Resend OTP in 00:30”." },
    { prop: "onResend", choices: ["a function"], fallback: "–", note: "Shows the “Resend OTP” link when resendIn is not set." },
    { prop: "disabled", choices: ["true", "false"], fallback: "false", note: "Hides the message and the resend row." },
    { prop: "aria-label", choices: ["text"], fallback: "One-time password", note: "The spoken name of the group of boxes." },
    { prop: "aria-labelledby", choices: ["the id of a visible line of text"], fallback: "–", note: "Used in place of aria-label." },
  ],
  compose: [
    "Keep the digits in state and pass them back: value and onChange.",
    "You run the countdown. Pass resendIn while it runs and leave it out at zero.",
    "The words “Resend OTP in” and “Resend OTP” are built in and can't be changed.",
    "Put a line above the boxes that says where the code was sent.",
  ],
};
