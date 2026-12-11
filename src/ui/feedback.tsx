import { useSyncExternalStore, type ReactNode } from "react";
import { Button } from "@acko/button";
import { Clipboard, Tick } from "@acko/icons";
import { Ic } from "./basics";

/* ── Toast (built here: the installed packages have no toast).
   One short line that confirms something happened. ─────────── */

interface ToastItem {
  id: number;
  text: string;
}

let toasts: ToastItem[] = [];
let nextId = 1;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((fn) => fn());
}

export function toast(text: string): void {
  const id = nextId++;
  toasts = [...toasts.slice(-2), { id, text }];
  emit();
  window.setTimeout(() => {
    toasts = toasts.filter((t) => t.id !== id);
    emit();
  }, 2600);
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function Toaster() {
  const items = useSyncExternalStore(
    subscribe,
    () => toasts,
    () => toasts,
  );
  return (
    <div className="ad-toasts" role="status" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} className="ad-toast acko-text-label-md-medium">
          <Ic>
            <Tick />
          </Ic>
          {t.text}
        </div>
      ))}
    </div>
  );
}

/* ── Copy ─────────────────────────────────────────────────── */

export async function copyText(text: string, what = "Copied"): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    toast(what);
  } catch {
    toast("Couldn't copy here. Select the text and copy it.");
  }
}

export function CopyButton({ text, label = "Copy", done = "Copied", className }: { text: string; label?: string; done?: string; className?: string }) {
  return (
    <span className={className}>
      <Button
        variant="ghost"
        size="xs"
        iconLeft={<Clipboard />}
        onClick={() => {
          void copyText(text, done);
        }}
      >
        {label}
      </Button>
    </span>
  );
}

/* ── Code block with light colouring ──────────────────────── */

const TOKEN = /(\/\/[^\n]*|\{\/\*[\s\S]*?\*\/\})|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`[^`]*`)|(<\/?[A-Za-z][\w.]*|\/?>)|\b(import|from|export|const|return|function|true|false|null|npm|npx)\b/g;

function tint(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of code.matchAll(TOKEN)) {
    const at = m.index ?? 0;
    if (at > last) out.push(code.slice(last, at));
    const cls = m[1] ? "t-com" : m[2] ? "t-str" : m[3] ? "t-tag" : "t-key";
    out.push(
      <span key={key++} className={cls}>
        {m[0]}
      </span>,
    );
    last = at + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

/** `plain` is for prompts and instructions people paste into an AI tool: ordinary text that wraps,
    with no code colouring, so no line is cut off. Code keeps its line breaks and scrolls sideways. */
export function CodeBlock({ code, solo = true, copyLabel = "Copy", label = "Code", plain = false }: { code: string; solo?: boolean; copyLabel?: string; label?: string; plain?: boolean }) {
  return (
    <div className="ad-codewrap" data-solo={solo}>
      <pre className="ad-code" data-plain={plain || undefined} role={plain ? "group" : undefined} tabIndex={plain ? undefined : 0} aria-label={label}>
        <code>{plain ? code : tint(code)}</code>
      </pre>
      <CopyButton text={code} label={copyLabel} done={plain ? "Text copied" : "Code copied"} className="ad-code-copy" />
    </div>
  );
}
