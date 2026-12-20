#!/usr/bin/env python3
"""Write unique EN/ES pillar + retained trade blog bodies for the 2026 SEO consolidation."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def ts_string(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def emit_en(path: Path, export_name: str, posts: dict) -> None:
    lines = [
        'import type { EnglishPostBody } from "@/data/posts-en";',
        "",
        f"export const {export_name}: Record<string, EnglishPostBody> = {{",
    ]
    for slug, body in posts.items():
        lines.append(f"  {ts_string(slug)}: {{")
        lines.append(f"    lead: {ts_string(body['lead'])},")
        lines.append("    sections: [")
        for section in body["sections"]:
            lines.append("      {")
            lines.append(f"        h2: {ts_string(section['h2'])},")
            lines.append(f"        html: {ts_string(section['html'])},")
            lines.append("      },")
        lines.append("    ],")
        if body.get("faqs"):
            lines.append("    faqs: [")
            for faq in body["faqs"]:
                lines.append(f"      {{ q: {ts_string(faq['q'])}, a: {ts_string(faq['a'])} }},")
            lines.append("    ],")
        lines.append("  },")
    lines.append("};")
    lines.append("")
    path.write_text("\n".join(lines), encoding="utf-8")


def emit_es(path: Path, export_name: str, posts: dict) -> None:
    lines = [
        'import type { EsPost } from "@/i18n/es-post-type";',
        "",
        f"export const {export_name}: Record<string, EsPost> = {{",
    ]
    for slug, body in posts.items():
        lines.append(f"  {ts_string(slug)}: {{")
        for key in ("slug", "category", "title", "seoTitle", "excerpt", "lead"):
            lines.append(f"    {key}: {ts_string(body[key])},")
        lines.append("    sections: [")
        for section in body["sections"]:
            lines.append("      {")
            lines.append(f"        h2: {ts_string(section['h2'])},")
            lines.append(f"        html: {ts_string(section['html'])},")
            lines.append("      },")
        lines.append("    ],")
        lines.append("  },")
    lines.append("};")
    lines.append("")
    path.write_text("\n".join(lines), encoding="utf-8")


EN = {}
ES = {}

EN["trade-website-cost-guide"] = {
    "lead": "A trade website quote is easier to judge when you separate three numbers: the published Kinexis plan price, the page count your jobs actually need, and the follow-up tools you will use from the truck. This guide walks those three numbers across plumbing, HVAC, electrical, roofing, landscaping, and the other home-service shops we build for. Plan dollars live on the pricing page; this article explains why two contractors can buy the same plan and still need different scopes.",
    "sections": [
        {
            "h2": "Start with the published plan, then price the scope",
            "html": "<p>Kinexis publishes four options: Website at $97/mo, Lead System at $197/mo, Plus at $297/mo, and Own It at $1,497 once. Monthly plans are $0 down and month-to-month. Every option starts with a free homepage preview delivered in 2 business days, with no card. Those figures do not change because a shop is a plumber instead of a painter. What changes is how many distinct jobs need a URL, how many real photos you can show, and whether missed calls are a weekly leak.</p><p>Read the side-by-side inclusions on <a href=\"/pricing\">plans and pricing</a>. Use this guide when a vendor quote is vague about pages, hosting, edits, or what happens if you cancel.</p>",
        },
        {
            "h2": "Why trade scope changes the invoice even when the plan does not",
            "html": "<p>A drain shop that also sells tankless replacements needs more service URLs than a one-offer junk hauler. An HVAC company that lives on July no-cool calls still needs a maintenance page for April. A landscaper who runs mow routes and patio builds is running two businesses on one crew. Extra pages on the monthly Website plan are $99 each when you outgrow the included count. That is a scope fact, not a secret trade surcharge.</p><table><thead><tr><th>Trade pattern</th><th>What usually adds pages</th><th>What should not add pages</th></tr></thead><tbody><tr><td>Emergency + planned work</td><td>Separate leak vs remodel, no-cool vs replace</td><td>A cloned page per suburb</td></tr><tr><td>Route businesses</td><td>Signup vs one-time cleanup</td><td>A thin ZIP doorway for every neighborhood</td></tr><tr><td>Project trades</td><td>Gallery-backed consult paths</td><td>Stock photos labeled as your jobs</td></tr></tbody></table>",
        },
        {
            "h2": "Twenty-four month math without invented market averages",
            "html": "<p>Using only published Kinexis rates: Website is $1,164 in year one and $2,328 across 24 months. Lead System is $2,364 and $4,728. Plus is $3,564 and $7,128. Own It is $1,497, plus optional Site Care at $39/mo after the included 12 months if you want hosting and small edits to continue. Tax, carrier text rates, and an optional $1/mo second tracking number sit outside those totals. Compare that written math with any freelancer or agency bid that hides hosting, edit caps, or file ownership.</p><p>The comparison of monthly vs owning the files is expanded in <a href=\"/blog/monthly-website-vs-own-it\">monthly website vs Own It</a>.</p>",
        },
        {
            "h2": "Trade writeups that stayed standalone",
            "html": "<p>High-intent trades keep their own cost pages because the buying questions are different. Use <a href=\"/blog/plumber-website-cost\">plumber website cost</a>, <a href=\"/blog/hvac-website-cost\">HVAC website cost</a>, <a href=\"/blog/electrician-website-cost\">electrician website cost</a>, <a href=\"/blog/roofing-website-cost\">roofing website cost</a>, <a href=\"/blog/landscaping-website-cost\">landscaping website cost</a>, and <a href=\"/blog/pressure-washing-website-cost\">pressure washing website cost</a>. Garage door, painting, remodeling, pool, window, lawn, junk, and tree shops should start here, then open the matching <a href=\"/industries\">industry page</a> for lead-flow notes.</p>",
        },
        {
            "h2": "What a cheap quote usually leaves out",
            "html": "<p>Ask who writes the service pages, who hosts the site after launch, how small edits are requested, and whether you can take the files if you leave. Ongoing SEO is quoted separately; it is not bundled into the four plans. Missed-call text-back is optional, needs a dedicated line, and waits on carrier approval that usually takes 10–15 days and is not guaranteed. On Lead System or Plus a second tracking number is $1/mo if you use one, plus carrier rates. On Website or Own It, text-back is a $97/mo add-on with the same rules.</p>",
        },
        {
            "h2": "How to use the free preview before you pick a plan",
            "html": "<p>Send the business name, trade, and city. The homepage concept comes back in 2 business days so you can judge layout, phone placement, and whether the offer matches the jobs you want. After you approve that preview and send the remaining content, the full site typically launches in 5 business days, confirmed in writing. That timeline is a production schedule, not a ranking promise. Start at <a href=\"/contact\">contact</a> or book a <a href=\"/strategy-call\">strategy call</a> if you want to talk scope first.</p>",
        },
    ],
    "faqs": [
        {"q": "Does a plumber pay more than a painter for the same Kinexis plan?", "a": "No. Plan prices are the same. Scope changes with page count, photos, and follow-up tools, not with a hidden trade fee."},
        {"q": "Where do the official plan prices live?", "a": "On the pricing page. This guide explains scope. It does not replace the published plan table."},
        {"q": "Is the homepage preview really free?", "a": "Yes. The free homepage preview is delivered in 2 business days with no card and no obligation."},
    ],
}

EN["contractor-website-pages-guide"] = {
    "lead": "A contractor site earns calls when each money job has a page a stranger can finish on a phone. This guide is the page-list companion to the trade cost writeups: what belongs on the homepage, which services deserve a URL, and which city clones to refuse. Industry hubs still own “website design for [trade]” searches; this article owns the information architecture.",
    "sections": [
        {
            "h2": "The minimum set that still feels complete",
            "html": "<p>Most home-service shops can launch with a homepage, two or three service pages, a service-area page, an about page, and a contact path that puts the phone first. Website plans include up to 5 pages, Lead System up to 10, Plus up to 20 in English and Spanish, and Own It up to 10. Extra pages on the monthly Website plan are $99 each. Count the jobs that pay the bills before you count URLs.</p>",
        },
        {
            "h2": "Homepage jobs: name the work, the area, and the next step",
            "html": "<p>The first mobile screen should say what you do, where you do it, and how to call. A slideshow of craftsmanship with the number buried in a footer image wastes the visit. Put proof near the phone: license language you can support, real job photos, and hours you actually staff. If you cannot answer nights, do not print 24/7.</p>",
        },
        {
            "h2": "When a service deserves its own URL",
            "html": "<p>Give a job its own page when the customer’s question is different. A burst pipe is not a bathroom remodel. A no-cool repair is not a system replacement. A weekly mow is not a patio consult. If two jobs share a truck but not a buyer, they should not share a paragraph. Trade-specific lists live on <a href=\"/blog/plumbing-website-pages\">plumbing website pages</a>, <a href=\"/blog/hvac-website-pages\">HVAC website pages</a>, <a href=\"/blog/electrician-website-pages\">electrician website pages</a>, <a href=\"/blog/roofing-website-pages\">roofing website pages</a>, and <a href=\"/blog/landscaping-website-pages\">landscaping website pages</a>.</p>",
        },
        {
            "h2": "Service area without doorway pages",
            "html": "<p>One honest area page that names the towns or counties you crew beats twenty copies that only swap the city name. Google’s spam policies describe doorway pages for a reason, and customers notice the same trick. If you add a town, add it because the crew actually goes there.</p>",
        },
        {
            "h2": "Forms, photos, and proof",
            "html": "<p>Emergency pages should lead with tap-to-call. Planned work can use a short form: name, phone, city, job type, optional photos. Do not invent reviews. If you have real ones, put a few near the first call button. Lead System and Plus can send a review request after the job; Website and Own It leave that loop with you. The quote-form details are in <a href=\"/blog/contractor-website-quote-form\">contractor website quote forms</a>.</p>",
        },
        {
            "h2": "How this guide differs from the industry hubs",
            "html": "<p>Open <a href=\"/industries/plumbing\">plumbing website design</a> or another <a href=\"/industries\">trade hub</a> when you are hiring a builder. Stay on this guide when you are deciding which URLs to publish. Cost questions belong on the <a href=\"/blog/trade-website-cost-guide\">trade website cost guide</a> or the retained trade cost posts. Mixing those three jobs onto one URL is how sites get vague.</p>",
        },
    ],
    "faqs": [
        {"q": "How many pages does a contractor website need?", "a": "Enough to give each money job a clear path. Many shops start between five and ten pages. City clones do not count as useful pages."},
        {"q": "Should every city I serve get a page?", "a": "No. Publish one honest service-area page unless a location has genuinely different proof or operations."},
        {"q": "Where do trade-specific page lists live?", "a": "Plumbing, HVAC, electrical, roofing, and landscaping keep standalone pages guides. Other trades use this pillar plus the industry hub."},
    ],
}

# Unique retained EN cost posts
EN["plumber-website-cost"] = {
    "lead": "A plumbing website is priced by how many wet-floor jobs you need to explain, not by a mythical “plumber package.” Preferred Plumbing Solutions in Spirit Lake, Idaho, is a live example of the split we build: emergency callback on the first screen, then separate inquiry paths for radiant, tankless, drains, and hydronics. Your shop may sell a different mix. The cost conversation is still about pages, proof, and whether anyone answers the phone.",
    "sections": [
        {"h2": "What actually moves a plumbing website budget", "html": "<p>Leak, drain, and water-heater work attract different callers. If those jobs share one “plumbing services” dump, you pay for a site that still makes the emergency visitor hunt. Adding a dedicated leak page, a drain page, and a heater page is usually the first scope jump. Remodel or radiant work adds another consult path. City-name clones do not add value and we will not sell them as SEO.</p><p>Photos of real shutoff valves, finished heater swaps, and the truck beat stock wrenches. If you do not have photos yet, the free homepage preview can start with realistic trade copy and placeholders.</p>"},
        {"h2": "Matching a plumbing shop to a Kinexis plan", "html": "<p>Website at $97/mo fits a shop that already answers most calls and needs a credible brochure with hosting and small edits. Lead System at $197/mo fits when missed calls and review requests are the leak. Plus at $297/mo is the bilingual English and Spanish build. Own It at $1,497 is the one-time file purchase. Monthly plans are $0 down. Confirm inclusions on <a href=\"/pricing\">pricing</a>.</p><p>See the live plumbing build notes on the <a href=\"/case-studies/preferred-plumbing\">Preferred Plumbing case study</a> and the hire page at <a href=\"/industries/plumbing\">plumbing website design</a>.</p>"},
        {"h2": "Emergency hours belong in the cost conversation", "html": "<p>If the shop is staffed Sunday–Friday and closed Saturday, the site should say that. Promising 24/7 because a competitor does is not a design upgrade; it is a future one-star. Honest hours keep the phone useful. Optional missed-call text-back can cover the moments you cannot pick up, after carrier approval.</p>"},
        {"h2": "Pages that change the plumbing quote", "html": "<p>Plan the URL list with <a href=\"/blog/plumbing-website-pages\">what pages a plumbing website needs</a>. A five-page Website plan can cover home, leaks, drains, heaters, and contact if about and area copy sit on those pages. A shop that also sells filtration, gas lines, or new-construction rough-in will outgrow five pages quickly. That is when Lead System’s higher page ceiling matters more than a cheaper monthly number.</p>"},
        {"h2": "How to compare a plumber’s other website bids", "html": "<p>Ask each bidder to list pages, who writes them, hosting, edit turnaround, and file ownership in writing. A low monthly fee that excludes drain and heater pages is not cheaper; it is incomplete. DIY builders look inexpensive until someone on the crew has to update the site at night. Read <a href=\"/blog/wix-vs-squarespace-vs-managed-website-contractors\">Wix vs Squarespace vs a managed website</a> if you are weighing that path.</p>"},
        {"h2": "Preview first, then decide", "html": "<p>Kinexis sends a free homepage preview in 2 business days. You can approve it, request changes, or walk away. After approval and content, launch is typically 5 business days, confirmed in writing. Start from <a href=\"/contact\">contact</a>.</p>"},
    ],
    "faqs": [
        {"q": "Is there a plumbing surcharge on Kinexis plans?", "a": "No. Website, Lead System, Plus, and Own It use the published prices. Plumbing scope changes with pages and proof."},
        {"q": "Should leak and water-heater work share one page?", "a": "Usually no. Those callers ask different questions and need different next steps."},
        {"q": "Can I see a real plumbing site first?", "a": "Yes. Preferred Plumbing Solutions is a live client site, documented on the Preferred Plumbing case study."},
    ],
}

EN["hvac-website-cost"] = {
    "lead": "HVAC website cost is seasonal math. July no-cool calls and October replacement quotes do not use the same page, and a site that only screams emergency looks empty in April. This writeup prices the split: repair, replacement, and maintenance, plus the follow-up tools that matter when the phone rings during a rooftop visit.",
    "sections": [
        {"h2": "Three HVAC offers, three different page costs", "html": "<p>Repair visitors want a phone and a same-day window you can keep. Replacement visitors want efficiency notes, financing only if you actually finance, and a consult. Maintenance visitors want a plan they can join before the next heat wave. Putting all three on one URL is how HVAC sites look busy and still lose the quote. Each extra service URL is cheap compared with a missed replacement lead.</p>"},
        {"h2": "Shoulder-season pages are part of the budget", "html": "<p>If the site has nothing to say when the weather is mild, you paid for a July brochure. A maintenance or tune-up page gives the office something honest to promote in spring and fall. That page is a scope item. It is not a reason to invent city doorways for every suburb with a condenser.</p>"},
        {"h2": "Plan fit for HVAC shops", "html": "<p>Use Website at $97/mo when someone already answers the phone and you mainly need a clear repair vs replace split. Use Lead System at $197/mo when peak-season calls go to voicemail. Plus at $297/mo adds Spanish. Own It at $1,497 is the file-ownership path. Details stay on <a href=\"/pricing\">pricing</a>. Page architecture is on <a href=\"/blog/hvac-website-pages\">HVAC website pages</a>. Hiring context is on <a href=\"/industries/hvac\">HVAC website design</a>.</p>"},
        {"h2": "What not to buy in an HVAC website quote", "html": "<p>Skip stock families smiling beside a condenser you do not own. Skip “24/7 emergency” unless a tech is actually on call. Skip a financing badge if the shop does not offer financing. Those decorations do not raise close rates; they raise refund requests. Real equipment photos and the brands you install are worth more than a cheaper theme.</p>"},
        {"h2": "Follow-up tools during a heat wave", "html": "<p>When every tech is on a roof, missed-call text-back is optional insurance, not a magic closer. It needs a dedicated line. Carrier approval usually takes 10–15 days and is not guaranteed. On Lead System or Plus the second tracking number is $1/mo if used, plus carrier rates. Price that honestly before you promise customers a text on day one.</p>"},
        {"h2": "See the homepage before the invoice", "html": "<p>The free homepage preview arrives in 2 business days with no card. Use it to check whether repair and replacement are obvious on a phone. Then pick a plan. Full launch is typically 5 business days after approval and content.</p>"},
    ],
    "faqs": [
        {"q": "Why would an HVAC site cost more than a simpler trade site?", "a": "Usually because repair, replacement, and maintenance need separate pages and proof, not because the plan price changes."},
        {"q": "Do I need a maintenance page if I mostly sell replacements?", "a": "If you offer maintenance, yes. It keeps the site useful outside peak weather."},
        {"q": "Are Kinexis HVAC plan prices different from other trades?", "a": "No. The published plan prices are the same. Scope follows the jobs you sell."},
    ],
}

EN["electrician-website-cost"] = {
    "lead": "Electrician website cost follows the jobs that can hurt someone if they wait: burning smells, dead panels, and EV charger installs that need a real site check. A pretty homepage that never mentions panel upgrades or troubleshooting makes the expensive work invisible. This page prices that visibility.",
    "sections": [
        {"h2": "Panel, EV, and troubleshooting are different purchases", "html": "<p>A homeowner with a tripping breaker is not shopping the same way as a household adding a Level 2 charger. Panel upgrades need photos of tidy work and a consult. EV installs need a note about panel capacity and a site visit. Troubleshooting needs a phone. If those three offers share one “electrical services” paragraph, you will pay for ads that land on a vague page.</p>"},
        {"h2": "License and insurance language is part of the product", "html": "<p>Electrical buyers look for license cues before they read a long about story. Put only credentials you can support, near the phone. Fake badges are worse than a quieter page. The cost of adding that proof is copy and layout, not a higher plan tier.</p>"},
        {"h2": "Which Kinexis plan fits an electrical shop", "html": "<p>Website $97/mo covers a clear service split and hosting. Lead System $197/mo adds review requests, tracking, and optional text-back. Plus $297/mo is bilingual. Own It $1,497 transfers the files. Monthly plans stay $0 down. See <a href=\"/pricing\">pricing</a>, <a href=\"/blog/electrician-website-pages\">electrician website pages</a>, and <a href=\"/industries/electrical\">electrician website design</a>.</p>"},
        {"h2": "Commercial vs residential changes the page list", "html": "<p>If you only wire houses, do not publish a commercial page to look bigger. If you do both, give commercial buyers their own path with the insurance and scheduling notes they ask for. Mixing them creates junk leads from the wrong buyer. That mix is a scope decision, which is why two electricians can need different page counts on the same plan.</p>"},
        {"h2": "Comparing electrical website bids", "html": "<p>Ask whether the quote includes panel, EV, and troubleshooting pages or a single services dump. Ask who hosts the site and how after-hours edits work when a storm takes out a neighborhood’s power and your phone will not stop. A managed plan is often cheaper in owner hours than a DIY builder, even when the monthly number looks higher.</p>"},
        {"h2": "Preview the first screen", "html": "<p>The free homepage preview in 2 business days should show the phone, the jobs you want, and the area you cover. If the preview hides the urgent path, say so before you pay. Launch is typically 5 business days after approval and content.</p>"},
    ],
    "faqs": [
        {"q": "Should EV charger installs have their own page?", "a": "Yes when you sell them. Those buyers ask about panel capacity and site visits, not about a burning smell."},
        {"q": "Do Kinexis prices change for electricians?", "a": "No. Published plan prices stay the same. Page count and proof change the scope."},
        {"q": "Can the site mention 24/7 electrical emergency service?", "a": "Only if someone actually answers. Write the hours you staff."},
    ],
}

EN["roofing-website-cost"] = {
    "lead": "Roofing website cost is driven by storm weeks and replacement months that do not behave like a drain clog. A leak caller needs a phone and an inspection window. A replacement shopper needs materials, process, and photos of roofs you actually finished. Insurance language has to stay honest. This guide prices that split without inventing storm-lead statistics.",
    "sections": [
        {"h2": "Repair, replacement, and storm documentation", "html": "<p>Active leak pages should be short and callable. Replacement pages should show materials you install and the steps from inspection to cleanup. Storm pages can explain that you document damage; they should not promise claim outcomes. Combining those three into one “roofing services” page is the usual reason a roofing site looks expensive and still converts poorly.</p>"},
        {"h2": "Photo proof is a roofing cost driver", "html": "<p>Roof buyers scroll for tear-off photos, flashing details, and finished ridges. Stock shingles from a manufacturer catalog do not count as your work. If the crew can shoot jobs this month, the site gets cheaper to trust. If not, say so and plan a photo pass rather than filling the gallery with other people’s houses.</p>"},
        {"h2": "Plan fit for roofing companies", "html": "<p>Website $97/mo works when the office already catches calls and you need repair vs replace clarity. Lead System $197/mo helps when storm weeks overflow voicemail. Plus $297/mo adds Spanish. Own It $1,497 is the ownership path. See <a href=\"/pricing\">pricing</a>, <a href=\"/blog/roofing-website-pages\">roofing website pages</a>, and <a href=\"/industries/roofing\">roofing website design</a>.</p>"},
        {"h2": "What a roofing quote should itemize", "html": "<p>Pages for repair and replacement, a gallery of real jobs, an honest service area, hosting, and edit rules. Optional items: financing only if you offer it, manufacturer badges only if you are certified, and Spanish pages if your buyers need them. City clones after every hail map are not a line item we recommend.</p>"},
        {"h2": "Storm-week follow-up", "html": "<p>When the whole town calls at once, missed-call text-back is optional and still waits on carrier approval. Do not print “we text every missed call instantly” on launch day if the campaign is not approved. The delay is explained in <a href=\"/blog/missed-call-text-delayed-10dlc\">why missed-call texts are delayed</a>.</p>"},
        {"h2": "Use the preview to test the leak path", "html": "<p>On the free homepage preview, open the page on a phone and try to report a leak in one thumb motion. If you cannot, the design is not done. Preview delivery is 2 business days, no card. Launch is typically 5 business days after approval and content.</p>"},
    ],
    "faqs": [
        {"q": "Should a roofing site promise insurance approval?", "a": "No. Document the roof and stay honest. Claim outcomes are not a website feature."},
        {"q": "Do repair and replacement need separate pages?", "a": "Yes. Leak callers and replacement shoppers need different proof and next steps."},
        {"q": "Are roofing plan prices higher at Kinexis?", "a": "No. Published plan prices are the same across trades."},
    ],
}

EN["landscaping-website-cost"] = {
    "lead": "Landscaping website cost splits in two because the business often does. A1 Property Services in Cedar Falls, Iowa, is the live example: recurring maintenance signup stays separate from project quotes for hardscape and design-build. Mixing mow leads into patio consults wastes both. This writeup prices that split.",
    "sections": [
        {"h2": "Route work and project work are different products", "html": "<p>A homeowner joining a mow route wants frequency, ZIP honesty, and a short signup. A patio or planting client wants real yard photos, a consult, and patience. One “landscaping services” page forces both buyers through the wrong form. Building two paths is the main reason a landscaping site needs more than a five-page brochure.</p>"},
        {"h2": "Seasonal cleanups need a short offer, not a new city page", "html": "<p>Spring and fall cleanups can sit on a seasonal block with the week you can actually crew. That is cheaper and more honest than publishing a thin page for every town on the route. If you add snow or irrigation, give those jobs a URL only when you sell them.</p>"},
        {"h2": "Plan fit for landscapers", "html": "<p>Website $97/mo can work for a small route company with a simple signup. Lead System $197/mo fits when estimate calls arrive while the crew is on a property. Plus $297/mo adds Spanish. Own It $1,497 is the file purchase. See <a href=\"/pricing\">pricing</a>, <a href=\"/blog/landscaping-website-pages\">landscaping website pages</a>, <a href=\"/industries/landscaping\">landscaping website design</a>, and the <a href=\"/case-studies/a1-property-services\">A1 Property Services case study</a>.</p>"},
        {"h2": "Gallery cost is really a photo cost", "html": "<p>Before/after yard photos from jobs you finished are the proof. Stock topiary is not. If the crew can photograph this season’s work, the site gets easier to trust without buying a more expensive plan. Lawn-care-only operators should read the <a href=\"/blog/trade-website-cost-guide\">trade website cost guide</a> and the <a href=\"/industries/yard-care\">lawn care industry page</a> rather than copying a design-build sitemap.</p>"},
        {"h2": "What to ask another landscaping web vendor", "html": "<p>Will maintenance and projects have separate calls to action? Will the service area name the towns you crew? Who updates seasonal offers? A cheap site that sends every visitor to one contact form will look inexpensive until the office spends April sorting mow leads out of patio inquiries.</p>"},
        {"h2": "Preview the two paths", "html": "<p>On the free homepage preview, check that a route customer and a project customer can each find a next step without reading the other offer first. Preview delivery is 2 business days, no card.</p>"},
    ],
    "faqs": [
        {"q": "Why separate maintenance and design-build on a landscaping site?", "a": "They attract different buyers and different next steps. Mixing them creates junk leads."},
        {"q": "Is there a live landscaping example?", "a": "Yes. A1 Property Services is a live client site documented on the A1 case study."},
        {"q": "Do landscaping plans cost more than other trades?", "a": "No. Published Kinexis plan prices are the same. Scope follows pages and proof."},
    ],
}

EN["pressure-washing-website-cost"] = {
    "lead": "Pressure washing website cost is not a generic contractor brochure with the trade name swapped in. Soft-wash roof work, house washes, and concrete cleaning are different chemicals, different risks, and different quote questions. This page is written for that mix, because the URL already ranks and the old clone copy did not deserve the visit. Pink Pro Wash in Detroit is a reviewed pressure-washing client; we still do not invent their lead counts here.",
    "sections": [
        {"h2": "Price the site around surfaces, not around a slogan", "html": "<p>A driveway shopper wants square footage, oil stains, and a price range or a fast quote. A house-wash shopper wants siding type, oxidation, and whether you soft-wash. A roof shopper wants algae notes and a clear statement that you do not blast shingles. If those three offers share one “we wash everything” page, the site looks cheap even when the plan is not. Give each surface a path when you sell it.</p>"},
        {"h2": "Package menus vs photo quotes", "html": "<p>Some wash companies publish starter packages: house wash, driveway, fence, combo. Others refuse menus because access, height, and water hookups change the job. Either approach can work if the page is honest. A menu with fake “from $99” numbers you will not honor is worse than a short form that asks for photos. Kinexis will not invent your wash prices; we will structure the page around the quoting method you actually use.</p><table><thead><tr><th>Surface</th><th>What the page must answer</th><th>Useful form fields</th></tr></thead><tbody><tr><td>House / siding</td><td>Soft wash vs high pressure, stories, oxidation</td><td>Stories, siding type, photos</td></tr><tr><td>Concrete</td><td>Oil, rust, gum, square footage</td><td>Surface, size, photos</td></tr><tr><td>Roof / algae</td><td>Method, plant protection, runoff</td><td>Roof type, photos, access notes</td></tr><tr><td>Fleet / storefront</td><td>After-hours window, water access</td><td>Business name, hours, site contact</td></tr></tbody></table>"},
        {"h2": "What a pressure washing website should cost with Kinexis", "html": "<p>The published plans are Website $97/mo, Lead System $197/mo, Plus $297/mo, and Own It $1,497 once. Monthly plans are $0 down. There is no pressure-washing surcharge. A one-truck house-and-driveway operator can often launch on Website if the phone is answered. A crew that misses calls between jobs usually needs Lead System. Spanish pages belong on Plus. File ownership is Own It. Confirm the table on <a href=\"/pricing\">pricing</a>.</p>"},
        {"h2": "Seasonality and route density", "html": "<p>Wash demand clusters around pollen, humidity, and real-estate listing photos. The site should say which months you book tight and which weeks you can take a one-off storefront. If you only run certain ZIPs on certain days, print that. A pretty hero that implies citywide same-day service creates angry first visits. Route honesty is cheaper than refunds.</p>"},
        {"h2": "Photos, runoff, and trust", "html": "<p>Before/after shots of concrete and siding you actually cleaned are the proof. Stock foam on a stranger’s mansion is not. If you protect plants and manage runoff, say how, in plain language. If you do not wash roofs, do not list roof washing to catch the search. The industry hub is <a href=\"/industries/pressure-washing\">pressure washing website design</a>. Page-list questions for other trades live on the <a href=\"/blog/contractor-website-pages-guide\">contractor website pages guide</a>.</p>"},
        {"h2": "Missed calls between jobs", "html": "<p>Wash crews are often on a ladder or behind a machine when the phone rings. Optional missed-call text-back can ask for the surface and a photo, after carrier approval. It is not included for free. Lead System and Plus use a $1/mo second tracking number if needed, plus carrier rates. Website and Own It can add text-back for $97/mo. Approval usually takes 10–15 days and is not guaranteed.</p>"},
        {"h2": "Keep the ranking URL useful", "html": "<p>This article stays on pressure washing website cost, packages, and scope. It is not a city-page farm and not a copy of the plumbing or HVAC cost posts. For a homepage concept, request the free preview: delivered in 2 business days, no card, at <a href=\"/contact\">contact</a>.</p>"},
    ],
    "faqs": [
        {"q": "How much does a pressure washing website cost with Kinexis?", "a": "The published plans are $97/mo, $197/mo, $297/mo, or Own It at $1,497. There is no trade surcharge. Scope follows surfaces, photos, and follow-up tools."},
        {"q": "Should house wash and roof wash share one page?", "a": "Usually no. Methods, risks, and quote questions are different. Split them when you sell both."},
        {"q": "Can I publish wash package prices on the site?", "a": "Yes if you honor them. If every job needs photos, say that and keep the form short."},
        {"q": "Does this page replace the pressure washing industry hub?", "a": "No. The industry hub is for hiring website design. This article is for cost, packages, and scope."},
    ],
}

# Unique pages posts
EN["plumbing-website-pages"] = {
    "lead": "A plumbing website needs a page for the job that is flooding the hallway and a different page for the job that can wait until Saturday. This list is specific to leak, drain, heater, and specialty plumbing work. It is not a swapped copy of the HVAC or roofing page guides.",
    "sections": [
        {"h2": "Homepage: wet floor first, company story second", "html": "<p>The first screen should show tap-to-call, the cities you cover, and whether you handle leaks, drains, and heaters. Preferred Plumbing Solutions keeps that callback path above the fold for Spirit Lake callers. Copy that pattern only if your hours and services match. Do not promise a night tech you do not staff.</p>"},
        {"h2": "Leak and no-water page", "html": "<p>This page is short. Symptom, what the caller should shut off if it is safe, the phone, and the hours you answer. Do not bury the number under a brand video. Link to drains and heaters for people who landed on the wrong URL.</p>"},
        {"h2": "Drain and sewer page", "html": "<p>Clogs, camera work, and main-line issues need their own language. A drain visitor is not calmed by a tankless rebate banner. Say whether you cable, jet, or camera, and what the visit usually includes. Keep pricing language honest: diagnostic fees belong here if you charge them.</p>"},
        {"h2": "Water heater page", "html": "<p>Repair versus replacement, tank versus tankless, and the brands you install. A heater shopper will read. Give them a quote path that asks fuel type and age if you use those details. Link financing only if you finance.</p>"},
        {"h2": "Specialty pages only when you sell the work", "html": "<p>Radiant heat, hydronics, filtration, gas lines, and new-construction rough-in earn URLs when they are real offers. Preferred Plumbing uses separate inquiry paths for radiant, tankless, drains, and hydronics. If you do not do radiant, do not publish a radiant page to look complete.</p>"},
        {"h2": "Area, about, and contact", "html": "<p>One service-area page. An about page with the people who show up. A contact page that still shows the phone. Cost questions belong on <a href=\"/blog/plumber-website-cost\">plumber website cost</a>. Hiring a builder starts at <a href=\"/industries/plumbing\">plumbing website design</a>. The cross-trade list is the <a href=\"/blog/contractor-website-pages-guide\">contractor website pages guide</a>.</p>"},
    ],
    "faqs": [
        {"q": "What pages does a plumbing website need first?", "a": "Homepage, leak/no-water, drains, water heaters, service area, and a contact path with the phone visible."},
        {"q": "Should every plumbing city get a page?", "a": "No. One honest area page is enough unless a location has different operations."},
        {"q": "Where can I see a live plumbing layout?", "a": "Preferred Plumbing Solutions is documented on the Preferred Plumbing case study."},
    ],
}

EN["hvac-website-pages"] = {
    "lead": "An HVAC website needs a repair path for the house that will not cool and a replacement path for the system that is done. Maintenance needs a third door so April is not an empty brochure. This page list is built around those three offers.",
    "sections": [
        {"h2": "Homepage in peak season vs shoulder season", "html": "<p>In July the homepage can lead with no-cool repair and the phone. In April the same homepage should still surface maintenance. A permanent “EMERGENCY ONLY” banner trains replacement shoppers to leave. Keep both doors visible and change emphasis with real seasonality, not with fake countdown timers.</p>"},
        {"h2": "No-cool and no-heat repair pages", "html": "<p>Symptom, service window, phone, and what the tech needs from the caller. If you do not offer nights, say so. Link replacement for people whose system is beyond a repair.</p>"},
        {"h2": "Replacement and install page", "html": "<p>This page can be longer. Efficiency, sizing honesty, brands you install, and a consult form. Financing belongs here only if you offer it. Photos of equipment you set, not manufacturer lifestyle ads.</p>"},
        {"h2": "Maintenance or membership page", "html": "<p>What the visit includes, how often, and how to join. This is the page that keeps the site useful when the weather is boring. If you do not sell maintenance, skip the page rather than inventing a club.</p>"},
        {"h2": "Indoor air or duct pages only if you sell them", "html": "<p>Duct cleaning, IAQ gadgets, and zoning earn URLs when they are real offers. Do not add them as SEO decoration. Cost notes live on <a href=\"/blog/hvac-website-cost\">HVAC website cost</a>. The hire page is <a href=\"/industries/hvac\">HVAC website design</a>.</p>"},
        {"h2": "Area and proof", "html": "<p>Name the towns you crew. Show real installs. Put license language you can support near the phone. Cross-trade architecture is on the <a href=\"/blog/contractor-website-pages-guide\">contractor website pages guide</a>.</p>"},
    ],
    "faqs": [
        {"q": "Should HVAC repair and replacement share a page?", "a": "No. No-cool callers and replacement shoppers need different proof and next steps."},
        {"q": "Is a maintenance page optional?", "a": "Only if you do not sell maintenance. If you do, give it a URL."},
        {"q": "Do I need a page for every city in the metro?", "a": "No. Publish one honest service-area page."},
    ],
}

EN["electrician-website-pages"] = {
    "lead": "An electrician website has to separate the caller who smells something burning from the homeowner pricing an EV charger. Those are different pages, different proof, and different forms. This list is written for that split.",
    "sections": [
        {"h2": "Homepage: urgent path plus planned work", "html": "<p>Show the phone, the license language you can support, and the jobs you want: troubleshooting, panels, EV, lighting, or commercial. Do not hide the urgent path behind a gallery of pendant lights.</p>"},
        {"h2": "Troubleshooting and repair page", "html": "<p>Dead outlets, tripping breakers, and partial power. Phone first. Tell people what not to touch if it is safe to say so. Keep the form short.</p>"},
        {"h2": "Panel upgrade page", "html": "<p>When a panel is full, buyers want process, inspection notes, and photos of tidy replacements. This page can be longer than the troubleshooting page. A consult form can ask about home age and known issues.</p>"},
        {"h2": "EV charger page", "html": "<p>Level 2 installs need a site check. Ask about panel capacity and parking location. Do not promise a same-day install if the utility or the panel will not allow it.</p>"},
        {"h2": "Commercial page only if you take that work", "html": "<p>Tenant improvements and service calls for businesses need insurance and scheduling notes. If you are residential only, skip the page. Cost notes are on <a href=\"/blog/electrician-website-cost\">electrician website cost</a>. Hiring starts at <a href=\"/industries/electrical\">electrician website design</a>.</p>"},
        {"h2": "Area, about, contact", "html": "<p>One area page. Real crew photos. Contact that still shows the phone. Cross-trade rules live on the <a href=\"/blog/contractor-website-pages-guide\">contractor website pages guide</a>.</p>"},
    ],
    "faqs": [
        {"q": "Does an electrician website need an EV charger page?", "a": "Yes if you install chargers. Those buyers ask different questions than a troubleshooting caller."},
        {"q": "Where should license information appear?", "a": "Near the phone on the homepage and contact areas, not only on About."},
        {"q": "Should commercial and residential share one page?", "a": "Only if you truly sell both the same way. Most shops should split them."},
    ],
}

EN["roofing-website-pages"] = {
    "lead": "A roofing website needs a leak path, a replacement path, and storm language that does not promise insurance outcomes. This page list is written for that mix, including the photo proof roof buyers actually scroll for.",
    "sections": [
        {"h2": "Homepage after a storm vs a quiet month", "html": "<p>After hail, the homepage should make leak reporting obvious. In a quiet month, replacement and inspection should still be findable. Do not leave a permanent disaster banner up in October if you are trying to sell replacements.</p>"},
        {"h2": "Leak and repair page", "html": "<p>Phone, inspection window, and what the homeowner should do if water is entering. Keep it short. Link replacement for roofs that are done.</p>"},
        {"h2": "Replacement page", "html": "<p>Materials you install, tear-off vs overlay honesty, timeline, and cleanup. Gallery of roofs you finished. A consult form can ask roof age and material if you use those details.</p>"},
        {"h2": "Storm documentation page", "html": "<p>Explain that you inspect and document. Do not promise the claim will be paid. Homeowners can smell that promise. Photos of your crew on a roof beat a stock hail graphic.</p>"},
        {"h2": "Materials or commercial pages only when real", "html": "<p>Metal, tile, flat roofs, or commercial work earn URLs when you sell them. Cost notes are on <a href=\"/blog/roofing-website-cost\">roofing website cost</a>. Hiring starts at <a href=\"/industries/roofing\">roofing website design</a>.</p>"},
        {"h2": "Area and contact", "html": "<p>Name the counties you crew. Keep the phone on every roofing page. Cross-trade architecture is on the <a href=\"/blog/contractor-website-pages-guide\">contractor website pages guide</a>.</p>"},
    ],
    "faqs": [
        {"q": "Should a roofing site have a storm page?", "a": "Yes if you work storms. Keep the language about inspection and documentation, not claim promises."},
        {"q": "Do leak repair and replacement need separate pages?", "a": "Yes. Those visitors need different proof and next steps."},
        {"q": "Can I use manufacturer photos as my gallery?", "a": "No. Show roofs you finished."},
    ],
}

EN["landscaping-website-pages"] = {
    "lead": "A landscaping website needs a maintenance signup path and a project consult path. A1 Property Services in Cedar Falls keeps those doors separate so mow leads do not land in patio inquiries. This page list follows that split.",
    "sections": [
        {"h2": "Homepage: which offer pays most weeks?", "html": "<p>Lead with the offer that fills the calendar, but keep the other offer findable. A route company that hides design-build loses project deposits. A design-build firm that hides maintenance loses recurring work. The homepage should not pretend those buyers are the same person.</p>"},
        {"h2": "Maintenance and mow-route page", "html": "<p>Frequency, what a visit includes, ZIP or town honesty, and a short signup. Pet-waste or fertilization belong here only if you sell them. Photos of real lawns you service beat stock turf.</p>"},
        {"h2": "Design-build and hardscape page", "html": "<p>Patios, plantings, walls, and drainage. This page needs a gallery and a consult form. Process notes help: site visit, design, install. Do not force this buyer through a weekly-mow form.</p>"},
        {"h2": "Seasonal cleanup page", "html": "<p>Spring and fall cleanups can be a short offer with the weeks you crew. Snow or irrigation get pages only if you sell them. Lawn-care-only operators should use the <a href=\"/industries/yard-care\">lawn care hub</a> and the <a href=\"/blog/contractor-website-pages-guide\">pages guide</a>.</p>"},
        {"h2": "Gallery and proof", "html": "<p>Before/after yards from Cedar Falls or your own towns. A1 Property Services uses real job photos rather than stock art. Copy that standard. Cost notes are on <a href=\"/blog/landscaping-website-cost\">landscaping website cost</a>. Hiring starts at <a href=\"/industries/landscaping\">landscaping website design</a>. The live build is on the <a href=\"/case-studies/a1-property-services\">A1 case study</a>.</p>"},
        {"h2": "Area and contact", "html": "<p>Name the towns on the route. Keep project consults from promising a start date you cannot crew. Cross-trade rules live on the <a href=\"/blog/contractor-website-pages-guide\">contractor website pages guide</a>.</p>"},
    ],
    "faqs": [
        {"q": "Should maintenance and design-build share one landscaping page?", "a": "No. Route signup and project consults are different next steps."},
        {"q": "What pages does a landscaping website need first?", "a": "Homepage, maintenance, projects, gallery, service area, and contact."},
        {"q": "Is there a live landscaping example?", "a": "Yes. A1 Property Services is documented on the A1 case study."},
    ],
}

# Spanish counterparts — unique, not sentence-swapped clones of a single template.
def es_post(slug, category, title, seo, excerpt, lead, sections):
    return {
        "slug": slug,
        "category": category,
        "title": title,
        "seoTitle": seo,
        "excerpt": excerpt,
        "lead": lead,
        "sections": [{"h2": h, "html": html} for h, html in sections],
    }

ES["trade-website-cost-guide"] = es_post(
    "trade-website-cost-guide",
    "Consejos",
    "Guía de costo de sitios web por oficio",
    "Guía de costo web por oficio",
    "Cómo leer el costo de un sitio web de oficio: planes publicados, páginas reales y seguimiento. Sin promedios inventados ni recargos ocultos por especialidad.",
    "El precio de un sitio de oficio se entiende mejor en tres cifras: el plan publicado de Kinexis, las páginas que tus trabajos realmente necesitan y las herramientas de seguimiento que usarás desde la camioneta. Esta guía recorre esas cifras para plomería, HVAC, electricidad, techos, paisajismo y otros oficios. Los dólares del plan viven en precios; aquí se explica por qué dos contratistas pueden comprar el mismo plan y necesitar alcances distintos.",
    [
        ("Empieza por el plan publicado y luego mide el alcance", "<p>Kinexis publica Website a $97/mes, Lead System a $197/mes, Plus a $297/mes y Own It a $1,497 una vez. Los planes mensuales son $0 de entrada. Cada opción empieza con una vista previa gratis del inicio en 2 días hábiles, sin tarjeta. Esas cifras no cambian porque el taller sea de plomería o de pintura. Cambia cuántos trabajos distintos necesitan URL, cuántas fotos reales puedes mostrar y si las llamadas perdidas son una fuga semanal.</p><p>Las inclusiones están en <a href=\"/pricing\">planes y precios</a>.</p>"),
        ("Por qué el oficio cambia el alcance aunque el plan no cambie", "<p>Un taller de drenajes que también vende calentadores necesita más URLs que un servicio de una sola oferta. Un HVAC que vive de julio igual necesita mantenimiento en abril. Un paisajista con rutas de corte y patios opera dos negocios con una cuadrilla. Las páginas extra en Website cuestan $99 cada una. Eso es alcance, no un recargo secreto por oficio.</p>"),
        ("Cuentas a 24 meses sin promedios inventados", "<p>Con tarifas publicadas: Website suma $1,164 el primer año y $2,328 en 24 meses. Lead System, $2,364 y $4,728. Plus, $3,564 y $7,128. Own It es $1,497, más Site Care opcional a $39/mes después de los 12 meses incluidos. Impuestos, tarifas del operador y el segundo número de $1/mes van aparte.</p>"),
        ("Oficios que conservan su propia guía de costo", "<p>Usa <a href=\"/blog/plumber-website-cost\">costo de sitio para plomeros</a>, <a href=\"/blog/hvac-website-cost\">costo HVAC</a>, <a href=\"/blog/electrician-website-cost\">costo para electricistas</a>, <a href=\"/blog/roofing-website-cost\">costo de techos</a>, <a href=\"/blog/landscaping-website-cost\">costo de paisajismo</a> y <a href=\"/blog/pressure-washing-website-cost\">costo de lavado a presión</a>. Puertas de garaje, pintura, remodelación, albercas, vidrios, césped, chatarra y árboles empiezan aquí y luego abren su <a href=\"/industries\">página de industria</a>.</p>"),
        ("Lo que una cotización barata suele omitir", "<p>Pregunta quién escribe las páginas, quién hospeda el sitio, cómo se piden cambios y si puedes llevarte los archivos. El SEO continuo se cotiza aparte. El texto por llamada perdida es opcional, pide línea dedicada y espera aprobación del operador, normalmente 10–15 días, sin garantía.</p>"),
        ("Usa la vista previa antes de elegir plan", "<p>Envía nombre, oficio y ciudad. El concepto del inicio llega en 2 días hábiles. Tras aprobar y enviar el contenido, el sitio completo suele lanzarse en 5 días hábiles, por escrito. Empieza en <a href=\"/contact\">contacto</a>.</p>"),
    ],
)

ES["contractor-website-pages-guide"] = es_post(
    "contractor-website-pages-guide",
    "Diseño",
    "Guía de páginas esenciales para contratistas",
    "Páginas web esenciales para contratistas",
    "Qué páginas necesita un sitio de contratista: inicio, servicios con URL propia, zona honesta y contacto con el teléfono visible. Sin clones de ciudad.",
    "Un sitio de contratista consigue llamadas cuando cada trabajo que paga las cuentas tiene una página que un desconocido puede terminar en el celular. Esta guía es la lista de páginas: qué va en el inicio, qué servicio merece URL y qué clones de ciudad hay que rechazar.",
    [
        ("El mínimo que todavía se siente completo", "<p>La mayoría de oficios puede lanzar con inicio, dos o tres servicios, zona, acerca de y un contacto con el teléfono primero. Website incluye hasta 5 páginas, Lead System hasta 10, Plus hasta 20 en inglés y español, Own It hasta 10. Las páginas extra en Website cuestan $99.</p>"),
        ("Inicio: nombra el trabajo, la zona y el siguiente paso", "<p>La primera pantalla móvil debe decir qué haces, dónde y cómo llamar. Si no contestas de noche, no imprimas 24/7. Pon prueba real junto al teléfono.</p>"),
        ("Cuándo un servicio merece URL propia", "<p>Dale página propia cuando la pregunta del cliente es distinta. Una fuga no es una remodelación. Un no-enfría no es un cambio de equipo. Las listas por oficio siguen en <a href=\"/blog/plumbing-website-pages\">páginas de plomería</a>, <a href=\"/blog/hvac-website-pages\">páginas HVAC</a>, <a href=\"/blog/electrician-website-pages\">páginas de electricistas</a>, <a href=\"/blog/roofing-website-pages\">páginas de techos</a> y <a href=\"/blog/landscaping-website-pages\">páginas de paisajismo</a>.</p>"),
        ("Zona de servicio sin páginas puerta", "<p>Una página honesta con las ciudades que sí cubres vale más que veinte copias que solo cambian el nombre del pueblo.</p>"),
        ("Formularios, fotos y prueba", "<p>Las páginas de emergencia lideran con llamar. El trabajo planeado puede usar un formulario corto. No inventes reseñas. Lead System y Plus pueden pedir la reseña después del trabajo.</p>"),
        ("Esta guía no sustituye el hub de industria", "<p>Abre <a href=\"/industries\">industrias</a> cuando vas a contratar. Quédate aquí cuando decides URLs. El costo está en la <a href=\"/blog/trade-website-cost-guide\">guía de costo por oficio</a>.</p>"),
    ],
)

# Spanish retained cost posts — each with distinct structure
ES["plumber-website-cost"] = es_post(
    "plumber-website-cost", "Consejos",
    "Cuánto cuesta un sitio web de plomería",
    "Costo de sitio web para plomeros",
    "Costo de un sitio de plomería según páginas de fugas, drenajes y calentadores, con planes publicados de Kinexis y el caso de Preferred Plumbing.",
    "Un sitio de plomería se cotiza por los trabajos con el piso mojado que necesitas explicar, no por un paquete mítico. Preferred Plumbing Solutions en Spirit Lake, Idaho, muestra el corte: devolución de llamada de emergencia arriba y caminos distintos para radiante, tankless, drenajes e hidrónica.",
    [
        ("Qué mueve el presupuesto de un sitio de plomería", "<p>Fugas, drenajes y calentadores atraen llamadas distintas. Si comparten un solo bloque de “servicios”, el visitante de emergencia sigue buscando. Fotos reales del camión y de trabajos terminados valen más que llaves de stock.</p>"),
        ("Qué plan encaja en un taller de plomería", "<p>Website $97/mes si ya contestas. Lead System $197/mes si pierdes llamadas. Plus $297/mes para inglés y español. Own It $1,497. Los mensuales son $0 de entrada. Ver <a href=\"/pricing\">precios</a>, el <a href=\"/case-studies/preferred-plumbing\">caso Preferred Plumbing</a> y <a href=\"/industries/plumbing\">diseño web para plomeros</a>.</p>"),
        ("El horario también es parte del costo", "<p>Si el taller cierra el sábado, el sitio debe decirlo. Prometer 24/7 no es una mejora de diseño. El texto opcional por llamada perdida cubre el momento en que no puedes contestar, tras aprobación del operador.</p>"),
        ("Páginas que cambian la cotización", "<p>Arma la lista con <a href=\"/blog/plumbing-website-pages\">páginas de un sitio de plomería</a>. Cinco páginas pueden bastar; un taller con filtración o gas se queda corto pronto.</p>"),
        ("Cómo comparar otras cotizaciones", "<p>Pide páginas, redacción, hosting, cambios y propiedad de archivos por escrito. Una tarifa baja sin páginas de drenaje no es más barata: está incompleta.</p>"),
        ("Primero la vista previa", "<p>La vista previa gratis llega en 2 días hábiles, sin tarjeta. El lanzamiento suele ser 5 días hábiles después de aprobar y enviar contenido.</p>"),
    ],
)

ES["hvac-website-cost"] = es_post(
    "hvac-website-cost", "Consejos",
    "Cuánto cuesta un sitio web de HVAC",
    "Costo de un sitio web de HVAC",
    "Costo de un sitio HVAC según reparación, reemplazo y mantenimiento. Planes publicados de Kinexis, sin promedios inventados de temporada.",
    "El costo de un sitio HVAC es matemática de temporada. Una llamada de no-enfría en julio y una cotización de reemplazo en octubre no usan la misma página. Un sitio que solo grita emergencia se ve vacío en abril.",
    [
        ("Tres ofertas HVAC, tres costos de página", "<p>Reparación quiere teléfono. Reemplazo quiere notas de eficiencia y consulta. Mantenimiento quiere un plan para unirse. Meter las tres en una URL hace que el sitio se vea ocupado y igual pierda la cotización.</p>"),
        ("Las páginas de temporada baja también se pagan", "<p>Si el sitio no tiene nada que decir cuando el clima es suave, pagaste un folleto de julio. Una página de mantenimiento es alcance, no una excusa para clonar ciudades.</p>"),
        ("Plan para talleres HVAC", "<p>Website $97/mes, Lead System $197/mes, Plus $297/mes, Own It $1,497. Ver <a href=\"/pricing\">precios</a>, <a href=\"/blog/hvac-website-pages\">páginas HVAC</a> y <a href=\"/industries/hvac\">diseño web HVAC</a>.</p>"),
        ("Qué no comprar en una cotización HVAC", "<p>Evita familias de stock junto a un condensador que no es tuyo y el sello 24/7 si nadie está de guardia. Fotos reales de equipos que instalaste valen más que un tema barato.</p>"),
        ("Seguimiento en ola de calor", "<p>El texto por llamada perdida es opcional y espera al operador. No prometas un mensaje el día uno si la campaña no está aprobada.</p>"),
        ("Mira el inicio antes de la factura", "<p>La vista previa gratis llega en 2 días hábiles. Comprueba que reparación y reemplazo se vean en el celular.</p>"),
    ],
)

ES["electrician-website-cost"] = es_post(
    "electrician-website-cost", "Consejos",
    "Cuánto cuesta un sitio web de electricista",
    "Costo de sitio web para electricistas",
    "Costo de un sitio para electricistas según tableros, cargadores EV y diagnóstico. Planes publicados de Kinexis, sin recargo por oficio.",
    "El costo de un sitio de electricista sigue los trabajos que no pueden esperar: olor a quemado, tableros muertos e instalaciones de cargador EV que necesitan visita. Una portada bonita que nunca menciona tableros deja invisible el trabajo caro.",
    [
        ("Tablero, EV y diagnóstico son compras distintas", "<p>Quien tiene un breaker que salta no compra igual que quien agrega un cargador Level 2. Si las tres ofertas comparten un párrafo, pagarás anuncios que aterrizan en una página vaga.</p>"),
        ("Licencia y seguro son parte del producto", "<p>Los compradores buscan licencia antes de leer una historia larga. Pon solo credenciales que puedas sostener, junto al teléfono.</p>"),
        ("Qué plan encaja", "<p>Website $97/mes, Lead System $197/mes, Plus $297/mes, Own It $1,497. Ver <a href=\"/pricing\">precios</a>, <a href=\"/blog/electrician-website-pages\">páginas para electricistas</a> y <a href=\"/industries/electrical\">diseño web para electricistas</a>.</p>"),
        ("Comercial y residencial cambian la lista", "<p>Si solo cableas casas, no publiques una página comercial para parecer más grande. Si haces ambos, dales caminos distintos.</p>"),
        ("Cómo comparar cotizaciones eléctricas", "<p>Pregunta si incluye páginas de tablero, EV y diagnóstico o un solo bloque de servicios. Pregunta quién hospeda el sitio cuando una tormenta no deja de sonar el teléfono.</p>"),
        ("Revisa la primera pantalla", "<p>La vista previa gratis en 2 días hábiles debe mostrar teléfono, trabajos y zona. Si esconde la ruta urgente, dilo antes de pagar.</p>"),
    ],
)

ES["roofing-website-cost"] = es_post(
    "roofing-website-cost", "Consejos",
    "Cuánto cuesta un sitio web de techos",
    "Costo de un sitio web de techos",
    "Costo de un sitio de techos según goteras, reemplazo y documentación de tormenta. Planes publicados, sin estadísticas inventadas de leads.",
    "El costo de un sitio de techos lo marcan las semanas de tormenta y los meses de reemplazo. Quien tiene una gotera necesita teléfono. Quien cotiza un techo nuevo necesita materiales y fotos de trabajos tuyos. El lenguaje de seguros tiene que ser honesto.",
    [
        ("Reparación, reemplazo y documentación", "<p>La página de gotera debe ser corta y llamable. La de reemplazo muestra materiales y limpieza. La de tormenta puede decir que documentas daños; no debe prometer el resultado del reclamo.</p>"),
        ("Las fotos son un costo real", "<p>Los compradores buscan fotos de tear-off y cumbreras terminadas. Un catálogo de tejas no cuenta como tu trabajo.</p>"),
        ("Plan para compañías de techos", "<p>Website $97/mes, Lead System $197/mes, Plus $297/mes, Own It $1,497. Ver <a href=\"/pricing\">precios</a>, <a href=\"/blog/roofing-website-pages\">páginas de techos</a> y <a href=\"/industries/roofing\">diseño web de techos</a>.</p>"),
        ("Qué debe desglosar la cotización", "<p>Páginas de reparación y reemplazo, galería real, zona honesta, hosting y reglas de cambios. Los clones de ciudad después de cada mapa de granizo no son una partida que recomendemos.</p>"),
        ("Seguimiento en semana de tormenta", "<p>El texto por llamada perdida sigue esperando al operador. No imprimas que texteas al instante si la campaña no está aprobada.</p>"),
        ("Prueba la ruta de la gotera", "<p>En la vista previa, abre el sitio en el celular e intenta reportar una gotera con un pulgar. La vista previa llega en 2 días hábiles.</p>"),
    ],
)

ES["landscaping-website-cost"] = es_post(
    "landscaping-website-cost", "Consejos",
    "Cuánto cuesta un sitio web de paisajismo",
    "Costo de sitio web de paisajismo",
    "Costo de un sitio de paisajismo cuando el mantenimiento recurrente y los proyectos de diseño no pueden compartir el mismo formulario.",
    "El costo de un sitio de paisajismo se parte en dos porque el negocio a menudo también. A1 Property Services en Cedar Falls, Iowa, separa el alta a mantenimiento de las cotizaciones de hardscape y diseño. Mezclar leads de corte con consultas de patio desperdicia ambos.",
    [
        ("Ruta y proyecto son productos distintos", "<p>Quien entra a una ruta de corte quiere frecuencia y código postal. Quien cotiza un patio quiere fotos reales y una consulta. Una sola página de “servicios” obliga a ambos al formulario equivocado.</p>"),
        ("Las limpiezas de temporada no necesitan páginas de ciudad", "<p>Un bloque estacional con las semanas que sí tienes cuadrilla es más honesto que una página delgada por cada pueblo de la ruta.</p>"),
        ("Plan para paisajistas", "<p>Website $97/mes, Lead System $197/mes, Plus $297/mes, Own It $1,497. Ver <a href=\"/pricing\">precios</a>, <a href=\"/blog/landscaping-website-pages\">páginas de paisajismo</a>, <a href=\"/industries/landscaping\">diseño web de paisajismo</a> y el <a href=\"/case-studies/a1-property-services\">caso A1</a>.</p>"),
        ("La galería es en realidad un costo de fotos", "<p>Antes y después de patios que sí terminaste. El topiario de stock no cuenta. Operadores solo de césped deben leer la <a href=\"/blog/trade-website-cost-guide\">guía de costo por oficio</a> y <a href=\"/industries/yard-care\">cuidado de jardín</a>.</p>"),
        ("Qué preguntar a otro proveedor", "<p>¿Mantenimiento y proyectos tendrán llamados distintos? ¿La zona nombra los pueblos que sí recorres? Un sitio barato con un solo formulario sale caro en abril.</p>"),
        ("Revisa los dos caminos en la vista previa", "<p>Un cliente de ruta y uno de proyecto deben encontrar su siguiente paso. La vista previa llega en 2 días hábiles, sin tarjeta.</p>"),
    ],
)

ES["pressure-washing-website-cost"] = es_post(
    "pressure-washing-website-cost", "Consejos",
    "Cuánto cuesta un sitio de lavado a presión",
    "Costo web de lavado a presión",
    "Costo, paquetes y alcance de un sitio de lavado a presión: casa, concreto y techo no se cotizan igual. Planes publicados de Kinexis.",
    "El costo de un sitio de lavado a presión no es un folleto genérico con el oficio cambiado. El lavado suave de techos, el de casas y el de concreto usan químicos, riesgos y preguntas distintas. Esta página está escrita para esa mezcla.",
    [
        ("Cotiza el sitio por superficies, no por un eslogan", "<p>Un camino de entrada pregunta metros y manchas de aceite. Una casa pregunta tipo de revestimiento. Un techo pregunta algas y que no vas a disparar las tejas. Si las tres ofertas comparten “lavamos todo”, el sitio se ve barato.</p>"),
        ("Menús de paquetes frente a cotización con fotos", "<p>Algunas compañías publican paquetes. Otras piden fotos porque el acceso cambia el trabajo. Cualquiera sirve si es honesto. Kinexis no inventa tus precios de lavado; ordena la página según cómo cotizas de verdad.</p>"),
        ("Cuánto cuesta con Kinexis", "<p>Website $97/mes, Lead System $197/mes, Plus $297/mes, Own It $1,497. Sin recargo por lavado a presión. Ver <a href=\"/pricing\">precios</a> y <a href=\"/industries/pressure-washing\">diseño web de lavado a presión</a>.</p>"),
        ("Temporada y densidad de ruta", "<p>La demanda se agrupa con polen, humedad y fotos de venta de casas. Si solo cubres ciertos códigos postales ciertos días, dilo.</p>"),
        ("Fotos, escorrentía y confianza", "<p>Antes y después de concreto y revestimiento que sí lavaste. Si no lavas techos, no los listes para atrapar la búsqueda. La lista de páginas de otros oficios está en la <a href=\"/blog/contractor-website-pages-guide\">guía de páginas</a>.</p>"),
        ("Llamadas perdidas entre trabajos", "<p>Las cuadrillas suelen estar en una escalera cuando suena el teléfono. El texto opcional puede pedir la superficie y una foto, tras aprobación del operador. No va gratis.</p>"),
        ("Que la URL siga siendo útil", "<p>Este artículo se queda en costo, paquetes y alcance del lavado a presión. Pide la vista previa gratis en <a href=\"/contact\">contacto</a>: 2 días hábiles, sin tarjeta.</p>"),
    ],
)

ES["plumbing-website-pages"] = es_post(
    "plumbing-website-pages", "Diseño",
    "Qué páginas necesita un sitio de plomería",
    "Páginas de un sitio web de plomería",
    "Lista de páginas para un sitio de plomería: fugas, drenajes, calentadores y especialidades, sin clones de ciudad ni un solo bloque de servicios.",
    "Un sitio de plomería necesita una página para el trabajo que inunda el pasillo y otra para el que puede esperar al sábado. Esta lista es específica de fugas, drenajes, calentadores y especialidades.",
    [
        ("Inicio: primero el piso mojado", "<p>La primera pantalla muestra llamar, las ciudades y si atiendes fugas, drenajes y calentadores. Preferred Plumbing Solutions deja esa devolución arriba para Spirit Lake. No prometas un técnico de noche que no tienes.</p>"),
        ("Página de fugas y falta de agua", "<p>Síntoma, qué cerrar si es seguro, teléfono y horario. No entierres el número bajo un video de marca.</p>"),
        ("Página de drenajes", "<p>Tapones, cámara y línea principal. Quien tiene un drenaje no se calma con un banner de tankless. Di si cableas, hidrojet o usas cámara.</p>"),
        ("Página de calentadores", "<p>Reparar o cambiar, tanque o tankless, marcas que instalas. El financiamiento solo si de verdad financias.</p>"),
        ("Especialidades solo si las vendes", "<p>Radiante, hidrónica, filtración y gas ganan URL cuando son ofertas reales. Preferred Plumbing separa esos caminos. Si no haces radiante, no publiques esa página.</p>"),
        ("Zona, acerca de y contacto", "<p>Una página de zona. El costo está en <a href=\"/blog/plumber-website-cost\">costo para plomeros</a>. Contratar empieza en <a href=\"/industries/plumbing\">diseño web para plomeros</a>.</p>"),
    ],
)

ES["hvac-website-pages"] = es_post(
    "hvac-website-pages", "Diseño",
    "Qué páginas necesita un sitio de HVAC",
    "Páginas de un sitio web de HVAC",
    "Páginas HVAC para reparación, reemplazo y mantenimiento, con un inicio que sirva en julio y también en abril.",
    "Un sitio HVAC necesita un camino de reparación para la casa que no enfría y un camino de reemplazo para el equipo que ya no da. El mantenimiento necesita una tercera puerta.",
    [
        ("Inicio en temporada alta y baja", "<p>En julio puede liderar el no-enfría. En abril el mismo inicio debe mostrar mantenimiento. Un banner eterno de solo emergencia ahuyenta al que cotiza reemplazo.</p>"),
        ("Páginas de no-enfría y no-calienta", "<p>Síntoma, ventana de servicio, teléfono. Si no hay noches, dilo. Enlaza reemplazo cuando el equipo ya no da.</p>"),
        ("Página de reemplazo", "<p>Eficiencia, marcas, consulta. Financiamiento solo si lo ofreces. Fotos de equipos que instalaste.</p>"),
        ("Página de mantenimiento", "<p>Qué incluye la visita y cómo unirse. Si no vendes mantenimiento, no inventes un club.</p>"),
        ("Calidad de aire solo si la vendes", "<p>Ductos y zonificación ganan URL cuando son reales. El costo está en <a href=\"/blog/hvac-website-cost\">costo HVAC</a>. El hub es <a href=\"/industries/hvac\">diseño web HVAC</a>.</p>"),
        ("Zona y prueba", "<p>Nombra los pueblos. Muestra instalaciones reales. La arquitectura general está en la <a href=\"/blog/contractor-website-pages-guide\">guía de páginas</a>.</p>"),
    ],
)

ES["electrician-website-pages"] = es_post(
    "electrician-website-pages", "Diseño",
    "Qué páginas necesita un sitio de electricista",
    "Páginas web para electricistas",
    "Páginas para electricistas: diagnóstico urgente, tableros, cargadores EV y comercial solo si vendes ese trabajo.",
    "Un sitio de electricista tiene que separar a quien huele a quemado de quien cotiza un cargador EV. Son páginas, pruebas y formularios distintos.",
    [
        ("Inicio: ruta urgente y trabajo planeado", "<p>Muestra teléfono, licencia que puedas sostener y los trabajos que quieres. No escondas la urgencia detrás de una galería de lámparas.</p>"),
        ("Página de diagnóstico", "<p>Contactos muertos, breakers y falta parcial de luz. Teléfono primero. Formulario corto.</p>"),
        ("Página de tablero", "<p>Proceso, inspección y fotos de reemplazos ordenados. El formulario puede preguntar la edad de la casa.</p>"),
        ("Página de cargador EV", "<p>Las instalaciones Level 2 piden visita. Pregunta capacidad del tablero. No prometas instalación el mismo día si el tablero no da.</p>"),
        ("Comercial solo si lo tomas", "<p>Si eres solo residencial, omite la página. El costo está en <a href=\"/blog/electrician-website-cost\">costo para electricistas</a>. El hub es <a href=\"/industries/electrical\">diseño web para electricistas</a>.</p>"),
        ("Zona y contacto", "<p>Una página de zona y fotos reales de la cuadrilla. Reglas generales en la <a href=\"/blog/contractor-website-pages-guide\">guía de páginas</a>.</p>"),
    ],
)

ES["roofing-website-pages"] = es_post(
    "roofing-website-pages", "Diseño",
    "Qué páginas necesita un sitio de techos",
    "Páginas de un sitio web de techos",
    "Páginas de techos para goteras, reemplazo y tormentas, con fotos de trabajos reales y sin promesas de seguros.",
    "Un sitio de techos necesita un camino de gotera, un camino de reemplazo y un lenguaje de tormenta que no prometa el resultado del seguro.",
    [
        ("Inicio después de tormenta y en mes quieto", "<p>Tras el granizo, reportar una gotera debe ser obvio. En un mes quieto, reemplazo e inspección deben seguir visibles.</p>"),
        ("Página de gotera", "<p>Teléfono, ventana de inspección y qué hacer si entra agua. Corta. Enlaza reemplazo si el techo ya no da.</p>"),
        ("Página de reemplazo", "<p>Materiales, tear-off honesto, plazos y limpieza. Galería de techos que terminaste.</p>"),
        ("Página de documentación de tormenta", "<p>Di que inspeccionas y documentas. No prometas que pagarán el reclamo.</p>"),
        ("Materiales o comercial solo si son reales", "<p>Metal, teja o trabajo comercial ganan URL cuando los vendes. El costo está en <a href=\"/blog/roofing-website-cost\">costo de techos</a>. El hub es <a href=\"/industries/roofing\">diseño web de techos</a>.</p>"),
        ("Zona y contacto", "<p>Nombra los condados. Deja el teléfono en cada página de techos. Arquitectura general en la <a href=\"/blog/contractor-website-pages-guide\">guía de páginas</a>.</p>"),
    ],
)

ES["landscaping-website-pages"] = es_post(
    "landscaping-website-pages", "Diseño",
    "Qué páginas necesita un sitio de paisajismo",
    "Páginas web de paisajismo",
    "Páginas de paisajismo que separan el alta a mantenimiento de la consulta de proyectos, con galería de patios reales.",
    "Un sitio de paisajismo necesita un alta a mantenimiento y una consulta de proyecto. A1 Property Services en Cedar Falls mantiene esas puertas separadas.",
    [
        ("Inicio: qué oferta llena más semanas", "<p>Lidera con lo que llena el calendario, pero deja visible la otra oferta. Una empresa de rutas que esconde el diseño pierde depósitos. Un estudio de diseño que esconde el mantenimiento pierde lo recurrente.</p>"),
        ("Página de mantenimiento", "<p>Frecuencia, qué incluye la visita, códigos postales honestos y un alta corta. Fotos de céspedes que sí atiendes.</p>"),
        ("Página de diseño y hardscape", "<p>Patios, plantaciones y drenaje. Galería y consulta. No fuerces a este comprador por un formulario de corte semanal.</p>"),
        ("Página de limpieza de temporada", "<p>Primavera y otoño pueden ser una oferta corta. Nieve o riego solo si los vendes. Operadores solo de césped: <a href=\"/industries/yard-care\">cuidado de jardín</a>.</p>"),
        ("Galería y prueba", "<p>Antes y después reales. El costo está en <a href=\"/blog/landscaping-website-cost\">costo de paisajismo</a>. El hub es <a href=\"/industries/landscaping\">diseño web de paisajismo</a>. El caso vivo es <a href=\"/case-studies/a1-property-services\">A1</a>.</p>"),
        ("Zona y contacto", "<p>Nombra los pueblos de la ruta. No prometas una fecha de inicio que la cuadrilla no puede cumplir.</p>"),
    ],
)

emit_en(ROOT / "src/data/retained-trade-posts.ts", "RETAINED_TRADE_POSTS", EN)
emit_es(ROOT / "src/i18n/retained-es-trade-posts.ts", "RETAINED_ES_TRADE_POSTS", ES)
print(f"wrote {len(EN)} EN posts and {len(ES)} ES posts")
