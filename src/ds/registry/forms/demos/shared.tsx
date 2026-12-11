import type { ReactNode } from "react";
import { cx } from "../../../../ui/basics";

/* Shared by the live pieces of the form pages. This file exports components only. */

/**
 * Holds fields at a comfortable width in the middle of a preview canvas.
 * Fields fill whatever holds them, so without this they would stretch edge to edge.
 * The auto margin keeps the column centred when the canvas stretches its children (fill).
 * `top` keeps it at the top of the canvas instead, for a field that opens a list below itself.
 */
export function FieldColumn({ children, tight, top }: { children: ReactNode; tight?: boolean; top?: boolean }) {
  return <div className={cx("flex w-full max-w-400 flex-col", top ? "mx-auto mb-auto" : "m-auto", tight ? "gap-8" : "gap-16")}>{children}</div>;
}
