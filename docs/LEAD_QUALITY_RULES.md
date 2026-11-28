# Lead quality rules (plan 11.2 / Prompt 4 item 8)

Pre-qualification **hints** only. Sales confirms on the call. No ML.

## Flags (boolean)

| Flag | True when |
| --- | --- |
| `served_trade` | Trade is plumbing, landscaping, roofing, tree/tree-care, HVAC, electrical, garage-doors, painting, or remodeling |
| `decision_maker` | Form says `yes` or `helps` |
| `has_or_wants_site` | `has_website` is `yes`/`wants`, or a website URL is present |
| `budget_fit` | Explicit `budget_fit=yes` (otherwise unknown → false until the call) |
| `start_within_90_days` | Timeline is asap / within_30 / within_90 / this-month / this-quarter |

## Score

- `hint_score` = count of true flags (0–5)
- `qualified_hint` = all five true
- `spam_suspect` = disposable-email heuristic or other soft spam signals (does not auto-reject)

Stored on `form_crm_leads` when CRM write is enabled. Filter weekly exports by `hint_score`.
