/**
 * Server-side spam heuristics for /api/contact.
 * Honeypot (_gotcha) stays in the route. Turnstile is prepared server-side only —
 * OFF unless enabled; do not flip on until a client widget + Colton-approved keys exist.
 */

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "guerrillamail.com",
  "guerrillamail.org",
  "sharklasers.com",
  "tempmail.com",
  "temp-mail.org",
  "10minutemail.com",
  "yopmail.com",
  "trashmail.com",
  "discard.email",
  "getnada.com",
]);

/** Minimum client-reported elapsed ms (performance.now delta) before submit is trusted. */
export const MIN_FORM_AGE_MS = 2000;

export type SpamCheckInput = {
  gotcha?: string | null;
  email?: string | null;
  /** Client-measured elapsed ms since form ready (performance.now delta). Not wall clock. */
  formElapsedMs?: number | null;
  turnstileToken?: string | null;
  turnstileEnabled?: boolean;
};

export type SpamCheckResult =
  | { reject: false; spam_suspect: boolean; reasons: string[] }
  | { reject: true; reason: "honeypot" | "too_fast" | "turnstile"; spam_suspect: true };

export function isDisposableEmail(email: string | null | undefined): boolean {
  const value = String(email ?? "").trim().toLowerCase();
  const at = value.lastIndexOf("@");
  if (at < 0) return false;
  const domain = value.slice(at + 1);
  return DISPOSABLE_DOMAINS.has(domain);
}

/**
 * Soft/hard spam gate. Honeypot and too-fast return reject:true so the route
 * can answer {ok:true, accepted:false} without creating CRM records or sending email.
 * Disposable email only sets spam_suspect (still deliver — may be real).
 *
 * Too-fast uses client-reported elapsed ms only (no server vs client wall clock).
 * Missing / negative / NaN / non-finite elapsed => fail-open (accept).
 */
export function checkSpam(input: SpamCheckInput): SpamCheckResult {
  const reasons: string[] = [];
  if (String(input.gotcha ?? "").trim()) {
    return { reject: true, reason: "honeypot", spam_suspect: true };
  }
  // null/undefined must fail-open. Note: Number(null) === 0, so do not Number() first.
  if (input.formElapsedMs != null) {
    const elapsed = Number(input.formElapsedMs);
    if (Number.isFinite(elapsed) && elapsed >= 0 && elapsed < MIN_FORM_AGE_MS) {
      return { reject: true, reason: "too_fast", spam_suspect: true };
    }
  }
  if (input.turnstileEnabled) {
    if (!String(input.turnstileToken ?? "").trim()) {
      return { reject: true, reason: "turnstile", spam_suspect: true };
    }
  }
  if (isDisposableEmail(input.email)) reasons.push("disposable_email");
  return { reject: false, spam_suspect: reasons.length > 0, reasons };
}

/** Siteverify helper — only called when TURNSTILE_SECRET is set and flag on. */
export async function verifyTurnstile(
  token: string,
  secret: string,
  remoteip: string | undefined,
  fetchImpl: typeof fetch = fetch,
): Promise<boolean> {
  const body = new URLSearchParams();
  body.set("secret", secret);
  body.set("response", token);
  if (remoteip) body.set("remoteip", remoteip);
  const res = await fetchImpl("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!res.ok) return false;
  const json = await res.json() as { success?: boolean };
  return Boolean(json.success);
}
