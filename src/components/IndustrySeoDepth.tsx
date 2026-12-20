import Link from "next/link";
import type { Industry } from "@/data/industries";
import {
  INDUSTRY_SEO_DEPTH,
  industryCostRows,
  industryDepthLinks,
} from "@/data/industry-seo-depth";
import { DeferredImg } from "./DeferredImg";
import { HL } from "./ui";
import { articleForIndustry } from "@/lib/industry-grammar";
import { INDUSTRY_UNIQUE_ES } from "@/i18n/industry-unique-es";

export default function IndustrySeoDepth({
  industry,
  locale = "en",
}: {
  industry: Industry;
  locale?: "en" | "es";
}) {
  const depth = INDUSTRY_SEO_DEPTH[industry.slug];
  if (!depth) return null;

  const article = articleForIndustry(industry.slug);
  const es = locale === "es";
  const displayName = es
    ? industry.slug === "hvac" ? "HVAC" : industry.name.toLocaleLowerCase()
    : industry.name;
  const links = industryDepthLinks(industry.slug, displayName, es);

  const titles = es
    ? {
        examples: `Ejemplo de sitio de ${displayName}`,
        pages: `Páginas que armamos para un sitio de ${displayName}`,
        cost: `Cuánto cuesta un sitio de ${displayName} con Kinexis`,
        process: "De la vista previa gratis al lanzamiento",
        demo: "Plantilla demo",
        visit: "Ver sitio (en inglés)",
        down: "$0 de entrada, mes a mes, cancela cuando quieras.",
        examplesMark: "Ejemplo",
        examplesEyebrow: "Ejemplo real",
      }
    : {
        examples: `${industry.name} Website Example`,
        pages: `Pages We Build for ${article} ${industry.name} Website`,
        cost: `What ${article} ${industry.name} Website Costs With Kinexis`,
        process: "From Free Preview to Launch",
        demo: "Demo template",
        visit: "Visit",
        down: "$0 down, month-to-month, cancel anytime.",
        examplesMark: "Example",
        examplesEyebrow: "Real example",
      };


  return (
    <>
      {depth.examples.length > 0 ? (
        <section className="industry-seo-depth">
          <div className="section-head">
            <p className="eyebrow">{titles.examplesEyebrow}</p>
            <h2 className="center"><HL text={titles.examples} mark={titles.examplesMark} /></h2>
          </div>
          <div className="industry-seo-depth__examples">
            {depth.examples.slice(0, 1).map((example) => (
              <article className="industry-seo-depth__card" key={example.name}>
                <div className="industry-seo-depth__shot">
                  <DeferredImg
                    src={example.image}
                    sizes="(max-width: 860px) 90vw, 420px"
                    alt={es ? `Vista del sitio de ${displayName}` : `${example.name} website`}
                    width={example.width}
                    height={example.height}
                    className="industry-seo-depth__img"
                  />
                </div>
                <div className="industry-seo-depth__copy">
                  <h3>
                    {example.name}
                    {example.demo ? <span className="industry-seo-depth__demo"> {titles.demo}</span> : null}
                  </h3>
                  <p>{es ? `Este ejemplo muestra cómo organizar las páginas de servicio, la navegación y las opciones de contacto para un negocio de ${displayName}.` : example.annotation}</p>
                  {example.url.startsWith("http") ? (
                    <a className="text-link" href={example.url} target="_blank" rel="noopener noreferrer">{titles.visit}</a>
                  ) : (
                    <Link className="text-link" href={example.url} hrefLang={es ? "en" : undefined} prefetch={false}>{titles.visit}</Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="industry-seo-depth industry-seo-depth--pages">
        <div className="section-head">
          <p className="eyebrow">{es ? "Mapa del sitio" : "Site map"}</p>
          <h2 className="center"><HL text={titles.pages} mark={es ? "Páginas" : "Pages"} /></h2>
        </div>
        <ul className="industry-seo-depth__list">
          {(es
            ? (INDUSTRY_UNIQUE_ES[industry.slug]?.esPagesList ?? depth.pagesList)
            : depth.pagesList
          ).map((page) => (
            <li key={page}>{page}</li>
          ))}
        </ul>
        <p className="center">
          <Link className="btn btn--ghost" href={es ? `/es${links.pagesHref}` : links.pagesHref} prefetch={false}>{links.pagesLabel}</Link>
        </p>
      </section>

      <section className="industry-seo-depth industry-seo-depth--cost">
        <div className="section-head">
          <p className="eyebrow">{es ? "Precios claros" : "Clear pricing"}</p>
          <h2 className="center"><HL text={titles.cost} mark={es ? "cuesta" : "Costs"} /></h2>
        </div>
        <div className="table-wrap industry-seo-depth__table">
          <table>
            <thead>
              <tr>
                <th>{es ? "Plan" : "Plan"}</th>
                <th>{es ? "Precio" : "Price"}</th>
                <th>{es ? "Notas" : "Notes"}</th>
              </tr>
            </thead>
            <tbody>
              {industryCostRows(es).map((row) => (
                <tr key={row.plan}>
                  <td>{row.plan}</td>
                  <td>{row.price}</td>
                  <td>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="center muted">{titles.down}</p>
        <p className="center">
          <Link className="btn btn--ghost" href={es ? `/es${links.costHref}` : links.costHref} prefetch={false}>{links.costLabel}</Link>
        </p>
      </section>

    </>
  );
}
