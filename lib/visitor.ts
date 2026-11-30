// ---------------------------------------------------------------------------
// Visitor first name (shared by every study app and hub).
//
// The name is asked once per device, kept in localStorage["studyhub.name"] on
// this origin, and carried from a hub to a subject app in the link fragment
// (#name=...), which is removed from the address bar as soon as it is read.
// It is a greeting, not an identity: no password, no account, nothing secret.
// ---------------------------------------------------------------------------

export const VISITOR_KEY = "studyhub.name";
export const NAME_MAX = 24;

/** Where visits are reported. Empty string = visit logging is off. */
export const VISIT_LOG_URL: string = "https://year12chemistry.vercel.app/api/visit";
const VISIT_FLAG = "studyhub.visit";

// Letters and combining marks of any script, then letters, spaces, hyphens and apostrophes.
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M} '’-]*$/u;

/** Trimmed, single-spaced name if it is acceptable, otherwise null. */
export function cleanName(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const name = raw.normalize("NFC").replace(/\s+/g, " ").trim();
  const length = Array.from(name).length;
  if (length < 1 || length > NAME_MAX) return null;
  return NAME_RE.test(name) ? name : null;
}

export function isValidName(raw: unknown): boolean {
  return cleanName(raw) !== null;
}

// Used for this visit when the browser blocks storage.
let memoryName: string | null = null;
const listeners = new Set<() => void>();

export function readVisitorName(): string | null {
  try {
    const stored = cleanName(window.localStorage.getItem(VISITOR_KEY));
    if (stored) return stored;
  } catch {
    /* storage blocked: fall back to the in-memory name */
  }
  return memoryName;
}

/** Saves the name (returns the cleaned name, or null if it is not acceptable). */
export function saveVisitorName(raw: unknown): string | null {
  const name = cleanName(raw);
  if (!name) return null;
  memoryName = name;
  try {
    window.localStorage.setItem(VISITOR_KEY, name);
  } catch {
    /* storage blocked or full: the in-memory name lasts for this visit */
  }
  for (const listener of [...listeners]) listener();
  return name;
}

/** Calls back whenever the name changes (here or in another tab). */
export function subscribeVisitorName(onChange: () => void): () => void {
  listeners.add(onChange);
  const onStorage = (e: StorageEvent) => {
    if (!e.key || e.key === VISITOR_KEY) onChange();
  };
  if (typeof window !== "undefined") window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    if (typeof window !== "undefined") window.removeEventListener("storage", onStorage);
  };
}

/**
 * Pure part of the carry-over: finds `name=` in a URL fragment ("#name=Maya",
 * "#name=Maya&tab=2", "#section&name=Maya"). `rest` is the fragment without it.
 */
export function parseNameFragment(hash: string): { found: boolean; name: string | null; rest: string } {
  const body = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!body) return { found: false, name: null, rest: "" };
  const parts = body.split("&");
  const index = parts.findIndex((part) => part.startsWith("name="));
  if (index < 0) return { found: false, name: null, rest: body };
  let name: string | null = null;
  try {
    name = cleanName(decodeURIComponent(parts[index].slice(5).replace(/\+/g, " ")));
  } catch {
    name = null;
  }
  parts.splice(index, 1);
  return { found: true, name, rest: parts.join("&") };
}

/**
 * Reads `#name=` from the page address, removes it from the address bar and
 * stores it when no name is stored yet (a stored name always wins).
 * Returns the visitor name after that, or null if there is none.
 */
export function consumeNameFragment(): string | null {
  if (typeof window === "undefined") return null;
  let parsed: ReturnType<typeof parseNameFragment>;
  try {
    parsed = parseNameFragment(window.location.hash);
  } catch {
    return readVisitorName();
  }
  if (!parsed.found) return readVisitorName();
  try {
    const { pathname, search } = window.location;
    window.history.replaceState(window.history.state, "", pathname + search + (parsed.rest ? `#${parsed.rest}` : ""));
  } catch {
    /* history unavailable: the name is still used */
  }
  const existing = readVisitorName();
  if (existing) return existing;
  return parsed.name ? saveVisitorName(parsed.name) : null;
}

/**
 * Adds `#name=` to a link to another study app (any *.vercel.app host) so the
 * visitor is not asked again there. Links that already have a fragment, and
 * links to anywhere else, are returned unchanged.
 */
export function withVisitorName(href: string, name: string | null): string {
  const clean = cleanName(name);
  if (!clean) return href;
  try {
    const url = new URL(href);
    if (url.protocol !== "https:") return href;
    if (!url.hostname.toLowerCase().endsWith(".vercel.app")) return href;
    if (url.hash || href.includes("#")) return href;
    return `${href}#name=${encodeURIComponent(clean)}`;
  } catch {
    return href;
  }
}

let visitLogged = false;

/** Reports one visit per browser session. Does nothing while VISIT_LOG_URL is empty. */
export function logVisit(name: string, app: string): void {
  if (!VISIT_LOG_URL || visitLogged) return;
  visitLogged = true;
  try {
    if (window.sessionStorage.getItem(VISIT_FLAG)) return;
    window.sessionStorage.setItem(VISIT_FLAG, "1");
  } catch {
    /* session storage blocked: the in-memory flag covers this page load */
  }
  try {
    navigator.sendBeacon(VISIT_LOG_URL, JSON.stringify({ name, app, ts: Date.now() }));
  } catch {
    /* logging must never break the app */
  }
}
