import { useRef, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "./basics";

/* Tabs (built here: the installed packages have no tabs component).
   Styled with Umbrella's tabs tokens (--tabsItemText, --tabsIndicator …). */

export interface TabItem {
  id: string;
  label: string;
}

export function Tabs({
  items,
  value,
  onChange,
  label,
  idBase,
  className,
}: {
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  /** What the tabs switch between, for screen readers. */
  label: string;
  /** Prefix that links each tab to its panel: tab = `${idBase}-tab-${id}`, panel = `${idBase}-panel-${id}`. */
  idBase: string;
  className?: string;
}) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const at = items.findIndex((t) => t.id === value);
    let next = at;
    if (e.key === "ArrowRight") next = (at + 1) % items.length;
    else if (e.key === "ArrowLeft") next = (at - 1 + items.length) % items.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    else return;
    e.preventDefault();
    onChange(items[next].id);
    refs.current[items[next].id]?.focus();
  }

  return (
    <div role="tablist" aria-label={label} className={cx("ad-tabs", className)} onKeyDown={onKeyDown}>
      {items.map((t) => (
        <button
          key={t.id}
          ref={(el) => {
            refs.current[t.id] = el;
          }}
          type="button"
          role="tab"
          id={`${idBase}-tab-${t.id}`}
          aria-selected={t.id === value}
          aria-controls={`${idBase}-panel-${t.id}`}
          tabIndex={t.id === value ? 0 : -1}
          className="ad-tab acko-text-label-md-medium"
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function TabPanel({ idBase, id, children, className }: { idBase: string; id: string; children: ReactNode; className?: string }) {
  return (
    <div role="tabpanel" id={`${idBase}-panel-${id}`} aria-labelledby={`${idBase}-tab-${id}`} className={className}>
      {children}
    </div>
  );
}
