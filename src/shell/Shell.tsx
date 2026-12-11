import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import { Avatar } from "@acko/avatar";
import { Button } from "@acko/button";
import { Magnifier, Messages, Settings } from "@acko/icons";
import { Separator } from "@acko/separator";
import { Switch } from "@acko/switch";
import { TextInput } from "@acko/text-input";
import { Typography } from "@acko/typography";
import { go } from "../lib/router";
import { grouped, search, type Hit } from "../lib/search";
import { setState, signOut, useStore } from "../lib/store";
import { openPanel } from "../lib/ui";
import { A, Ic } from "../ui/basics";
import { NAV, holds, isCurrent, menuPath, type NavItem } from "./nav";

const LOGO_LIGHT = "https://pub-c050457d48794d5bb9ffc2b4649de2c1.r2.dev/ACKO%20logo%20horizontal%20Light%20BG.svg";
const LOGO_DARK = "https://pub-c050457d48794d5bb9ffc2b4649de2c1.r2.dev/ACKO%20logo%20horizontal%20Dark%20bg.svg";

/** ACKO logo + "Design". The right logo for the theme is picked in CSS. */
export function Brand({ link = true }: { link?: boolean }) {
  const inner = (
    <>
      <img className="ad-logo-light" src={LOGO_LIGHT} alt="" />
      <img className="ad-logo-dark" src={LOGO_DARK} alt="" />
      <span className="ad-brand-rule" aria-hidden="true" />
      <Typography as="span" textStyle="label-lg-medium">
        Design
      </Typography>
    </>
  );
  return link ? (
    <a className="ad-brand ad-focus" href="#home" aria-label="acko.design, Home">
      {inner}
    </a>
  ) : (
    <span className="ad-brand" role="img" aria-label="acko.design">
      {inner}
    </span>
  );
}

/** Close a pop-up on a click outside it, or on Escape. */
function useDismiss(ref: RefObject<HTMLElement | null>, open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [ref, open, close]);
}

/* ── Search ───────────────────────────────────────────────── */

