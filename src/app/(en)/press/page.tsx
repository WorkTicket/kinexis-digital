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
