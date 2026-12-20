import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { CtaBand, IconCard, PageHero, Section } from "@/components/ui";
import { PageSchema } from "@/components/JsonLd";

export const metadata = pageMetadata("website-management");

export default function Page() {
  return (
    <>
      <PageSchema page="website-management" />
      <PageHero h1="Keep Your Website Current" mark="Website Current" sub="We handle the hosting, routine changes, backups, and security your business site needs." image="maintenance" imageAlt="Website care panels with a gear and a shield" />
      <Section>
        <div className="grid grid--4">
          <IconCard level={2} title="Reliable Hosting" text="Your site has a dependable place to run, without you managing a server." icon="hosting" />
          <IconCard level={2} title="Requested Changes" text="Send us the new text or details, and we’ll update the page within your plan’s published turnaround time." icon="updates" />
          <IconCard level={2} title="Backups And Security" text="We monitor the site and keep regular backups in case something goes wrong." icon="security" />
          <IconCard level={2} title="A Person To Ask" text="When you need a change, you contact someone who already knows the site." icon="support" />
        </div>
      </Section>
      <Section tint>
        <div className="prose">
          <h2>What website management includes</h2>
          <p>Monthly website plans include hosting, SSL, and small edits while the plan is active. A small edit is a change that takes 30 minutes or less. Requests are handled one at a time. Own It includes 12 months of hosting and small edits; after that, optional Site Care is $39/mo for hosting and up to 30 minutes of edits a month.</p>
          <p>Management is not a redesign retainer and it is not ongoing SEO. If the site needs a new service page, extra pages on the monthly Website plan are $99 each. If you want search work beyond the structure built at launch, that is quoted on the SEO services page. The point of management is to keep a live site secure, current, and reachable when a customer is ready to call.</p>
          <h2>How an update request moves</h2>
          <p>Existing clients use the update form to name the page, describe the change, and attach a file if needed. We confirm what fits the plan timing and make the change. Larger work gets a written scope before anyone starts. You should not have to open a hosting panel or chase a freelancer for a phone-number correction.</p>
          <p>Backups and monitoring exist so a bad edit or a host incident is recoverable. They are not a promise that every third-party outage is invisible. Domain year 1 is included on monthly plans and Own It, registered in your name. Later renewals are billed at cost.</p>
          <h2>Who this care is for</h2>
          <p>Website management fits owners who want the site to stay accurate while they run jobs. It fits less well if you want a full-time marketing department. If you are still choosing a plan, start with the free homepage preview in 2 business days. Monthly plans are $0 down. See <Link href="/pricing" prefetch={false}>pricing</Link> or <Link href="/contact" prefetch={false}>contact</Link>.</p>
        </div>
        <div className="center"><Link className="btn btn--primary" href="/update" prefetch={false}>Request a Site Update</Link></div>
      </Section>
      <CtaBand h="Want The Upkeep Off Your List?" mark="Off Your List" sub="Tell us what the site needs, and we’ll explain how we can take care of it." btn="Tell Us What Needs Care" />
    </>
  );
}
