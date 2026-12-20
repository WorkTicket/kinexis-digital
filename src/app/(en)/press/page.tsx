import { PRESS, formatPressDate } from "@/data/press";
import { pageMetadata } from "@/lib/seo";
import { PageSchema } from "@/components/JsonLd";
import { CtaBand, HL, PageHero, Section } from "@/components/ui";

export const metadata = pageMetadata("press");

export default function Page() {
  return (
    <>
      <PageSchema
        page="press"
        items={PRESS.map((item) => ({ name: item.title, path: item.href }))}
      />
      <PageHero
        h1="Press & Media"
        mark="Press"
        sub="Coverage and expert Q&As featuring the Kinexis Digital team."
        previewBar={false}
      />
      <Section tint narrow>
        <div className="section-head">
          <p className="eyebrow">Media features</p>
          <h2><HL text="Where we’ve been featured" mark="been featured" /></h2>
          <p>Articles, interviews, and Q&As about marketing, lead quality, and contractor websites.</p>
        </div>
        <ul className="press-list">
          {PRESS.map((item) => (
            <li key={item.id} className="press-item">
              <p className="press-item__meta">
                <span className="press-item__pub">{item.publication}</span>
                <span className="press-item__dot" aria-hidden="true" />
                <time dateTime={item.date}>{formatPressDate(item.date)}</time>
              </p>
              <h3 className="press-item__title">
                <a href={item.href} target="_blank" rel="noopener">
                  {item.title}
                </a>
              </h3>
              <p className="press-item__blurb">{item.blurb}</p>
              <a className="btn btn--ghost btn--sm" href={item.href} target="_blank" rel="noopener">
                Read the article
              </a>
            </li>
          ))}
        </ul>
        <div className="prose" style={{ marginTop: "2rem" }}>
          <h2>Q&A takeaways from the CMO Times feature</h2>
          <p>The December 2026 CMO Times Q&A features Colton Wehr, Lead Web Designer &amp; Developer at Kinexis Digital, on lead quality. The useful point for a contractor site is simple: say who you do not work with, next to who you do. A page that tries to attract every searcher creates junk calls. A page that names the jobs, the area, and the next step helps the right buyer raise a hand.</p>
          <p>That advice matches how these sites are built. Service pages exist because the jobs are different, not because a keyword list needed more URLs. City doorway pages are refused. Review proof is used only when the review is real. Lead counts and revenue figures are not invented for press or for case studies.</p>
          <h2>How to use this press page</h2>
          <p>Journalists and partners can use the linked article as the source. For a new website conversation, the public offer is a free homepage preview in 2 business days, with $0 down on monthly plans. Contact paths are hello@kinexisdigital.com and (307) 500-3371. Kinexis Digital serves businesses across the United States and does not publish a street address on this site.</p>
        </div>
      </Section>
      <CtaBand
        h="Want To See Your Own Homepage?"
        mark="Your Own Homepage"
        sub="Start with a free preview written for your business. No card and no obligation."
        btn="See My Homepage First"
        href="/contact"
      />
    </>
  );
}
