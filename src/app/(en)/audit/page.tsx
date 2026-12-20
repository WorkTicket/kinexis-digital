import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import Form from "@/components/Form";
import { Icon, PageHero, Section } from "@/components/ui";
import { PageSchema } from "@/components/JsonLd";

export const metadata = pageMetadata("audit");
const ASIDE = [
  ["Page Speed", "We check how quickly main pages open for visitors on phones and computers.", "audit-speed"],
  ["Search Setup", "We review titles, headings, indexing, and the basic signals Google reads.", "search-optimized"],
  ["Phone Experience", "We look at how the site fits, reads, and works on a smaller phone screen.", "audit-mobile"],
  ["Calls And Forms", "We check whether visitors can tell how to call, ask a question, or get a quote.", "audit-conversion"],
] as const;

export default function Page() {
  return (
    <>
      <PageSchema page="audit" />
      <PageHero h1="Get A Clear List Of Website Fixes" mark="Website Fixes" sub="Send us the link. We’ll review it and tell you which changes deserve attention first." image="website-audit" imageAlt="Audit dashboard with a magnifying glass and checklist" />
      <Section>
        <div className="contact-grid contact-grid--split">
          <div className="form-shell">
            <h2 className="card-title">Request Your Free Audit</h2>
            <p className="muted">Share the URL and we’ll send a clear priority list — no card required.</p>
            <Form button="Request My Audit" conversion="audit" metaForm="audit" hiddenFields={{ topic: "audit" }} fields={[
              { label: "Your Name", name: "name", required: true, auto: "name" }, { label: "Email", name: "email", kind: "email", required: true, auto: "email" },
              { label: "Website URL", name: "url", kind: "url", required: true }, { label: "Is there a problem you want us to check?", name: "notes", kind: "textarea" }]} />
          </div>
          <aside className="contact-info">
            {ASIDE.map(([h, t, icon]) => (
              <div className="card" key={h}>
                <Icon name={icon} alt={h} size={64} />
                <h2 className="card-title">{h}</h2>
                <p className="muted">{t}</p>
              </div>
            ))}
          </aside>
        </div>
      </Section>
      <Section tint>
        <div className="prose">
          <h2>What the free website audit covers</h2>
          <p>The audit is a practical review of a site you already have. We look at speed on phones and computers, indexing and titles, mobile layout, and whether a visitor can call or request a quote without hunting. You get a priority list, not a 40-page PDF of generic advice.</p>
          <p>This is a secondary path for people who already have a website. The primary offer on this site is still the free homepage preview for a new or rebuilt site, delivered in 2 business days with no card. The audit does not replace that preview, and it is not a paid SEO retainer.</p>
          <h2>How to request the review</h2>
          <p>Send the URL and, if you want, the problem you already notice: slow pages, missing calls, or a form nobody finishes. We reply with the issues that deserve attention first. We do not invent traffic numbers or ranking promises in the write-up.</p>
          <p>If the current platform is getting in the way, we will say so and point you to a rebuild conversation. If the site only needs clearer service pages and a reachable phone number, the list will say that too. Start from this form, or read <Link href="/seo-services" prefetch={false}>contractor SEO</Link> if you already know you want ongoing search work.</p>
        </div>
      </Section>
    </>
  );
}
