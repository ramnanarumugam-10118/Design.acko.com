import type { ReactNode } from "react";
import { cx } from "./basics";

/* Table (built here on the official .acko-table* classes that @acko/css ships;
   the installed packages have no table component). */

export function DataTable({
  head,
  rows,
  caption,
  hoverable,
  className,
}: {
  head: ReactNode[];
  rows: ReactNode[][];
  /** Read out before the table; shown under it. */
  caption?: ReactNode;
  hoverable?: boolean;
  className?: string;
}) {
  return (
    <div className={cx("acko-table-wrapper", className)}>
      <table className={cx("acko-table", hoverable && "acko-table-hoverable")}>
        {caption && <caption className="acko-table-caption acko-text-helper-sm-regular">{caption}</caption>}
        <thead>
          <tr className="acko-table-row">
            {head.map((h, i) => (
              <th key={i} scope="col" className="acko-table-head acko-text-label-sm-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="acko-table-body">
          {rows.map((row, r) => (
            <tr key={r} className="acko-table-row">
              {row.map((cell, c) => (
                <td key={c} className="acko-table-cell acko-text-body-md-regular">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
