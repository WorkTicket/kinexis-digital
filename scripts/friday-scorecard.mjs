#!/usr/bin/env node
/**
 * Weekly Friday scorecard export (Prompt 4 item 10).
 * Reads optional JSON fixture; blanks = "not measured" — never estimates.
 * Usage: node scripts/friday-scorecard.mjs [fixture.json]
 */
import { readFileSync, existsSync } from "node:fs";

const fixturePath = process.argv[2];
const data = fixturePath && existsSync(fixturePath)
  ? JSON.parse(readFileSync(fixturePath, "utf8"))
  : {
      week_ending: "2026-11-28",
      label: "SYNTHETIC fixture — not live CRM",
      contacts_sent: null,
      replies: null,
      calls_booked: null,
      held: null,
      qualified: null,
      pilots_won: null,
      no_sale_reasons: [],
      contracted_mrr: null,
      cash_collected: null,
      gsc_clicks: null,
      gsc_us_nonbrand_impressions: null,
      qualified_organic_leads: null,
      open_tracking_defects: [],
      delivery_hours: null,
      margin_per_client: null,
    };

const cell = (v) => (v === null || v === undefined || v === "" ? "not measured" : String(v));

const lines = [
  `# Friday scorecard — week ending ${data.week_ending || "unknown"}`,
  data.label ? `_Source: ${data.label}_` : "",
  "",
  "| Metric | Value |",
  "| --- | --- |",
  `| Contacts sent (outreach) | ${cell(data.contacts_sent)} |`,
  `| Replies | ${cell(data.replies)} |`,
  `| Calls booked | ${cell(data.calls_booked)} |`,
  `| Held | ${cell(data.held)} |`,
  `| Qualified | ${cell(data.qualified)} |`,
  `| Pilots / projects won | ${cell(data.pilots_won)} |`,
  `| No-sale reasons | ${cell((data.no_sale_reasons || []).join("; ") || null)} |`,
  `| Contracted MRR | ${cell(data.contracted_mrr)} |`,
  `| Cash collected | ${cell(data.cash_collected)} |`,
  `| Web clicks (GSC) | ${cell(data.gsc_clicks)} |`,
  `| US nonbrand impressions | ${cell(data.gsc_us_nonbrand_impressions)} |`,
  `| Qualified organic leads | ${cell(data.qualified_organic_leads)} |`,
  `| Open tracking defects | ${cell((data.open_tracking_defects || []).join("; ") || null)} |`,
  `| Delivery hours | ${cell(data.delivery_hours)} |`,
  `| Margin per client | ${cell(data.margin_per_client)} |`,
  "",
  "Blank / not measured means the source was not logged — never invent a number.",
].filter((l, i, a) => l !== "" || a[i - 1] !== "");

console.log(lines.join("\n"));