function SearchBox() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  /** The option Enter opens. It starts on the first result; the row after the last result opens every result. */
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const q = query.trim();
  const groups = useMemo(() => grouped(search(q).slice(0, 7)), [q]);
  const flat = groups.flatMap((g) => g.hits);
  const shown = open && q !== "";
  const all = `search/${encodeURIComponent(q)}`;

  useDismiss(wrap, open, () => setOpen(false));

  // Ctrl or Cmd + K puts the cursor in the search box.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        document.getElementById("site-search")?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function choose(hit: Hit) {
    setOpen(false);
    setQuery("");
    setActive(0);
    if (hit.to === "talk") openPanel("chat");
    else go(hit.to);
  }

  function seeAll() {
    setOpen(false);
    setActive(0);
    go(all);
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown" && shown) {
      e.preventDefault();
      setActive((a) => Math.min(flat.length, a + 1));
    } else if (e.key === "ArrowUp" && shown) {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter") {
      if (!q) return;
      e.preventDefault();
      const hit = shown ? flat[active] : undefined;
      if (hit) choose(hit);
      else seeAll();
    }
  }

  return (
    <div className="ad-search" ref={wrap} role="search">
      <TextInput
        id="site-search"
        inputType="search"
        size="sm"
        aria-label="Search the site"
        placeholder="Search in your own words, e.g. button text"
        leftIcon={<Magnifier />}
        autoComplete="off"
        role="combobox"
        aria-expanded={shown}
        aria-controls="site-search-list"
        aria-autocomplete="list"
        aria-activedescendant={shown && flat.length > 0 ? `site-search-opt-${active}` : undefined}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          setActive(0);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
      />
      {shown && (
        <div className="ad-pop ad-search-pop" id="site-search-list" role="listbox" aria-label="Search results">
          {flat.length > 0 ? (
            <>
              {groups.map((group) => (
                <div key={group.group} className="ad-pop-group" role="group" aria-label={group.group}>
                  <Typography as="p" textStyle="label-sm-medium" className="ad-pop-label">
                    {group.group}
                  </Typography>
                  {group.hits.map((hit) => {
                    const at = flat.indexOf(hit);
                    return (
                      <a
                        key={hit.to}
                        id={`site-search-opt-${at}`}
                        role="option"
                        aria-selected={at === active}
                        data-active={at === active}
                        className="ad-opt"
                        href={`#${hit.to}`}
                        tabIndex={-1}
                        onClick={(e) => {
                          e.preventDefault();
                          choose(hit);
                        }}
                      >
                        <Typography as="span" textStyle="label-md-medium">
                          {hit.title}
                        </Typography>
                        <Typography as="span" textStyle="helper-sm-regular" color="secondary">
                          {hit.desc}
                        </Typography>
                      </a>
                    );
                  })}
                </div>
              ))}
              <a
                id={`site-search-opt-${flat.length}`}
                role="option"
                aria-selected={active === flat.length}
                data-active={active === flat.length}
                className="ad-opt ad-pop-all"
                href={`#${all}`}
                tabIndex={-1}
                onClick={(e) => {
                  e.preventDefault();
                  seeAll();
                }}
              >
                <Typography as="span" textStyle="label-md-medium">
                  See every result
                </Typography>
              </a>
              <Typography as="p" textStyle="helper-sm-regular" className="ad-pop-hint">
                Enter opens the highlighted result. Use the arrow keys to move.
              </Typography>
            </>
          ) : (
            <div className="flex flex-col gap-8 p-12">
              <NoResults query={q} onPick={() => setOpen(false)} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/** What to show when a search finds nothing: two likely pages and a person. */
export function NoResults({ query, onPick }: { query: string; onPick?: () => void }) {
  return (
    <>
      <Typography as="p" textStyle="label-md-medium">
        Nothing for “{query}” yet
      </Typography>
      <Typography as="p" textStyle="body-md-regular" color="secondary">
        Try{" "}
        <A to="check" onClick={onPick}>
          Check if it can ship
        </A>{" "}
        or{" "}
        <A to="components" onClick={onPick}>
          Components
        </A>
        , or{" "}
        <button
          type="button"
          className="ad-link acko-text-body-md-regular"
          onClick={() => {
            onPick?.();
            openPanel("chat");
          }}
        >
          ask a person
        </button>
        .
      </Typography>
    </>
  );
}

/* ── Account ──────────────────────────────────────────────── */

function Account() {
  const { user } = useStore();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useDismiss(ref, open, () => setOpen(false));
  if (!user) return null;
  const initial = user.name.charAt(0).toUpperCase();

  return (
    <div className="ad-anchor" ref={ref}>
      <button type="button" className="ad-avatar-btn" aria-expanded={open} aria-controls="account-panel" aria-label={`Your account: ${user.name}`} onClick={() => setOpen((o) => !o)}>
        <Avatar size={32} initials={initial} />
      </button>
      {open && (
        <div className="ad-pop ad-acct-pop" id="account-panel">
          <div className="p-12">
            <Avatar size={40} initials={initial} name={user.name} subtext={user.email} layout="horizontal" />
          </div>
          <Separator />
          <div className="flex flex-col gap-2 pt-8">
            <a className="ad-opt acko-text-label-md-medium" href="#profile" onClick={() => setOpen(false)}>
              Your profile
            </a>
            <button
              type="button"
              className="ad-opt acko-text-label-md-medium"
              onClick={() => {
                setOpen(false);
                signOut();
                go("home");
              }}
            >
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Header ───────────────────────────────────────────────── */

export function Header() {
  return (
    <header className="ad-header">
      <Brand />
      <SearchBox />
      <div className="ad-header-end">
        <Button variant="secondary" size="sm" iconLeft={<Messages />} onClick={() => openPanel("chat")}>
          Talk to design
        </Button>
        <Account />
      </div>
    </header>
  );
}

/* ── Side menu ────────────────────────────────────────────── */

function NavList({ items, path, top }: { items: NavItem[]; path: string; top?: boolean }) {
  return (
    <ul className="ad-nav">
      {items.map((item) => {
        if (item.heading) {
          return (
            <li key={item.to}>
              <Typography as="p" textStyle="label-sm-medium" className="ad-nav-cat">
                {item.label}
              </Typography>
            </li>
          );
        }
        const open = holds(item, path);
        const Icon = item.icon;
        return (
          <li key={item.to}>
            <a
              href={`#${item.to}`}
              className={top ? "acko-text-label-md-medium" : "acko-text-label-md-regular"}
              aria-current={isCurrent(item, path) ? "page" : undefined}
              data-open={open ? "true" : undefined}
              aria-expanded={item.children ? open : undefined}
            >
              {Icon && (
                <Ic>
                  <Icon />
                </Ic>
              )}
              {item.label}
            </a>
            {item.children && open && <NavList items={item.children} path={path} />}
          </li>
        );
      })}
    </ul>
  );
}

export function SideNav({ path }: { path: string }) {
  const { theme } = useStore();
  const scroller = useRef<HTMLDivElement>(null);
  const at = menuPath(path);

  // Keep the current item in view when the list is long (Components).
  useEffect(() => {
    scroller.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest" });
  }, [path]);

  return (
    <nav className="ad-side" aria-label="Site">
      <div className="ad-side-scroll" ref={scroller}>
        {NAV.map((group, i) => (
          <div key={group.label ?? i}>
            {group.label && (
              <Typography as="p" textStyle="label-sm-medium" className="ad-nav-label">
                {group.label}
              </Typography>
            )}
            <NavList items={group.items} path={at} top />
          </div>
        ))}
      </div>
      <div className="ad-side-foot">
        <Switch size="sm" label="Dark mode" checked={theme === "dark"} onCheckedChange={(on) => setState({ theme: on ? "dark" : "light" })} />
        <Button variant="ghost" size="xs" iconLeft={<Settings />} onClick={() => openPanel("proto")}>
          Prototype
        </Button>
      </div>
    </nav>
  );
}

/* ── Site footer (Home only): every page in one place ─────── */

const FOOT: { title: string; links: [string, string][] }[] = [
  {
    title: "Actions",
    links: [
      ["write", "Write copy"],
      ["image", "Create an image"],
      ["screen", "Build a screen with AI"],
      ["check", "Check if it can ship"],
    ],
  },
  {
    title: "Guidelines",
    links: [
      ["rule-copy", "Copy rules"],
      ["rule-image", "Image rules"],
      ["rule-ui", "UI rules"],
    ],
  },
  {
    title: "How we work",
    links: [
      ["setup", "Getting set up"],
      ["roles", "Designer roles"],
      ["workflows", "AI workflows"],
    ],
  },
  {
    title: "Design system",
    links: [
      ["foundations", "Foundations"],
      ["components", "Components"],
      ["finder", "Component finder"],
      ["version", "Check your version"],
      ["request", "Request a component"],
      ["handoff", "Handoff and design QA"],
      ["plugins", "Plugins"],
      ["changelog", "Changelog"],
    ],
  },
  {
    title: "Brand",
    links: [
      ["brand-guidelines", "Brand guidelines"],
      ["brand-kit", "Brand kit"],
    ],
  },
];

export function SiteFoot() {
  return (
    <div className="ad-sitefoot">
      <div className="ad-wrap flex flex-col gap-40">
        <nav id="all-pages" className="ad-foot-cols ad-section ad-focus" aria-label="All pages">
          {FOOT.map((col) => (
            <div key={col.title} className="flex flex-col gap-12">
              <Typography as="p" textStyle="label-md-semibold">
                {col.title}
              </Typography>
              <ul>
                {col.links.map(([to, label]) => (
                  <li key={to}>
                    <A to={to} className="acko-text-body-md-regular">
                      {label}
                    </A>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <Typography as="p" textStyle="display-2xl" className="ad-wordmark" aria-hidden="true">
          acko.design
        </Typography>
      </div>
    </div>
  );
}
