import { useEffect, useState, type ReactNode } from "react";
import { Breadcrumb } from "@acko/breadcrumb";
import { Typography } from "@acko/typography";
import { jumpTo } from "../lib/router";
import { changesFor } from "../lib/site";
import { Section, cx } from "./basics";

export interface TocItem {
  id: string;
  label: string;
  level?: 2 | 3;
}

export interface Crumb {
  label: string;
  to?: string;
}

/** "On this page": follows the scroll position and jumps on click. */
export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const key = items.map((i) => i.id).join("|");

  useEffect(() => {
    const ids = key.split("|").filter(Boolean);
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = ids[0] ?? "";
      let best = -Infinity;
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        // The lowest section above the line wins. Two that sit side by side share a top: the first keeps the mark.
        if (top !== undefined && top <= 140 && top > best) {
          best = top;
          current = id;
        }
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [key]);

  if (items.length < 2) return null;
  return (
    <nav className="ad-toc" aria-label="On this page">
      <Typography as="p" textStyle="label-sm-semibold" className="pb-4">
        On this page
      </Typography>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          data-level={item.level ?? 2}
          aria-current={active === item.id ? "true" : undefined}
          className="acko-text-body-md-regular"
          onClick={() => jumpTo(item.id)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}

/* ── Steps that each carry their own link or button ───────── */

export interface ActionStep {
  title: ReactNode;
  note?: ReactNode;
  /** The link or button that does this step. */
  action?: ReactNode;
}

/** `side` puts each step's link at the right end of its row, so the links line up to scan and click. */
export function ActionSteps({ items, side = false }: { items: ActionStep[]; side?: boolean }) {
  return (
    <ol className="ad-steps" data-side={side || undefined}>
      {items.map((item, i) => (
        <li key={i}>
          <Typography as="span" textStyle="label-md-semibold" className="ad-step-num" aria-hidden="true">
            {i + 1}
          </Typography>
          <div className={side ? "flex min-w-0 grow items-center justify-between gap-24 pt-2" : "flex min-w-0 flex-col items-start gap-8 pt-2"}>
            <div className="flex min-w-0 flex-col gap-2">
              <Typography textStyle="body-lg-regular">{item.title}</Typography>
              {item.note && (
                <Typography textStyle="body-md-regular" color="secondary">
                  {item.note}
                </Typography>
              )}
            </div>
            {side && item.action ? <div className="flex-none">{item.action}</div> : item.action}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ── "What changed", on the page that changed ─────────────── */

/** The page's own dated changes, from the shared list in lib/site. The section id is `changes`,
    so `{page}/changes` can open the page at it. Renders nothing when the page has no entries. */
export function WhatChanged({ page, children }: { page: string; children?: ReactNode }) {
  const items = changesFor(page);
  if (!items.length) return null;
  return (
    <Section id="changes" title="What changed">
      <Typography as="ul" textStyle="body-lg-regular" className="ad-list">
        {items.map((change) => (
          <li key={change.text}>
            <Typography as="span" textStyle="body-lg-regular" color="secondary">
              {change.date} ·{" "}
            </Typography>
            {change.text}
          </li>
        ))}
      </Typography>
      {children}
    </Section>
  );
}

/** The one page template. With `toc` it is an article page; without, a task page. */
export function Page({
  title,
  lead,
  crumbs,
  meta,
  actions,
  aside,
  sub,
  toc,
  children,
}: {
  title: string;
  lead?: ReactNode;
  crumbs?: Crumb[];
  /** Small facts under the lead: owner chip, draft chip. */
  meta?: ReactNode;
  actions?: ReactNode;
  /** Sits to the right of the title, e.g. a preview. */
  aside?: ReactNode;
  /** A bar that sticks under the header, e.g. tabs. */
  sub?: ReactNode;
  toc?: TocItem[];
  /** undefined = no footer line; null = "Owner not named yet". */
  owner?: string | null;
  updated?: string;
  children: ReactNode;
  /** Skip the owner footer (sign-in, search results). */
  bare?: boolean;
}) {
  return (
    <article className="ad-enter flex grow flex-col">
      <header className="ad-hero">
        <div className="ad-wrap flex items-start justify-between gap-32">
          <div className="flex min-w-0 flex-col gap-12">
            {crumbs && <Breadcrumb size="sm" items={crumbs.map((c) => ({ label: c.label, href: c.to ? `#${c.to}` : undefined }))} />}
            <Typography as="h1" textStyle="display-md">
              {title}
            </Typography>
            {lead && (
              <Typography as="p" textStyle="body-lg-regular" color="secondary" className="ad-prose">
                {lead}
              </Typography>
            )}
            {meta && <div className="flex flex-wrap items-center gap-8">{meta}</div>}
            {actions && <div className="flex flex-wrap items-start gap-12 pt-4">{actions}</div>}
          </div>
          {aside}
        </div>
      </header>
      {sub && (
        <div className="ad-subbar">
          <div className="ad-wrap">{sub}</div>
        </div>
      )}
      <div className="ad-body">
        <div className={cx("ad-wrap", toc && "ad-with-toc")}>
          <div className="flex min-w-0 flex-col gap-48">{children}</div>
          {toc && <Toc items={toc} />}
        </div>
      </div>
    </article>
  );
}
