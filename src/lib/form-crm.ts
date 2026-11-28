import { deriveLeadQuality } from "@/lib/lead-quality";
import type { MarketingAttribution } from "@/lib/marketing-attribution";

export type FormCrmInput = {
  name: string;
  email?: string;
  phone?: string;
  trade?: string;
  city?: string;
  state?: string;
  businessName?: string;
  hasWebsite?: string;
  websiteUrl?: string;
  startTimeline?: string;
  decisionMaker?: string;
  budgetFit?: string;
  inquiryType: string;
  formPath: string;
  metaForm?: string;
  eventId?: string;
  attribution: MarketingAttribution;
  landingPage?: string;
  consentAnalytics: boolean;
  consentAds: boolean;
  spamSuspect: boolean;
};

type LeadDb = {
  prepare: (sql: string) => {
    bind: (...args: unknown[]) => { run: () => Promise<unknown> };
  };
};

function rid() {
  try {
    return crypto.randomUUID();
  } catch {
    return `F-${Date.now().toString(36)}`;
  }
}

export function buildDedupeKey(input: {
  email?: string;
  phone?: string;
  inquiryType: string;
  day: string;
}) {
  const identity = (input.email || input.phone || "anon").toLowerCase().trim();
  return `${input.inquiryType}|${identity}|${input.day}`;
}

/**
 * Persist one CRM row when FORM_CRM_WRITE=1 and LEAD_DB is bound.
 * Uses INSERT OR IGNORE on dedupe_key so retries do not double-write.
 * Never throws into the contact delivery path.
 */
export async function maybeWriteFormCrm(
  env: { FORM_CRM_WRITE?: string; LEAD_DB?: LeadDb },
  input: FormCrmInput,
  now = new Date(),
): Promise<{ wrote: boolean; id?: string; skipped?: string }> {
  if (env.FORM_CRM_WRITE !== "1") return { wrote: false, skipped: "FORM_CRM_WRITE not enabled" };
  const db = env.LEAD_DB;
  if (!db) return { wrote: false, skipped: "LEAD_DB binding missing" };

  const day = now.toISOString().slice(0, 10);
  const created = now.toISOString();
  const id = rid();
  const dedupe = buildDedupeKey({
    email: input.email,
    phone: input.phone,
    inquiryType: input.inquiryType,
    day,
  });
  const flags = deriveLeadQuality({
    trade: input.trade,
    decisionMaker: input.decisionMaker,
    hasWebsite: input.hasWebsite,
    websiteUrl: input.websiteUrl,
    startTimeline: input.startTimeline,
    budgetFit: input.budgetFit,
    spamSuspect: input.spamSuspect,
  });
  const firstSource = input.attribution.utm_source
    || input.attribution.referrer
    || "direct";

  try {
    await db.prepare(
      `INSERT OR IGNORE INTO form_crm_leads(
        id, dedupe_key, inquiry_type, trade, city, state, first_name, email, phone, business_name,
        has_website, website_url, start_timeline, decision_maker, first_source, first_landing_page,
        utm_source, utm_medium, utm_campaign, utm_term, utm_content, referrer,
        consent_analytics, consent_ads, served_trade, flag_decision_maker, has_or_wants_site,
        budget_fit, start_within_90_days, qualified_hint, hint_score, spam_suspect, qualified,
        form_path, meta_form, event_id, created_at, updated_at
      ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
    ).bind(
      id,
      dedupe,
      input.inquiryType,
      input.trade || null,
      input.city || null,
      input.state || null,
      input.name.slice(0, 120),
      input.email || null,
      input.phone || null,
      input.businessName || null,
      input.hasWebsite || null,
      input.websiteUrl || null,
      input.startTimeline || null,
      input.decisionMaker || null,
      String(firstSource).slice(0, 200),
      (input.landingPage || input.formPath || "").slice(0, 300),
      input.attribution.utm_source || null,
      input.attribution.utm_medium || null,
      input.attribution.utm_campaign || null,
      input.attribution.utm_term || null,
      input.attribution.utm_content || null,
      input.attribution.referrer || null,
      input.consentAnalytics ? 1 : 0,
      input.consentAds ? 1 : 0,
      flags.served_trade ? 1 : 0,
      flags.decision_maker ? 1 : 0,
      flags.has_or_wants_site ? 1 : 0,
      flags.budget_fit ? 1 : 0,
      flags.start_within_90_days ? 1 : 0,
      flags.qualified_hint ? 1 : 0,
      flags.hint_score,
      flags.spam_suspect ? 1 : 0,
      "unknown",
      input.formPath.slice(0, 240),
      input.metaForm || null,
      input.eventId || null,
      created,
      created,
    ).run();
    return { wrote: true, id };
  } catch (error) {
    console.warn("form CRM write skipped", { message: error instanceof Error ? error.message : "error" });
    return { wrote: false, skipped: "write_failed" };
  }
}

export function inferInquiryType(input: {
  topic?: string;
  conversion?: string | null;
  isUpdate?: boolean;
  metaForm?: string;
}): string {
  if (input.isUpdate) return "update";
  if (input.topic === "strategy-call") return "strategy-call";
  if (input.topic === "intake") return "intake";
  if (input.topic === "audit" || input.conversion === "audit") return "audit";
  if (input.conversion === "preview") return "preview";
  if (input.metaForm === "strategy_call" || input.metaForm === "strategy-call") return "strategy-call";
  if (input.metaForm === "intake_form") return "intake";
  if (input.metaForm === "website_audit") return "audit";
  if (input.metaForm?.includes("preview")) return "preview";
  return "contact";
}
