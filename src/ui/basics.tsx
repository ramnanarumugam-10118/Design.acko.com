import { useState, type ComponentType, type ElementType, type ReactNode } from "react";
import { Badge } from "@acko/badge";
import { Button } from "@acko/button";
import { Card } from "@acko/card";
import { ArrowRight, Close, Tick } from "@acko/icons";
import { Typography } from "@acko/typography";
import type { TextStyle } from "@acko/typography";

export function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

/* ── Icon wrapper: the only way an icon gets a size ───────── */

/** An icon from @acko/icons, passed around as a value. The package types its icons loosely
    (as the svg import they come from); at run time each one is a component. */
export type IconType = ComponentType | string;

const ICON_SIZE = { 16: "size-16", 24: "size-24", 32: "size-32" } as const;

export function Ic({ children, size = 16, className }: { children: ReactNode; size?: 16 | 24 | 32; className?: string }) {
  return (
    <span className={cx("inline-flex shrink-0 [&_svg]:size-full", ICON_SIZE[size], className)} aria-hidden="true">
      {children}
    </span>
  );
}

/* ── Links ────────────────────────────────────────────────── */

export function A({ to, children, className, onClick }: { to: string; children: ReactNode; className?: string; onClick?: () => void }) {
  return (
    <a href={`#${to}`} className={cx("ad-link", className)} onClick={onClick}>
      {children}
    </a>
  );
}

/** A link that reads as a call to action: label + arrow. */
export function Go({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a href={`#${to}`} className="ad-link ad-cta acko-text-label-md-medium">
      {children}
      <Ic>
        <ArrowRight />
      </Ic>
    </a>
  );
}

/* ── Card parts.
   @acko/card 4.0.3 exports only <Card>; the parts below sit on the official
   .acko-card__* classes that @acko/css ships. ─────────────── */

/** `roomy` gives a form or a long card more air: 24px padding and gaps instead of the card's 16 / 12. */
export function CardBody({ children, className, roomy }: { children: ReactNode; className?: string; roomy?: boolean }) {
  return <div className={cx("acko-card__body", roomy && "ad-card-roomy", className)}>{children}</div>;
}

export function CardTitle({ children, as = "h3", textStyle = "heading-lg" }: { children: ReactNode; as?: ElementType; textStyle?: TextStyle }) {
  return (
    <Typography as={as} textStyle={textStyle} className="acko-card__title">
      {children}
    </Typography>
  );
}

export function CardAction({ children, stretched, className }: { children: ReactNode; stretched?: boolean; className?: string }) {
  return <div className={cx("acko-card__action", stretched && "acko-card__action--stretched", className)}>{children}</div>;
}

export function CardMedia({ children, inset }: { children: ReactNode; inset?: boolean }) {
  return (
    <div className={inset ? "acko-card__media--inset" : "acko-card__media--bleed"}>
      <div className="acko-card__media-frame">{children}</div>
    </div>
  );
}

/** A whole-card link: title and one line of help. The title is the link and it covers the card.
    Pass `cta` only when the card needs its own action line, e.g. a part that opens another page. */
export function LinkCard({
  to,
  title,
  desc,
  media,
  icon,
  tag,
  cta,
  as = "h3",
}: {
  to: string;
  title: string;
  desc?: ReactNode;
  media?: ReactNode;
  icon?: ReactNode;
  tag?: ReactNode;
  cta?: string;
  as?: ElementType;
}) {
  return (
    <Card variant="primary" className="ad-linkcard flex h-full flex-col">
      {media && (
        <CardMedia>
          <div className="ad-thumb">
            {media}
            {tag && <span className="ad-thumb-tag">{tag}</span>}
          </div>
        </CardMedia>
      )}
      <CardBody className="grow">
        {icon && (
          <span className="ad-icon-tile">
            <Ic size={24}>{icon}</Ic>
          </span>
        )}
        {!media && tag}
        <div className="flex flex-col gap-4">
          <CardTitle as={as}>
            {cta ? (
              title
            ) : (
              <a href={`#${to}`} className="ad-card-link">
                {title}
              </a>
            )}
          </CardTitle>
          {desc && (
            <Typography textStyle="body-md-regular" color="secondary">
              {desc}
            </Typography>
          )}
        </div>
        {cta && (
          <CardAction stretched className="mt-auto">
            <a href={`#${to}`} className="ad-link ad-cta acko-text-label-md-medium">
              {cta}
              <span className="sr-only">: {title}</span>
              <Ic>
                <ArrowRight />
              </Ic>
            </a>
          </CardAction>
        )}
      </CardBody>
    </Card>
  );
}

/* ── Text helpers ─────────────────────────────────────────── */

export function P({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Typography as="p" textStyle="body-lg-regular" className={cx("ad-prose", className)}>
      {children}
    </Typography>
  );
}

