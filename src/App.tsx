import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { Button } from "@acko/button";
import { go, jumpTo, useRoute, type Route } from "./lib/router";
import { useStore } from "./lib/store";
import { openPanel } from "./lib/ui";
import { BrandSoon } from "./pages/Brand";
import { Check } from "./pages/Check";
import { Components } from "./pages/Components";
import { DsHome, Finder } from "./pages/DsHome";
import { Changelog, Handoff, Plugins, RequestComponent, Version } from "./pages/DsPages";
import { Foundations } from "./pages/Foundations";
import { Home } from "./pages/Home";
import { HowHome, Roles, Setup, Workflows } from "./pages/How";
import { Profile, SearchResults } from "./pages/Profile";
import { RulePage, RulesHome } from "./pages/Rules";
import { Screen } from "./pages/Screen";
import { Onboarding, SignIn } from "./pages/SignIn";
import { Sitemap } from "./pages/Sitemap";
import { CreateImage, ToolStandIn, WriteCopy } from "./pages/Tools";
import { ChatPanel, ProtoPanel } from "./shell/Panels";
import { Header, SideNav, SiteFoot } from "./shell/Shell";
import { Toaster } from "./ui/feedback";
import { Page } from "./ui/page";

function NotFound({ path }: { path: string }) {
  return (
    <Page title="This page doesn't exist" lead={`Nothing lives at “${path}”. It may have moved.`} owner="Ramnan" updated="11 Dec 2026">
      <div className="flex flex-wrap gap-12">
        <Button size="sm" onClick={() => go("home")}>
          Go to Home
        </Button>
        <Button variant="secondary" size="sm" onClick={() => go("home/all-pages")}>
          See every page
        </Button>
        <Button variant="secondary" size="sm" onClick={() => openPanel("chat")}>
          Ask a person
        </Button>
      </div>
    </Page>
  );
}

function view(route: Route): ReactNode {
  const [a, b] = route.rest;
  switch (route.page) {
    case "home":
      return <Home />;
    case "write":
      return <WriteCopy />;
    case "image":
      return <CreateImage />;
    case "screen":
      return <Screen />;
    case "check":
      return <Check kind={a} />;
    case "rules":
      return <RulesHome />;
    case "rule-copy":
      return <RulePage id="copy" section={a} />;
    case "rule-image":
      return <RulePage id="image" section={a} />;
    case "rule-ui":
      return <RulePage id="ui" section={a} />;
    case "how":
      return <HowHome />;
    case "setup":
      return <Setup />;
    case "roles":
      return <Roles />;
    case "workflows":
      return <Workflows />;
    case "ds":
      return <DsHome />;
    case "foundations":
      return <Foundations page={a} />;
    case "components":
      return <Components slug={a} tab={b} />;
    case "finder":
      return <Finder initial={route.rest.join("/")} />;
    case "version":
      return <Version />;
    case "request":
      return <RequestComponent />;
    case "handoff":
      return <Handoff />;
    case "plugins":
      return <Plugins />;
    case "changelog":
      return <Changelog />;
    /* Brand is being built: every Brand address shows "Under construction". The pages are kept in pages/Brand. */
    case "brand":
    case "brand-guidelines":
    case "brand-kit":
      return <BrandSoon />;
    case "profile":
      return <Profile />;
    case "sitemap":
      return <Sitemap />;
    case "search":
      return <SearchResults query={route.rest.join("/")} />;
    case "tool":
      return <ToolStandIn />;
    default:
      return <NotFound path={route.path} />;
  }
}

/** Pages whose address can name one of their sections after a slash, e.g. `screen/check`,
    `changelog/c-drawer`, `brand-guidelines/changes`, `home/all-pages`. The app scrolls to it. */
const SECTIONED = new Set(["home", "screen", "changelog", "brand-guidelines"]);

/** What counts as "the same page": tabs and sections inside a page don't reset the scroll. */
function pageKey(route: Route): string {
  if (route.page === "components") return `components/${route.rest[0] ?? ""}`;
  if (route.page === "check" || route.page === "finder" || route.page.startsWith("rule-") || SECTIONED.has(route.page)) return route.page;
  return route.path;
}

/** Old addresses that moved. */
const MOVED: Record<string, string> = { comp: "finder", signin: "home", "start-1": "home", "start-2": "home" };

export default function App() {
  const { user, flow, done, theme } = useStore();
  const route = useRoute();
  const main = useRef<HTMLElement>(null);
  const key = pageKey(route);
  const first = useRef(true);
  const signedIn = !!user && (flow === "1" || done);

  // Theme: one attribute on <html>. Transitions are paused for the switch so nothing flickers.
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.add("no-transitions");
    root.dataset.theme = theme;
    const frame = requestAnimationFrame(() => root.classList.remove("no-transitions"));
    return () => cancelAnimationFrame(frame);
  }, [theme]);

  // Addresses that moved, and "talk", which opens the chat panel.
  useEffect(() => {
    if (!signedIn) return;
    if (route.page === "talk") {
      openPanel("chat");
      window.history.replaceState(null, "", "#home");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    } else if (MOVED[route.page]) {
      window.history.replaceState(null, "", `#${MOVED[route.page]}`);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  }, [route.page, signedIn]);

  // A new page starts at the top, with keyboard focus on the content.
  // A layout effect, so it runs before a page's own jump to one of its sections.
  useLayoutEffect(() => {
    if (!signedIn) return;
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [key, signedIn]);

  // "screen/setup" style addresses jump to a section.
  useEffect(() => {
    if (signedIn && SECTIONED.has(route.page) && route.rest[0]) jumpTo(route.rest[0]);
  }, [route.page, route.rest, signedIn]);

  // The tab title follows the page title.
  useEffect(() => {
    if (!signedIn) return;
    const title = main.current?.querySelector("h1")?.textContent;
    document.title = title && route.page !== "home" ? `${title} · acko.design` : "acko.design";
  }, [route.path, route.page, signedIn]);

  if (!user) return <SignIn />;
  if (flow === "2" && !done) return <Onboarding />;

  return (
    <>
      <button type="button" className="ad-skip acko-text-label-md-medium" onClick={() => main.current?.focus()}>
        Skip to content
      </button>
      <Header />
      <SideNav path={route.path} />
      <main id="main" className="ad-main" tabIndex={-1} ref={main}>
        <div key={key} className="flex grow flex-col">
          {view(route)}
        </div>
        {route.page === "home" && <SiteFoot />}
      </main>
      <ChatPanel />
      <ProtoPanel />
      <Toaster />
    </>
  );
}
