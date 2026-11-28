-- Form CRM leads (Prompt 4). PII lives here, never in GA4.
-- UNAPPLIED — needs Colton's explicit approval before wrangler d1 execute.
-- Additive only: CREATE TABLE / INDEX. No DROP or destructive ALTER.
-- Binding: LEAD_DB (same D1 as Conferbot lead intel when provisioned).

CREATE TABLE IF NOT EXISTS form_crm_leads (
  id TEXT PRIMARY KEY,
  dedupe_key TEXT NOT NULL,
  inquiry_type TEXT NOT NULL,
  trade TEXT,
  city TEXT,
  state TEXT,
  first_name TEXT,
  email TEXT,
  phone TEXT,
  business_name TEXT,
  has_website TEXT,
  website_url TEXT,
  start_timeline TEXT,
  decision_maker TEXT,
  first_source TEXT,
  first_landing_page TEXT,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  utm_term TEXT,
  utm_content TEXT,
  referrer TEXT,
  consent_analytics INTEGER NOT NULL DEFAULT 0,
  consent_ads INTEGER NOT NULL DEFAULT 0,
  served_trade INTEGER NOT NULL DEFAULT 0,
  flag_decision_maker INTEGER NOT NULL DEFAULT 0,
  has_or_wants_site INTEGER NOT NULL DEFAULT 0,
  budget_fit INTEGER NOT NULL DEFAULT 0,
  start_within_90_days INTEGER NOT NULL DEFAULT 0,
  qualified_hint INTEGER NOT NULL DEFAULT 0,
  hint_score INTEGER NOT NULL DEFAULT 0,
  spam_suspect INTEGER NOT NULL DEFAULT 0,
  qualified TEXT NOT NULL DEFAULT 'unknown',
  booked INTEGER NOT NULL DEFAULT 0,
  held INTEGER NOT NULL DEFAULT 0,
  won_lost TEXT,
  no_sale_reason TEXT,
  cash_collected REAL,
  contracted_mrr REAL,
  fulfilment_hours REAL,
  form_path TEXT,
  meta_form TEXT,
  event_id TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS form_crm_leads_dedupe
  ON form_crm_leads (dedupe_key);

CREATE INDEX IF NOT EXISTS form_crm_leads_created
  ON form_crm_leads (created_at);

CREATE INDEX IF NOT EXISTS form_crm_leads_hint_score
  ON form_crm_leads (hint_score, created_at);
