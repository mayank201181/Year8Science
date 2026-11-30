"use client";
// First-visit name card, the "Hi, <name>" greeting and the "Change name" control.
// Identical in every study app and hub; only the `app` prop (the repo name) differs.
import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { NAME_MAX, cleanName, consumeNameFragment, logVisit, readVisitorName, saveVisitorName, subscribeVisitorName, withVisitorName } from "@/lib/visitor";

// Gate state lives outside React so the header (greeting, "Change name") and the gate share it
// without a provider. `ready` turns true after mount, once the #name= fragment has been read.
interface GateUi {
  ready: boolean;
  changing: boolean;
}
const SERVER_UI: GateUi = { ready: false, changing: false };
let ui: GateUi = SERVER_UI;
const uiListeners = new Set<() => void>();
function setUi(patch: Partial<GateUi>) {
  ui = { ...ui, ...patch };
  for (const listener of [...uiListeners]) listener();
}
function subscribeUi(onChange: () => void) {
  uiListeners.add(onChange);
  return () => {
    uiListeners.delete(onChange);
  };
}
const getUi = () => ui;
const getServerUi = () => SERVER_UI;
const getServerName = () => null;

/** The visitor's first name (null on the server, during hydration and before one is given). */
export function useVisitorName(): string | null {
  return useSyncExternalStore(subscribeVisitorName, readVisitorName, getServerName);
}

/** Opens the name card again so the visitor can change their name. */
export function requestNameChange() {
  setUi({ changing: true });
}

function NameCard({ current, onDone, onCancel }: { current: string | null; onDone: () => void; onCancel?: () => void }) {
  const inputId = useId();
  const hintId = useId();
  const errorId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState(current ?? "");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!value.trim()) {
      setError("Please type your first name.");
      inputRef.current?.focus();
      return;
    }
    if (!cleanName(value) || !saveVisitorName(value)) {
      setError(`Use letters only (spaces, hyphens and apostrophes are fine), up to ${NAME_MAX} characters.`);
      inputRef.current?.focus();
      return;
    }
    onDone();
  };

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-sm rounded-2xl border border-line bg-surface p-6 text-left text-ink shadow-xl">
      <div className="text-4xl" aria-hidden>
        👋
      </div>
      <label htmlFor={inputId} className="mt-2 block text-xl font-black tracking-tight">
        What&apos;s your first name?
      </label>
      <p id={hintId} className="mt-1 text-sm text-ink-2">
        Just a first name, so the app can say hello. No password or email. Your first name and the pages you open are shared with the site owner.
      </p>
      <input
        ref={inputRef}
        id={inputId}
        name="first-name"
        type="text"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          if (error) setError(null);
        }}
        maxLength={NAME_MAX * 2}
        autoComplete="given-name"
        autoCapitalize="words"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="go"
        placeholder="e.g. Sam"
        aria-describedby={error ? `${hintId} ${errorId}` : hintId}
        aria-invalid={error ? true : undefined}
        className="mt-4 block w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-base text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
      />
      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-sm font-bold text-bad">
          {error}
        </p>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="submit" className="min-h-11 flex-1 rounded-xl bg-brand px-4 py-2.5 text-sm font-extrabold text-brand-ink hover:opacity-90">
          Continue
        </button>
        {onCancel ? (
          <button type="button" onClick={onCancel} className="min-h-11 rounded-xl border border-line bg-surface-2 px-4 py-2.5 text-sm font-bold text-ink hover:border-brand/40">
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}

/**
 * Shows the name card before anything else on a first visit, then renders the app.
 * `fallback` is shown on the server and until the browser has been checked for a name.
 */
export function NameGate({ app, fallback = null, children }: { app: string; fallback?: ReactNode; children: ReactNode }) {
  const { ready, changing } = useSyncExternalStore(subscribeUi, getUi, getServerUi);
  const name = useVisitorName();

  // After mount: take a name carried over from a hub (#name=...), then show the gate or the app.
  useEffect(() => {
    consumeNameFragment();
    setUi({ ready: true });
  }, []);

  useEffect(() => {
    if (ready && name) logVisit(name, app);
  }, [ready, name, app]);

  // Links to other study apps (*.vercel.app) carry the name along so it is not asked again there.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const link = target?.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const plain = link.dataset.plainHref ?? link.getAttribute("href");
      if (!plain) return;
      const next = withVisitorName(plain, readVisitorName());
      if (next !== plain) link.dataset.plainHref = plain;
      if (link.getAttribute("href") !== next) link.setAttribute("href", next);
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  useEffect(() => {
    if (!changing) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setUi({ changing: false });
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [changing]);

  if (!ready) return <>{fallback}</>;
  if (!name) {
    return (
      <main className="flex min-h-[80dvh] items-center justify-center px-4 py-10">
        <NameCard current={null} onDone={() => setUi({ changing: false })} />
      </main>
    );
  }
  return (
    <>
      {children}
      {changing ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Change name"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setUi({ changing: false });
          }}
        >
          <NameCard current={name} onDone={() => setUi({ changing: false })} onCancel={() => setUi({ changing: false })} />
        </div>
      ) : null}
    </>
  );
}

/**
 * "Hi, <name>" for the top-left of the header; long names are cut with an ellipsis.
 * Pass `name` to greet a signed-in learner instead of the device's visitor name.
 * With `changeable`, tapping the greeting opens the name card.
 */
export function VisitorGreeting({ name, changeable = false, className = "" }: { name?: string | null; changeable?: boolean; className?: string }) {
  const visitor = useVisitorName();
  const shown = name ?? visitor;
  if (!shown) return null;
  const cls = `min-w-0 truncate text-left font-bold ${className}`;
  if (!changeable) {
    return (
      <span className={cls} title={`Hi, ${shown}`}>
        Hi, {shown}
      </span>
    );
  }
  return (
    <button type="button" onClick={requestNameChange} className={`${cls} hover:underline`} title="Change name" aria-label={`Hi, ${shown}. Change name`}>
      Hi, {shown}
    </button>
  );
}

/** Small "Change name" link to sit next to the greeting or in a menu. */
export function ChangeNameLink({ className = "", children }: { className?: string; children?: ReactNode }) {
  return (
    <button type="button" onClick={requestNameChange} className={className || "shrink-0 text-xs font-bold text-brand underline-offset-2 hover:underline"}>
      {children ?? "Change name"}
    </button>
  );
}
