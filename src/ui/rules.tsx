import { Typography } from "@acko/typography";
import { REVIEWER, type Subject } from "../lib/rules";
import { StandIn } from "./basics";

/** The button that reaches the reviewer for copy, images or screens. */
export function AskReviewer({ subject, primary, label }: { subject: Subject; primary?: boolean; label?: string }) {
  const who = REVIEWER[subject];
  return <StandIn label={label ?? who.ask} does={who.does} variant={primary ? "primary" : "secondary"} />;
}

/** A drawing of an image with its safe area: the text sits inside it (do) or runs over the edge (don't). */
export function SafeArea({ kind }: { kind: "do" | "dont" }) {
  return (
    <figure className={kind === "do" ? "ad-do" : "ad-dont"}>
      <Typography as="span" textStyle="label-md-semibold" className={kind === "do" ? "ad-do-mark" : "ad-dont-mark"}>
        {kind === "do" ? "Do" : "Don't"}
      </Typography>
      <div className="ad-safe" data-kind={kind} aria-hidden="true">
        <span className="ad-safe-zone" />
        <span className="ad-safe-line" />
        <span className="ad-safe-line" />
      </div>
      <Typography as="figcaption" textStyle="body-md-regular">
        {kind === "do" ? "Text sits inside the safe area, marked by the dashed line." : "Text runs over the edge, where it can be cropped or covered."}
      </Typography>
    </figure>
  );
}
