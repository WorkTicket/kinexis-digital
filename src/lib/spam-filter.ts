/**
 * Server-side spam heuristics for /api/contact.
 * Honeypot (_gotcha) stays in the route. Turnstile is prepared but OFF unless enabled.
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

/** Minimum ms between form render marker and submit. */
export const MIN_FORM_AGE_MS = 2000;

export type SpamCheckInput = {
  gotcha?: string | null;
  email?: string | null;
  formReadyAtMs?: number | null;
  nowMs?: number;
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
 * can answer {ok:true} without creating CRM records or firing Meta/email.
 * Disposable email only sets spam_suspect (still deliver — may be real).
 */
export function checkSpam(input: SpamCheckInput): SpamCheckResult {
  const reasons: string[] = [];
  if (String(input.gotcha ?? "").trim()) {
    return { reject: true, reason: "honeypot", spam_suspect: true };
  }
  const now = input.nowMs ?? Date.now();
  const ready = Number(input.formReadyAtMs);
  if (Number.isFinite(ready) && ready > 0 && now - ready < MIN_FORM_AGE_MS) {
    return { reject: true, reason: "too_fast", spam_suspect: true };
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
