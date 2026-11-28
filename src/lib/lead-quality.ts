/**
 * Pre-qualification hint flags (plan 11.2). Sales confirms on the call.
 * Rules-based, transparent, no ML.
 */

export const SERVED_TRADES = [
  "plumbing",
  "landscaping",
  "roofing",
  "tree",
  "tree-care",
  "hvac",
  "electrical",
  "garage-doors",
  "painting",
  "remodeling",
] as const;

export type LeadQualityInput = {
  trade?: string | null;
  decisionMaker?: string | null; // yes | helps | no
  hasWebsite?: string | null; // yes | wants | no
  websiteUrl?: string | null;
  startTimeline?: string | null; // e.g. within_30 | within_90 | later | unknown
  budgetFit?: string | null; // yes | unknown | no — default unknown until call
  spamSuspect?: boolean;
};

export type LeadQualityFlags = {
  served_trade: boolean;
  decision_maker: boolean;
  has_or_wants_site: boolean;
  budget_fit: boolean;
  start_within_90_days: boolean;
  /** PRE-qualification hint only — all five flags true. Sales confirms on call. */
  qualified_hint: boolean;
  hint_score: number;
  spam_suspect: boolean;
};

function norm(value: string | null | undefined) {
  return String(value ?? "").trim().toLowerCase().replace(/[\s_]+/g, "-");
}

export function deriveLeadQuality(input: LeadQualityInput): LeadQualityFlags {
  const trade = norm(input.trade);
  const served_trade = SERVED_TRADES.some((t) => trade === t || trade.includes(t));
  const dm = norm(input.decisionMaker);
  const decision_maker = dm === "yes" || dm === "helps";
  const site = norm(input.hasWebsite);
  const has_or_wants_site = site === "yes" || site === "wants" || Boolean(String(input.websiteUrl ?? "").trim());
  const budget = norm(input.budgetFit);
  const budget_fit = budget === "yes"; // unknown/no stay false until call
  const timeline = norm(input.startTimeline);
  const start_within_90_days = timeline === "within-30" || timeline === "within-90" || timeline === "asap"
    || timeline === "30" || timeline === "90" || timeline === "this-month" || timeline === "this-quarter";
  const flags = [served_trade, decision_maker, has_or_wants_site, budget_fit, start_within_90_days];
  const hint_score = flags.filter(Boolean).length;
  return {
    served_trade,
    decision_maker,
    has_or_wants_site,
    budget_fit,
    start_within_90_days,
    qualified_hint: hint_score === 5,
    hint_score,
    spam_suspect: Boolean(input.spamSuspect),
  };
}