export function Small({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Typography as="p" textStyle="body-md-regular" color="secondary" className={cx("ad-prose", className)}>
      {children}
    </Typography>
  );
}

export function Code({ children }: { children: ReactNode }) {
  return <code className="ad-code-inline">{children}</code>;
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="ad-list acko-text-body-lg-regular">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

/** A titled part of a page. The id is what "On this page" jumps to. */
export function Section({
  id,
  title,
  lead,
  children,
  level = 2,
  aside,
}: {
  id: string;
  title: string;
  lead?: ReactNode;
  children: ReactNode;
  level?: 2 | 3;
  aside?: ReactNode;
}) {
  return (
    <section id={id} className="ad-section flex flex-col gap-16" aria-labelledby={`${id}-title`}>
      <div className="flex items-end justify-between gap-16">
        <div className="flex flex-col gap-4">
          <Typography as={level === 2 ? "h2" : "h3"} textStyle={level === 2 ? "heading-xl" : "heading-lg"} id={`${id}-title`}>
            {title}
          </Typography>
          {lead && (
            <Typography as="p" textStyle="body-lg-regular" color="secondary" className="ad-prose">
              {lead}
            </Typography>
          )}
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}

/* ── Stand-ins: buttons that would leave the prototype ────── */

export function StandIn({
  label,
  does,
  variant = "secondary",
  size = "sm",
}: {
  label: string;
  /** What the real button would do, e.g. "Opens the design help channel in Slack." */
  does: string;
  /** `link` is a text button with an arrow: the type used for the action under a step. */
  variant?: "primary" | "secondary" | "ghost" | "link";
  size?: "xs" | "sm" | "md";
}) {
  const [shown, setShown] = useState(false);
  return (
    <span className="inline-flex flex-col items-start gap-6">
      <Button variant={variant} size={size} iconRight={variant === "link" ? <ArrowRight /> : undefined} aria-expanded={shown} onClick={() => setShown((s) => !s)}>
        {label}
      </Button>
      {shown && (
        <Typography as="span" textStyle="helper-sm-regular" color="secondary" role="status">
          Stand-in: {does}
        </Typography>
      )}
    </span>
  );
}

/* ── Do and don't ─────────────────────────────────────────── */

/** A two-column table: what to do on the left, what not to do on the right, one pair per row. */
export function DoDont({ pairs }: { pairs: [ReactNode, ReactNode][] }) {
  return (
    <div className="acko-table-wrapper">
      <table className="acko-table ad-dodont">
        <thead>
          <tr className="acko-table-row">
            <th scope="col" className="acko-table-head acko-text-label-sm-semibold">
              <span className="ad-do-mark ad-cta">
                <Ic>
                  <Tick />
                </Ic>
                Do
              </span>
            </th>
            <th scope="col" className="acko-table-head acko-text-label-sm-semibold">
              <span className="ad-dont-mark ad-cta">
                <Ic>
                  <Close />
                </Ic>
                Don't
              </span>
            </th>
          </tr>
        </thead>
        <tbody className="acko-table-body">
          {pairs.map(([good, bad], i) => (
            <tr key={i} className="acko-table-row">
              <td className="acko-table-cell acko-text-body-md-regular">{good}</td>
              <td className="acko-table-cell acko-text-body-md-regular">{bad}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── Numbered steps ───────────────────────────────────────── */

export function Steps({ items }: { items: { title: ReactNode; note?: ReactNode }[] }) {
  return (
    <ol className="ad-steps">
      {items.map((item, i) => (
        <li key={i}>
          <span className="ad-step-num acko-text-label-md-semibold" aria-hidden="true">
            {i + 1}
          </span>
          <div className="flex flex-col gap-2 pt-2">
            <Typography textStyle="body-lg-regular">{item.title}</Typography>
            {item.note && (
              <Typography textStyle="body-md-regular" color="secondary">
                {item.note}
              </Typography>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ── Two short lists side by side ("on your own" / "bring in…") ─ */

interface ListCol {
  title: string;
  tone: "green" | "blue";
  items: ReactNode[];
  note?: ReactNode;
}

export function TwoLists({ left, right }: { left: ListCol; right: ListCol }) {
  return (
    <div className="grid grid-cols-2 gap-16">
      {[left, right].map((col) => (
        <Card key={col.title} variant="secondary" className="h-full">
          <CardBody>
            <Badge variant="solid" color={col.tone} size="md">
              {col.title}
            </Badge>
            <ul className="ad-list acko-text-body-md-regular">
              {col.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            {col.note && (
              <Typography textStyle="helper-sm-regular" color="secondary">
                {col.note}
              </Typography>
            )}
          </CardBody>
        </Card>
      ))}
    </div>
  );
}
