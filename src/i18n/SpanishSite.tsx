import Link from "next/link";
import GuaranteeBadge from "@/components/GuaranteeBadge";
import MobilePlanComparison from "@/components/MobilePlanComparison";
import SpanishPlanSticker, { SPANISH_PLAN_STICKERS } from "@/components/SpanishPlanSticker";
import { notFound } from "next/navigation";
import { getIndustry } from "@/data/industries";
import { portfolioCardFile, portfolioCardSrcSet, PROJECTS } from "@/data/portfolio";
import { LIVE_SITES } from "@/data/liveSites";
import { POSTS } from "@/lib/content";
import { CONTENT_MODIFIED_TIME, PAGES } from "@/lib/pages";
import { esPost, esPostForLocale } from "@/i18n/posts-es";
import { localizedIndustries, localizeIndustry } from "@/i18n/industries-es";
import SpanishIndustry from "@/i18n/SpanishIndustry";
import { p } from "@/i18n/prices";
import { spanishHomeFaqs, spanishPlans } from "@/i18n/spanish-plans";
import { SPANISH_STATIC_META_PATH_SET, type SpanishStaticPath } from "@/i18n/spanish-static-paths";
import { contentLanguage, localizeHtmlHrefs, localeHref, pathFromSlug, spainize, spainizeData, withLocale, type Locale } from "@/lib/i18n";
import { BLOG_IMAGE_WIDTHS, IMAGE_SIZES, imageSrcSet, imageVariant } from "@/lib/image-sources";
import { contentMetadata } from "@/lib/seo";
import { SITE, telHref } from "@/lib/site";
import dynamic from "next/dynamic";
import AuditCta from "@/components/AuditCta";
import { BlogFigureList } from "@/components/BlogFigures";
import type { BookingCopy } from "@/components/BookingCalendar";
import { DeferredImg } from "@/components/DeferredImg";
import { OpenDialog } from "@/components/OpenDialog";
import TrustStrip from "@/components/TrustStrip";
import Filterable from "@/components/Filterable";
import Form from "@/components/Form";
import IntakeForm from "@/components/IntakeForm";
import { LeaveTrustpilotReview } from "@/components/TrustpilotReviews";
import { UnifiedReviewCard } from "@/components/UnifiedReviewCard";
import { getAllReviews } from "@/lib/reviews";
import DesignProcess from "@/components/DesignProcess";
import { ReasonBoard, ReviewRail } from "@/components/HomeBands";
import CostGuides from "@/components/CostGuides";
import IndustryGrid from "@/components/IndustryGrid";
import { ArticleSchema, ContentSchema, FaqPageSchema } from "@/components/JsonLd";
import PlanOffer from "@/components/PlanOffer";
import PreviewBar from "@/components/PreviewBar";
import ReviewsSection from "@/components/ReviewsSection";
import ProjectCard from "@/components/ProjectCard";
import Stepper, { type Step } from "@/components/Stepper";
import PlanCompare from "@/components/PlanCompare";
import OwnershipCompare from "@/components/OwnershipCompare";
import {
  ES_OWNERSHIP,
  ES_PLAN_CHOOSER_BLURB,
  ES_PLAN_COMPARISON,
  ES_TEXTBACK_FOOTNOTE_ITEMS,
  spanishCatalogPlansForCompare,
} from "@/i18n/spanish-plan-compare";
import { HomeCaseStudyShowcase } from "@/components/HomeCaseStudyShowcase";
import { Compare, CtaBand, Faq, HL, Icon, IconCard, MediaSplit, PageHero, Section, ServiceCard } from "@/components/ui";
import { CampaignHeroArtwork, HomeSectionArtwork } from "@/components/CampaignArtwork";
import HeroFilm from "@/components/HeroFilm";

// Keep calendar / review-form client JS off every Spanish route's critical path.
const BookingCalendar = dynamic(() => import("@/components/BookingCalendar"));
const SiteReviewForm = dynamic(() => import("@/components/SiteReviewForm"));

type Meta = { title: string; description: string; absolute?: boolean; image?: string; article?: boolean; date?: string; section?: string; hold?: boolean };
const SPANISH_INDUSTRY_SOCIAL_HEROES = new Set([
  "plumbing", "hvac", "electrical", "roofing", "garage-doors", "painting",
  "remodeling", "landscaping", "pressure-washing", "junk-removal", "tree-care",
  "pool-care", "window-cleaning", "yard-care",
]);

const PAGE_META: Record<SpanishStaticPath, Meta> = {
  "/": { title: "Sitios web para contratistas desde $97/mes | Kinexis Digital", absolute: true, description: "Sitios web para contratistas desde $97/mes, $0 de entrada. Reseñas de Google, texto opcional y vista previa gratis del inicio." },
  "/services": { title: "Diseño web, SEO y mantenimiento", description: "Diseño web para contratistas, SEO local, cuidado del sitio y revisiones gratis—con un siguiente paso claro desde la vista previa hasta el lanzamiento." },
  "/web-design": { title: "Diseño web para contratistas en EE. UU.", description: "Diseño web para contratistas en EE. UU. desde $97/mes, $0 de entrada. Vista previa gratis de tu página de inicio en 2 días hábiles, sin tarjeta." },
  "/seo-services": { title: "SEO local para contratistas", description: "SEO local para contratistas: arreglos técnicos, páginas de servicio claras, contenido útil e informes sencillos para atraer a los clientes correctos." },
  "/audit": { title: "Auditoría web gratis de SEO y UX", description: "Recibe una auditoría web gratuita de SEO, velocidad, uso en celular, indexación y conversión, con una lista clara de mejoras recomendadas." },
  "/contact": { title: "Hablemos de tu proyecto web", description: "Contacta a Kinexis Digital para hablar de un sitio nuevo, rediseño, SEO o mantenimiento web para tu negocio y recibe una orientación clara." },
  "/website-management": { title: "Administración y mantenimiento web", description: "Mantén tu sitio seguro, actualizado y respaldado con hosting administrado, copias de seguridad, cambios pequeños y soporte directo del equipo." },
  "/about": { title: "Cómo Kinexis construye sitios web", description: "Conoce cómo Kinexis Digital planifica, diseña, lanza y mantiene sitios web profesionales para negocios de servicios en Estados Unidos." },
  "/portfolio": { title: "Portafolio y sitios de clientes", description: "Explora sitios de clientes publicados y diseños conceptuales por oficio para elegir la dirección visual adecuada para tu sitio web." },
  "/industries": { title: "Sitios web para contratistas, por oficio", description: "Diseño web para plomeros, HVAC, electricistas, techos, puertas de garaje, paisajismo y lavado a presión en todo EE. UU. Planes desde $97/mes." },
  "/reviews": { title: "Lo que cuentan los clientes de Kinexis", description: "Lee reseñas de clientes de Kinexis Digital en este sitio, Trustpilot y Facebook, y deja la tuya en unos clics cuando quieras." },
  "/upgrades": { title: "Extras y mejoras para sitios web", description: "Agrega páginas, mantenimiento continuo u otras mejoras cuando tu sitio web y tu negocio las necesiten, sin complicar tu operación diaria." },
  "/pricing": { title: "Costo de sitio web desde $97/mes", description: "Costo de sitio web para contratistas: $97, $197 o $297/mes, u Own It $1,497. Vista previa gratis del inicio en 2 días hábiles—sin tarjeta." },
  "/pay": { title: "Paga tu plan de sitio web | Kinexis Digital", absolute: true, description: "Elige Website, Lead System, Plus u Own It y paga de forma segura con PayPal. Precios en USD sin cambios: $97, $197, $297 o $1,497." },
  "/blog": { title: "Recursos de diseño web y SEO", description: "Guías prácticas para contratistas sobre diseño web, SEO local, reseñas, seguimiento de llamadas perdidas y planes que ayudan a conseguir más llamadas." },
  "/faqs": { title: "Preguntas frecuentes de diseño web", description: "Respuestas claras sobre precios, cobro, propiedad del sitio, lanzamiento, SEO, fotos, redacción y mantenimiento web antes de empezar." },
  "/update": { title: "Solicita una actualización del sitio", description: "Indica qué página necesita un cambio y adjunta cualquier archivo útil. Atendemos cada solicitud según el alcance y los tiempos de tu plan." },
  "/intake": { title: "Entrega de contenido del sitio", description: "Envía datos del negocio, servicios, logo y fotos de trabajos reales para que Kinexis arme tu vista previa gratis y el sitio completo." },
  "/strategy-call": { title: "Agenda una llamada de estrategia web", description: "Elige un horario para revisar tu sitio actual, tus objetivos y el plan de diseño web que mejor se adapte a tu negocio, con una recomendación clara." },
  "/terms": { title: "Términos de planes y cobro de Kinexis", description: "Consulta los términos actuales de planes, cobro, cancelación, propiedad, mensajes de texto y la garantía de leads de 60 días antes de empezar." },
  "/privacy": { title: "Cómo cuida Kinexis tu información", description: "Lee qué recoge Kinexis de formularios, llamadas, correo, registros del servidor y analítica, además de cómo usa y comparte esa información." },
};

/** Spain pages that need their own title/description — spainize() alone does not strip USD or US geo. */
const PAGE_META_ES_ES: Partial<Record<string, Meta>> = {
  "/": {
    title: "Diseño web para negocios locales en España | Kinexis Digital",
    absolute: true,
    description: "Web profesional para negocios de servicios locales en España, con vista previa gratis de la página de inicio. Sin tarjeta.",
  },
  "/pricing": {
    title: "Costo de un sitio web para contratistas | Desde 97 €/mes",
    description: "Costo de sitio web para contratistas: 97 €, 197 € o 297 €/mes, u Own It 1.497 €. Vista previa gratis del inicio en 2 días hábiles—sin tarjeta.",
  },
  "/web-design": {
    title: "Diseño web para contratistas",
    description: "Diseño web para contratistas desde 97 €/mes, 0 € de entrada. Vista previa gratis de tu página de inicio en 2 días hábiles, sin tarjeta.",
  },
  "/about": {
    title: "Cómo trabaja Kinexis Digital",
    description: "Conoce cómo Kinexis Digital planifica, diseña, lanza y mantiene sitios web profesionales para negocios de servicios locales en España.",
  },
  "/services": {
    title: "Diseño web, SEO y mantenimiento",
    description: "Diseño web para contratistas, SEO local, cuidado del sitio y revisiones gratis—con un siguiente paso claro desde la vista previa hasta el lanzamiento.",
  },
  "/blog": {
    title: "Recursos de diseño web y SEO",
    description: "Guías prácticas para contratistas sobre diseño web, SEO local, reseñas, seguimiento de llamadas perdidas y planes que ayudan a conseguir más llamadas.",
  },
};

const SPANISH_SOCIAL_ART: Record<string, string> = {
  "/": "homepage-hero",
  "/about": "about",
  "/audit": "website-audit",
  "/blog": "blog",
  "/contact": "contact",
  "/industries": "industries",
  "/seo-services": "local-seo",
  "/portfolio": "portfolio",
  "/pricing": "pricing",
  "/reviews": "client-reviews",
  "/services": "all-services",
  "/upgrades": "upgrades",
  "/web-design": "web-design",
};

export function spanishMetadata(locale: Locale, slug?: string[]) {
  const en = pathFromSlug(slug);
  const localized = metaFor(en, locale);
  if (!localized) return { title: "Página no encontrada", robots: { index: false, follow: false } };
  const page = Object.values(PAGES).find((candidate) => candidate.path === en);
  const indexable = localized.hold ? false : (page?.indexable ?? true);
  return contentMetadata({
    path: withLocale(locale, en),
    title: localized.title,
    description: localized.description,
    absolute: localized.absolute,
    locale,
    image: localized.image ?? (SPANISH_SOCIAL_ART[en]
      ? `/assets/kinexis/page-art/${SPANISH_SOCIAL_ART[en]}-social-es.jpg`
      : (page && "ogImage" in page ? page.ogImage : undefined)),
    ogType: localized.article ? "article" : "website",
    publishedTime: localized.date,
    modifiedTime: localized.article ? CONTENT_MODIFIED_TIME : undefined,
    section: localized.section,
    index: indexable,
  });
}

function metaFor(en: string, locale: Locale): Meta | undefined {
  if (en.startsWith("/industries/") && en !== "/industries") {
    const industry = getIndustry(en.split("/")[2] ?? "");
    if (!industry) return undefined;
    const copy = localizeIndustry(industry, locale);
    return {
      title: copy.metaTitle,
      description: copy.metaDescription,
      hold: industry.status === "hold",
      image: SPANISH_INDUSTRY_SOCIAL_HEROES.has(industry.slug)
        ? `/assets/industries/${industry.slug}/${industry.slug}-social.jpg`
        : undefined,
    };
  }
  if (en.startsWith("/blog/") && en !== "/blog") {
    const slug = en.split("/")[2] ?? "";
    const post = locale === "es-ES" || locale === "es-419" ? esPostForLocale(slug, locale) : esPost(slug);
    const source = POSTS.find((item) => item.slug === post?.slug);
    if (!post || !source) return undefined;
    const text = locale === "es-ES" ? spainizeData(post) : post;
    return { title: text.seoTitle, description: text.excerpt, article: true, image: spanishBlogImage(post.slug), date: source.date, section: text.category };
  }
  if (!SPANISH_STATIC_META_PATH_SET.has(en)) return undefined;
  const page = PAGE_META[en as SpanishStaticPath];
  if (locale === "es-ES") {
    const spainOverride = PAGE_META_ES_ES[en];
    return spainOverride ? spainOverride : spainizeData(page);
  }
  return page;
}

function L(locale: Locale, path: string) {
  return localeHref(locale, path);
}

export async function SpanishPage({ locale, slug }: { locale: Exclude<Locale, "en">; slug?: string[] }) {
  const en = pathFromSlug(slug);
  const tx = (text: string) => (locale === "es-ES" ? spainize(text) : text);
  const lang = contentLanguage(locale);
  if (en.startsWith("/industries/") && en !== "/industries") return <SpanishIndustry locale={locale} slug={en.split("/")[2] ?? ""} tx={tx} lang={lang} />;
  if (en.startsWith("/blog/") && en !== "/blog") return <PostView locale={locale} slug={en.split("/")[2] ?? ""} lang={lang} />;
  if (!SPANISH_STATIC_META_PATH_SET.has(en)) notFound();
  const href = (path: string) => L(locale, path);
  const band = { secondary: tx("Hablar de tus opciones"), secondaryHref: href("/strategy-call"), locale };

  if (en === "/") return <Home locale={locale} tx={tx} href={href} lang={lang} />;
  if (en === "/services") return <Services locale={locale} tx={tx} href={href} lang={lang} band={band} />;
  if (en === "/web-design") return <WebDesign locale={locale} tx={tx} href={href} lang={lang} band={band} />;
  if (en === "/seo-services") return <Seo locale={locale} tx={tx} href={href} lang={lang} band={band} />;
  if (en === "/pricing") return <Pricing locale={locale} tx={tx} href={href} lang={lang} />;
  if (en === "/about") return <About locale={locale} tx={tx} href={href} lang={lang} />;
  if (en === "/contact") return <Contact locale={locale} tx={tx} href={href} lang={lang} />;
  if (en === "/audit") return <Audit locale={locale} tx={tx} href={href} lang={lang} />;
  if (en === "/industries") return <Industries locale={locale} tx={tx} href={href} lang={lang} band={band} />;
  if (en === "/faqs") return <Faqs locale={locale} tx={tx} href={href} lang={lang} band={band} />;
  if (en === "/blog") return <Blog locale={locale} tx={tx} href={href} lang={lang} band={band} />;
  if (en === "/website-management") return <Care locale={locale} tx={tx} href={href} lang={lang} band={band} />;
  if (en === "/reviews") return <Reviews locale={locale} tx={tx} href={href} lang={lang} band={band} />;
  if (en === "/upgrades") return <Upgrades locale={locale} tx={tx} href={href} lang={lang} band={band} />;
  if (en === "/strategy-call") return <Strategy locale={locale} tx={tx} href={href} lang={lang} />;
  if (en === "/terms") return <Terms locale={locale} tx={tx} href={href} lang={lang} />;
  if (en === "/privacy") return <Privacy locale={locale} tx={tx} href={href} lang={lang} />;
  if (en === "/update") return <Update locale={locale} tx={tx} href={href} lang={lang} />;
  if (en === "/intake") return <Intake locale={locale} tx={tx} href={href} lang={lang} />;
  if (en === "/portfolio") return <Portfolio locale={locale} tx={tx} href={href} lang={lang} band={band} />;
  notFound();
}

async function Home({ locale, tx, href, lang }: { locale: Locale; tx: (s: string) => string; href: (p: string) => string; lang: string }) {
  const spainChrome = locale === "es-ES";
  const currency = spainChrome ? "eur" as const : "usd" as const;
  const faqs = spanishHomeFaqs(tx, { currency });
  const homeMeta = metaFor("/", locale) ?? PAGE_META["/"];
  const plans = spanishPlans(tx, { currency });
  const steps: Step[] = [
    { tab: "Preview", label: tx("Vista previa"), title: tx("Empieza con una vista previa"), text: tx("Preparamos un concepto de inicio para tu negocio. Lo revisas antes de pagar, sin tarjeta y sin obligación.") },
    { tab: "Plan", label: tx("Plan"), title: tx("Escoge el plan que te sirve"), text: tx("Elige Website, Lead System, Plus u Own It. Dejamos por escrito lo que incluye y la fecha de lanzamiento — normalmente 5 días hábiles después de aprobar la vista previa y enviarnos el contenido.") },
    { tab: "Build", label: tx("Construcción"), title: tx("Terminamos el sitio completo"), text: tx("Sumamos tus servicios, zona, fotos y texto, conectamos el dominio y te enviamos todo para aprobarlo.") },
    { tab: "Launch", label: tx("Lanzamiento"), title: tx("Publicamos tu sitio"), text: tx("Publicamos en la fecha que confirmamos por escrito. Lead System y Plus incluyen solicitudes de reseña después del trabajo. El mensaje opcional para llamadas perdidas empieza tras la aprobación del operador.") },
    { tab: "Grow", label: tx("Crecer"), title: tx("Lo mantenemos vigente"), text: tx("Hacemos cambios, registramos llamadas y formularios, y Lead System y Plus incluyen solicitudes de reseña después de los trabajos.") },
  ];
  return (
    <>
      <ContentSchema path={href("/")} title={homeMeta.title} description={homeMeta.description} crumbs={[{ name: tx("Inicio"), path: href("/") }]} faqs={faqs} inLanguage={lang} />
      <div className="home-page">
      <section className="hero hero--fit"><div className="container hero__inner">
        <div className="hero__text">
          <p className="eyebrow">{tx("Páginas web para contratistas y negocios de servicios")}</p>
          <h1><HL text={tx("Mira cómo quedaría la página web de tu negocio")} mark={tx("tu negocio")} phrase /></h1>
          <p className="hero__sub">{tx("Envíanos los datos de tu negocio y recibe una vista previa gratis de tu página de inicio en 2 días hábiles. Sin tarjeta.")}</p>
          <ul className="ticks">
            <li><span className="tick__mark" aria-hidden="true">✓</span><span className="tick__copy"><span><b>{tx("Ves tu inicio gratis")}</b> – {tx("sin tarjeta")}</span><span>{tx("y sin obligación antes de pagar")}</span></span></li>
            <li><span className="tick__mark" aria-hidden="true">✓</span><span className="tick__copy"><span><b>{tx("Mensaje opcional para llamadas perdidas")}</b></span><span>{tx(`en Lead System y Plus, o como extra de ${p("textBackAddonMo", currency)} al mes`)}</span></span></li>
            <li><span className="tick__mark" aria-hidden="true">✓</span><span className="tick__copy"><span><b>{tx("Solicitudes de reseña en Google")}</b></span><span>{tx("incluidas con Lead System y Plus después del trabajo")}</span></span></li>
          </ul>
          <div className="hero__btns">
            <Link className="btn btn--primary" href={href("/contact")} prefetch={false}>{tx("Solicitar mi vista previa gratis")}</Link>
          </div>
          <TrustStrip
            className="hero__trust"
            leadLabel={tx("Garantía de 60 días")}
            refundLabel={tx("Devolución en 30 días")}
            downLabel={locale === "es-ES" ? tx("Sin entrada") : tx("$0 de entrada")}
            previewLabel={tx("Vista previa en 2 días hábiles")}
          />
        </div>
        <HeroFilm />
      </div></section>
      <PreviewBar locale={locale} />
      <ReviewsSection
        variant="home"
        locale="es"
        sourceLabels={{ site: "SITIO WEB" }}
        eyebrow={tx("Reseñas de clientes")}
        title={tx("Lo que dicen dueños de negocios locales")}
        mark={tx("dueños de negocios locales")}
        sub={tx("Comentarios reales de dueños que lanzaron su sitio con un plan de Kinexis.")}
        ctaLabel={tx("Leer más reseñas")}
        ctaHref={href("/reviews")}
      />
      <Section tint>
        <MediaSplit
          className="media-split--plan"
          art={<CampaignHeroArtwork name="homepage-hero" alt={tx("Un negocio mostrando un plan de sitio en una computadora y un celular")} fallback="/assets/heroes/01-homepage-640.webp" locale={locale} />}
        >
          <h2><HL text={tx("Lo que recibes con un plan de sitio de Kinexis")} mark={tx("plan de sitio de Kinexis")} /></h2>
          <p>{tx(`Un sitio rápido, SEO práctico y seguimiento que sigue trabajando cuando tú estás ocupado. Hay planes desde ${p("websiteMo", currency)} al mes.`)}</p>
        </MediaSplit>
        <div className="grid grid--3">
          <IconCard title={tx("Un sitio que facilita recibir llamadas")} iconAlt={tx("Un sitio que facilita recibir llamadas")} text={tx("Tu sitio carga rápido, explica tus servicios con claridad y da una forma rápida de llamar o enviar los detalles del trabajo.")} icon="better-design" />
          <IconCard title={tx("Seguimiento que funciona mientras estás trabajando")} iconAlt={tx("Seguimiento que funciona mientras estás trabajando")} text={tx("Lead System y Plus registran llamadas y formularios, envían solicitudes de reseña en Google después del trabajo y ofrecen texto opcional por llamada perdida.")} icon="better-follow-up" />
          <IconCard title={tx("Precios claros desde el principio")} iconAlt={tx("Precios claros desde el principio")} text={tx(`Cuatro planes desde ${p("websiteMo", currency)} al mes, con vista previa gratis, ${p("zeroDown", currency)} de entrada, cobro mes a mes y términos claros antes de empezar.`)} icon="better-pricing" />
        </div>
      </Section>
      <Section tint>
        <div className="home-case-studies__heading">
          <p className="eyebrow">{tx("Proyectos seleccionados")}</p>
          <h2>{tx("Sitios web que hemos creado para contratistas")}</h2>
          <p className="muted">{tx("Explora dos sitios de clientes publicados. Los diseños conceptuales por oficio están en el portafolio completo.")}</p>
        </div>
        <HomeCaseStudyShowcase locale="es" hrefFor={href} />
        <p className="home-case-studies__footer">
          <Link href={href("/portfolio")} prefetch={false}>{tx("Ver el portafolio completo")} <span aria-hidden="true">→</span></Link>
        </p>
      </Section>
      <Section>
        <div className="section-head">
          <h2 className="center"><HL text={tx("Por qué los negocios eligen Kinexis")} mark={tx("eligen Kinexis")} /></h2>
          <p className="center muted">{tx("Alcance verificable de los planes Kinexis en /es/pricing: vista previa gratis del inicio antes de pagar, hosting y actualizaciones mientras estás suscrito, texto opcional por llamada perdida, solicitudes de reseña en Lead System y Plus, precio fijo 24 meses y sitios bilingües en Plus.")}</p>
        </div>
        <Compare
          freelancers={tx("Freelancers")}
          agencies={tx("Agencias")}
          label={tx("Comparación")}
          feature={tx("Función")}
          yesLabel={tx("Sí")}
          rows={[
            [tx("Vista previa gratis del inicio antes de pagar (alcance Kinexis)"), false, false],
            [tx("Textos por llamada perdida y solicitudes de reseña (Lead System / Plus)"), false, false],
            [tx("Hosting y actualizaciones mientras estás suscrito"), false, true],
            [tx("Precio fijo 24 meses desde el lanzamiento"), false, false],
            [tx("Sitios en inglés y español (Plus)"), false, true],
          ]}
        />
        <p className="center muted small">{tx("Las columnas de freelancer y agencia son un hueco típico que vemos, no una afirmación de que todos fallen. Pide cada oferta por escrito.")}</p>
      </Section>
      <Section id="plans">
        <PlanOffer heading={tx("Planes y precios de sitios web")} mark={tx("Planes y precios")} href={href("/contact")} pricingHref={href("/pricing")} eyebrow={tx("Cuatro planes · Una vista previa gratis")} chip={tx(`${p("zeroDown", currency)} de entrada`)} note={tx("Cada plan empieza con una vista previa gratis en 2 días hábiles, sin tarjeta y sin obligación. Mes a mes, cancela cuando quieras.")} badge={tx("El más elegido")} cta={tx("Solicitar mi vista previa gratis")} planCta={tx("Empieza con una vista previa gratis")} secondary={tx("Ver planes y precios")} trust={{ leadLabel: tx("Garantía de 60 días"), refundLabel: tx("Devolución en 30 días"), downLabel: tx(`${p("zeroDown", currency)} de entrada`), previewLabel: tx("Vista previa en 2 días hábiles") }} plans={plans} stickers={spainChrome ? undefined : { website: SPANISH_PLAN_STICKERS.website.offer, "lead-system": SPANISH_PLAN_STICKERS["lead-system"].offer, plus: SPANISH_PLAN_STICKERS.plus.offer }} showStickers={!spainChrome} />
        <PlanCompare
          labels={{
            feature: tx("Función"),
            ownershipHeading: tx("Own It frente a planes mensuales administrados"),
            ownershipMark: tx("planes mensuales administrados"),
            mobileHint: tx("Toca un plan para ver qué incluye. Abre dos para comparar."),
            popularLabel: tx("El más elegido"),
            notesAria: tx("Guía de planes y detalles del mensaje tras una llamada perdida"),
            textbackLabel: tx("Texto si no contestas"),
            comparisonAria: tx("Comparación de características de planes"),
          }}
          comparison={ES_PLAN_COMPARISON}
          ownership={ES_OWNERSHIP}
          chooserBlurb={tx(ES_PLAN_CHOOSER_BLURB)}
          textbackItems={ES_TEXTBACK_FOOTNOTE_ITEMS}
          plans={spanishCatalogPlansForCompare(tx)}
          includedLabel={tx("Incluido")}
          hideStickers
        />
      </Section>
      <Section band="lead">
        <div className="lead-feature">
          <div className="lead-feature__copy">
            <p className="eyebrow">{tx("Disponible en Lead System y Plus")}</p>
            <h2><HL text={tx("Solicitudes de reseña y mensajes opcionales para llamadas perdidas")} mark={tx("Solicitudes de reseña")} /></h2>
            <p>{tx("Lead System y Plus incluyen solicitudes de reseña después del trabajo. El mensaje para llamadas perdidas es opcional y, una vez aprobado por el operador, permite que la persona te escriba si no puedes contestar.")}</p>
            <p className="btn-row">
              <Link className="btn btn--primary" href={href("/contact")} prefetch={false}>{tx("Solicitar mi vista previa gratis")}</Link>
              <Link className="btn btn--light" href={href("/pricing#lead-system")} prefetch={false}>{tx("Ver Lead System")}</Link>
            </p>
          </div>
          <HomeSectionArtwork
            name="review-follow-up"
            alt={tx("Una solicitud de reseña enviada después de terminar un trabajo")}
            className="home-section-art--reviews"
            locale={locale}
          />
        </div>
        <ReviewRail steps={[
          { n: "1", title: tx("Llamada perdida, mensaje opcional"), text: tx("Con la aprobación del operador, la persona puede escribirte si no puedes contestar."), icon: "missed-call-text-back" },
          { n: "2", title: tx("Después del trabajo"), text: tx("El cliente recibe una solicitud con el enlace directo a tu perfil de Google. No tienes que pedirla en persona."), icon: "after-every-job" },
          { n: "3", title: tx("Directo a tu perfil"), text: tx("El enlace abre tu perfil de Google. Las reseñas llegan listas para que puedas responderlas."), icon: "one-tap-to-google" },
        ]} />
      </Section>
      <Section tint>
        <div className="section-head">
          <p className="eyebrow">{tx("Incluido en cada plan")}</p>
          <h2 className="center"><HL text={tx("Lo que incluye cada sitio de Kinexis")} mark={tx("sitio de Kinexis")} /></h2>
          <p className="center muted">{tx("Lo esencial para verse serio, aparecer en búsquedas y convertir visitas en llamadas, con el hosting y los cambios a cargo nuestro.")}</p>
        </div>
        <ReasonBoard reasons={[{ title: tx("Se ve bien en cada pantalla"), text: tx("Un diseño moderno y adaptable presenta bien tu negocio en celulares, tabletas y computadoras."), icon: "well-designed" }, { title: tx("Pensado para recibir llamadas"), text: tx("Cada página deja claro si el siguiente paso es llamar ahora o enviar los datos del trabajo."), icon: "sales-focused" }, { title: tx("Fácil de leer para Google"), text: tx("Una estructura limpia, títulos útiles y páginas rápidas ayudan a que el buscador entienda el sitio."), icon: "search-optimized" }, { title: tx("El hosting y los cambios son nuestros"), text: tx("Administramos hosting, cambios de rutina, respaldos y seguridad sin devolverte ese trabajo."), icon: "site-care" }]} />
      </Section>
      <Section>
        <div className="trades-feature">
          <div className="trades-feature__copy">
            <h2><HL text={tx("Hecho para negocios de servicios locales")} mark={tx("servicios locales")} /></h2>
            <p className="muted">{tx("Plomería, HVAC, techos y más. Si tus clientes buscan tus servicios y te llaman cuando necesitan ayuda, podemos ayudarte. ¿No ves tu negocio? También trabajamos con otros negocios locales.")}</p>
          </div>
          <HomeSectionArtwork
            name="homepage-built-for-your-trade"
            alt={tx("Un sitio web rodeado de herramientas de varios negocios de servicios")}
            className="home-section-art--trades"
            locale={locale}
          />
        </div>
        <IndustryGrid
          layout="index"
          columns={4}
          industries={localizedIndustries(locale)}
          base={href("/industries")}
          limit={7}
          moreHref={href("/industries")}
          moreLabel={tx("y más")}
          moreMeta={tx("Cualquier negocio local: si te llaman tus clientes, podemos ayudarte.")}
          moreLayout="cell"
        />
      </Section>
      <Section>
        <h2 className="center"><HL text={tx("De la vista previa al lanzamiento")} mark={tx("al lanzamiento")} /></h2>
        <Stepper steps={steps} />
      </Section>
      <Section tint>
        <h2 className="center"><HL text={tx("Garantía de leads rastreados en 60 días")} mark={tx("60 días")} /></h2>
        <p className="center muted">{tx("Solo Lead System y Plus: si en los primeros 60 días en vivo no hay leads rastreados, condonamos el tercer y cuarto cargo. Cuenta como lead una llamada de 30+ segundos, un que responde al texto por llamada perdida o un formulario de cotización real; no cuentan spam, números equivocados, candidatos, proveedores ni clientes actuales. La cuenta debe estar al día. No aplica si tus cambios impiden el seguimiento o pausas/cancelas antes del día 60. Una por negocio; Own It queda fuera.")}</p>
        <p className="center btn-row spaced">
          <Link className="btn btn--primary" href={href("/contact")} prefetch={false}>{tx("Solicitar mi vista previa gratis")}</Link>
        </p>
        <p className="center"><OpenDialog id="guarantee" className="link-btn trust-mark">{tx("Leer los detalles de la garantía")}</OpenDialog></p>
        <TrustStrip
          className="center"
          leadLabel={tx("Garantía de 60 días")}
          refundLabel={tx("Devolución en 30 días")}
          downLabel={locale === "es-ES" ? tx("Sin entrada") : tx("$0 de entrada")}
          previewLabel={tx("Vista previa gratis en 2 días hábiles")}
        />
      </Section>
      <Section narrow>
        <h2 className="center">{tx("Preguntas frecuentes")}</h2>
        <Faq items={faqs} />
      </Section>
      </div>
    </>
  );
}

function homeFaqs(tx: (s: string) => string, eur = false) {
  return spanishHomeFaqs(tx, { currency: eur ? "eur" : "usd" });
}

function Services({ locale, tx, href, lang, band }: PageBits) {
  const items = [
    [tx("Diseño web"), tx("Un sitio claro para el trabajo que quieres, con llamada desde el celular, formularios cortos y vista previa antes de pagar."), "/web-design", tx("Ver diseño web"), "well-designed"],
    [tx("SEO"), tx("Mejoras técnicas, títulos útiles y contenido que ayuda a que los clientes correctos te encuentren en Google."), "/seo-services", tx("Ver SEO"), "search-optimized"],
    [tx("Mantenimiento"), tx("Hosting, cambios y respaldos resueltos, con una persona disponible cuando el sitio necesita un cambio."), "/website-management", tx("Ver el cuidado"), "managed-for-you"],
    [tx("Revisión gratis"), tx("Una revisión práctica de velocidad, indexación, títulos y qué tan fácil es ponerse en contacto contigo."), "/audit", tx("Revisar mi sitio"), "preview"],
  ] as const;
  return (
    <>
      <ContentSchema path={href("/services")} title={tx(PAGE_META["/services"].title)} description={tx(PAGE_META["/services"].description)} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: tx("Servicios"), path: href("/services") }]} inLanguage={lang} />
      <PageHero locale={locale} h1={tx("Ayuda web para negocios de servicios")} mark={tx("negocios de servicios")} sub={tx("Elige diseño web, SEO, cuidado continuo o una revisión gratis del sitio que ya tienes.")} image="all-services" imageAlt={tx("Servicios de sitio web, SEO y mantenimiento para negocios locales")} />
      <Section>
        <h2 className="center">{tx("Formas en que podemos ayudar")}</h2>
        <div className="grid grid--2">{items.map(([title, text, path, cta, icon]) => <ServiceCard key={path} title={title} text={text} href={href(path)} cta={cta} icon={icon} />)}</div>
      </Section>
      <Section tint>
        <div className="prose">
          <h2>{tx("Cómo se combinan diseño, SEO y cuidado")}</h2>
          <p>{tx("El diseño web arma el inicio, las páginas de servicio y un camino claro para llamar o pedir cotización. El SEO local ordena títulos, zona y estructura para que Google pueda leer el sitio. El mantenimiento cubre hosting, SSL y cambios chicos mientras el plan está activo. Ninguno de los cuatro planes incluye SEO continuo; eso se cotiza aparte.")}</p>
          <p>{tx("El punto de partida sigue siendo la vista previa gratis del inicio en 2 días hábiles, sin tarjeta. Los planes mensuales son $0 de entrada. Si ya tienes un sitio, la auditoría es un camino secundario para ver qué conviene arreglar primero.")}</p>
          <p>{tx("Kinexis Digital trabaja con negocios de servicios en Estados Unidos. No publicamos una calle en este sitio. Teléfono (307) 500-3371 y correo hello@kinexisdigital.com.")}</p>
        </div>
      </Section>
      <CtaBand h={tx("¿No sabes por dónde empezar?")} mark={tx("por dónde empezar")} sub={tx("Podemos revisar tu sitio actual o hablar del que quieres construir.")} btn={tx("Escríbenos")} href={href("/contact")} {...band} />
    </>
  );
}

type PageBits = { locale: Locale; tx: (s: string) => string; href: (p: string) => string; lang: string; band: { secondary: string; secondaryHref: string; locale: Locale } };

function WebDesign({ locale, tx, href, lang, band }: PageBits & { locale: Locale }) {
  const spainChrome = locale === "es-ES";
  const faqs = [
    { q: tx("¿Cómo funciona la vista previa gratis?"), a: tx("Cuéntanos sobre tu negocio y el estilo que buscas. Preparamos un concepto de la página de inicio para que lo revises antes de elegir un plan. No se pide tarjeta y respondemos en 2 días hábiles.") },
    { q: tx("¿Qué necesito enviarte?"), a: tx("Ayuda una dirección de diseño: ejemplos de nuestro portafolio o capturas de sitios que te gusten. Envía tu logo si lo tienes, y fotos de trabajos, la camioneta o el equipo. Si aún estás reuniendo fotos, podemos empezar la vista previa con texto realista del negocio y marcadores de posición.") },
    { q: tx("¿Y si no me gusta el primer diseño?"), a: tx("Dinos qué quieres cambiar. Ajustamos la página de inicio hasta que se sienta bien para tu negocio; luego eliges un plan y terminamos el sitio completo.") },
    { q: tx("¿Qué páginas y funciones voy a recibir?"), a: tx("El sitio incluye inicio, páginas para los servicios que quieres promover y una forma sencilla de llamar o cotizar. También lleva títulos claros, encabezados ordenados, páginas rápidas y una estructura que Google puede leer. Ves el inicio antes de pagar.") },
    {
      q: tx("¿Cuáles son los precios?"),
      a: spainChrome
        ? tx(`Website cuesta ${p("websiteMo", "eur")} al mes, Lead System ${p("leadMo", "eur")}, Plus ${p("plusMo", "eur")} y Own It ${p("ownIt", "eur")} en un solo pago. Todos empiezan con una vista previa gratis, sin tarjeta y sin obligación.`)
        : tx(`Website cuesta ${p("websiteMo", "usd")} al mes, Lead System ${p("leadMo", "usd")}, Plus ${p("plusMo", "usd")} y Own It ${p("ownIt", "usd")} en un solo pago. Todos empiezan con una vista previa gratis, sin tarjeta y sin obligación.`),
    },
    {
      q: tx("¿Pueden construir para mi zona?"),
      a: spainChrome
        ? tx("Sí. Trabajamos con negocios de servicios locales y nombramos las ciudades que de verdad atiendes. No hacemos una copia de la misma página para cada ciudad.")
        : tx("Sí. Trabajamos con negocios de servicios en Estados Unidos y nombramos las ciudades que de verdad atiendes. No hacemos una copia de la misma página para cada ciudad."),
    },
  ];
  const steps = [
    { title: tx("Comparte una dirección"), text: tx("Elige un estilo de nuestro portafolio, o envía capturas de sitios que te gusten. Así tenemos un punto de partida claro para tu inicio."), icon: "layers", phase: "share" as const },
    { title: tx("Envía lo básico de tu marca"), text: tx("Comparte tu logo si lo tienes, el nombre del negocio y los colores que ya usas. Trabajamos con lo que tengas."), icon: "built-for-your-trade", phase: "share" as const },
    { title: tx("Agrega fotos si las tienes"), text: tx("Fotos de trabajos, la camioneta o el equipo ayudan a que la vista previa se sienta real. Si aún no las tienes, igual podemos empezar."), icon: "gallery", phase: "share" as const },
    { title: tx("Preparamos la vista previa del inicio"), text: tx("En 2 días hábiles recibes un concepto de inicio para tu negocio—sin tarjeta y sin obligación."), icon: "preview", phase: "deliver" as const },
    { title: tx("Revisas y pides cambios"), text: tx("Dinos qué ajustar. Revisamos el diseño hasta que se sienta bien antes de que elijas un plan."), icon: "edit", phase: "deliver" as const },
    { title: tx("Elige un plan y terminamos el sitio"), text: tx("Cuando apruebes la dirección, elige Website, Lead System, Plus u Own It. Armamos el sitio completo y normalmente lo lanzamos en 5 días hábiles — confirmado por escrito."), icon: "better-pricing", phase: "deliver" as const },
  ];
  return (
    <>
      <ContentSchema path={href("/web-design")} title={tx(PAGE_META["/web-design"].title)} description={tx(PAGE_META["/web-design"].description)} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: tx("Diseño web"), path: href("/web-design") }]} faqs={faqs} serviceType={tx("Diseño web para contratistas")} audienceType={tx("Empresas contratistas")} inLanguage={lang} />
      <PageHero locale={locale}
        eyebrow={tx("Diseño web")}
        h1={tx("Diseño web para contratistas: mira tu inicio antes de decidir")}
        mark={tx("antes de decidir")}
        sub={tx("Diseño web para contratistas en EE. UU. desde $97/mes, $0 de entrada. Comparte un estilo que te guste—o envía tus ideas—y preparamos una vista previa gratis del inicio en 2 días hábiles. Sin tarjeta.")}
        image="web-design"
        imageAlt={tx("Diseño web en un monitor y un celular")}
      />
      <Section>
        <h2 className="center"><HL text={tx("Así funciona el diseño web aquí")} mark={tx("aquí")} /></h2>
        <p className="center muted">{tx("Un camino claro desde las primeras ideas hasta un inicio que puedes revisar—y el sitio completo cuando estés listo.")}</p>
        <DesignProcess steps={steps} shareLabel={tx("Tú envías")} deliverLabel={tx("Nosotros entregamos")} />
      </Section>
      <Section tint>
        <h2 className="center"><HL text={tx("Qué necesita el sitio de un contratista")} mark={tx("contratista")} /></h2>
        <p className="center muted">{tx("Teléfono en la primera pantalla, una página por trabajo, zona de servicio honesta, fotos reales, reseñas y un formulario corto.")}</p>
        <p className="center spaced">
          {tx("Lista completa:")}{" "}
          <Link href={href("/blog/web-design-for-contractors")} prefetch={false}>{tx("lista para el sitio web de un contratista")}</Link>.
        </p>
      </Section>
      <Section>
        <h2 className="center"><HL text={tx("Qué enviarnos")} mark={tx("enviarnos")} /></h2>
        <p className="center muted">{tx("No necesitas un kit de marca terminado. Envía lo que tengas y completamos el resto para la vista previa.")}</p>
        <div className="grid grid--3">
          <IconCard title={tx("Dirección de diseño")} text={tx("Ejemplos de nuestro portafolio, o capturas de sitios que te gusten. Unas pocas referencias marcan el tono.")} icon="preview" />
          <IconCard title={tx("Logo y lo básico de la marca")} text={tx("Tu logo si lo tienes, el nombre del negocio y los colores que ya usas en camionetas, camisas o tarjetas.")} icon="built-for-your-trade" />
          <IconCard title={tx("Fotos (opcional)")} text={tx("Fotos reales de trabajos, tu camioneta o tu equipo. Si aún las estás reuniendo, la vista previa puede empezar sin ellas.")} icon="better-design" />
        </div>
      </Section>
      <Section>
        <MediaSplit image="process" locale={locale} alt={tx("Vista previa del proceso de diseño para un sitio de servicios")}>
          <h2><HL text={tx("Revisa el inicio primero")} mark={tx("primero")} /></h2>
          <p>{tx("Preparamos un concepto de inicio para tu negocio para que juzgues el diseño, el texto y la llamada a la acción antes de pagar.")}</p>
          <p>{spainChrome
            ? tx(`Pide cambios hasta que se sienta bien. Cuando estés listo, elige Website a ${p("websiteMo", "eur")}/mes, Lead System a ${p("leadMo", "eur")}/mes, Plus a ${p("plusMo", "eur")}/mes u Own It por ${p("ownIt", "eur")}—y terminamos el sitio completo.`)
            : tx(`Pide cambios hasta que se sienta bien. Cuando estés listo, elige Website a ${p("websiteMo", "usd")}/mes, Lead System a ${p("leadMo", "usd")}/mes, Plus a ${p("plusMo", "usd")}/mes u Own It por ${p("ownIt", "usd")}—y terminamos el sitio completo.`)}</p>
          <p className="btn-row spaced">
            <Link className="btn btn--primary" href={href("/contact")} prefetch={false}>{tx("Quiero mi vista previa gratis")}</Link>
            <Link className="btn btn--ghost" href={href("/portfolio")} prefetch={false}>{tx("Ver el portafolio")}</Link>
          </p>
        </MediaSplit>
      </Section>
      <Section tint narrow>
        <h2 className="center"><HL text={spainChrome ? tx("Los mismos cuatro planes") : tx("Los mismos cuatro planes en todo el país")} mark={tx("planes")} /></h2>
        <p>{spainChrome
          ? tx(`Negocios de servicios locales pueden elegir Website a ${p("websiteMo", "eur")}/mes, Lead System a ${p("leadMo", "eur")}/mes, Plus a ${p("plusMo", "eur")}/mes u Own It por ${p("ownIt", "eur")}.`)
          : tx(`Negocios de servicios en cualquier parte de Estados Unidos pueden elegir Website a ${p("websiteMo", "usd")}/mes, Lead System a ${p("leadMo", "usd")}/mes, Plus a ${p("plusMo", "usd")}/mes u Own It por ${p("ownIt", "usd")}.`)}</p>
        <p>{tx("El texto se adapta a tu negocio y zona. La base técnica de búsqueda se mantiene consistente, y el SEO continuo se cotiza aparte después de construir el sitio.")}</p>
        <p className="center btn-row spaced">
          <Link className="btn btn--primary" href={href("/pricing")} prefetch={false}>{tx("Ver planes y precios")}</Link>
          <Link className="btn btn--ghost" href={href("/portfolio")} prefetch={false}>{tx("Ver el portafolio")}</Link>
        </p>
      </Section>
      <Section>
        <h2 className="center"><HL text={tx("Elige tu industria")} mark={tx("tu industria")} /></h2>
        <p className="center muted">{tx("Cada página de oficio cubre su búsqueda de diseño web. Úsalas cuando ya sabes el trabajo que vendes.")}</p>
        <CostGuides
          variant="design"
          label={tx("Sitios por oficio")}
          ariaLabel={tx("Diseño web por oficio")}
          eyebrow={tx("Oficios")}
          featured={{
            href: href("/industries"),
            name: tx("y más"),
            title: tx("Cualquier negocio local: si te llaman tus clientes, podemos ayudarte."),
            mark: "+",
          }}
          guides={[
            { href: href("/industries/plumbing"), name: tx("Plomería"), title: tx("diseño web para plomeros"), iconSlug: "plumbing" },
            { href: href("/industries/hvac"), name: "HVAC", title: tx("diseño web de HVAC"), iconSlug: "hvac" },
            { href: href("/industries/electrical"), name: tx("Electricistas"), title: tx("diseño web para electricistas"), iconSlug: "electrical" },
            { href: href("/industries/roofing"), name: tx("Techos"), title: tx("diseño web de techos"), iconSlug: "roofing" },
            { href: href("/industries/garage-doors"), name: tx("Puertas de garaje"), title: tx("diseño web de puertas de garaje"), iconSlug: "garage-doors" },
            { href: href("/industries/landscaping"), name: tx("Paisajismo"), title: tx("diseño web de paisajismo"), iconSlug: "landscaping" },
            { href: href("/industries/pressure-washing"), name: tx("Lavado a presión"), title: tx("diseño web de lavado a presión"), iconSlug: "pressure-washing" },
            { href: href("/industries/junk-removal"), name: tx("Retiro de chatarra"), title: tx("diseño web de retiro de chatarra"), iconSlug: "junk-removal" },
            { href: href("/industries/tree-care"), name: tx("Cuidado de árboles"), title: tx("diseño web de servicio de árboles"), iconSlug: "tree-care" },
          ]}
        />
      </Section>
      <Section narrow>
        <h2 className="center">{tx("Preguntas sobre tu sitio")}</h2>
        <Faq items={faqs} />
      </Section>
      <CtaBand
        h={tx("¿Listo para ver tu inicio?")}
        mark={tx("tu inicio")}
        sub={tx("Cuéntanos tu negocio, una dirección de diseño y lo que tengas de marca. Preparamos tu vista previa gratis del inicio—sin tarjeta.")}
        btn={tx("Quiero mi vista previa gratis")}
        href={href("/contact")}
        {...band}
      />
    </>
  );
}

function Seo({ locale, tx, href, lang, band }: PageBits) {
  const faqs = [
    { q: tx("¿Cuándo debería notar avance con el SEO?"), a: tx("Es un trabajo de largo plazo. Los ajustes técnicos pueden mostrar movimiento en unas semanas, pero una mejora importante en posiciones y tráfico suele tardar de tres a seis meses o más. La competencia y el punto de partida influyen.") },
    { q: tx("¿Prometen el primer lugar en Google?"), a: tx("No. Una agencia no controla los resultados de Google, así que no puede prometer el número uno de forma responsable. Trabajamos lo que mejora la visibilidad y reportamos impresiones, clics y leads.") },
    { q: tx("¿Qué revisan en una auditoría de SEO?"), a: tx("Revisamos salud técnica, indexación, velocidad, uso en celular, títulos, encabezados, contenido faltante y enlaces internos. Después ordenamos los arreglos por prioridad.") },
    { q: tx("¿Pueden mejorar el sitio que ya tengo?"), a: tx("Sí. Podemos trabajar en el sitio actual o recomendar uno nuevo si la plataforma está frenando el resultado.") },
    { q: tx("¿Qué van a medir?"), a: tx("Seguimos impresiones, clics, posiciones y leads con Search Console y analítica, y compartimos los resultados en un calendario claro.") },
  ];
  return (
    <>
      <ContentSchema path={href("/seo-services")} title={tx(PAGE_META["/seo-services"].title)} description={tx(PAGE_META["/seo-services"].description)} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: "SEO", path: href("/seo-services") }]} faqs={faqs} serviceType="SEO" inLanguage={lang} />
      <PageHero locale={locale} h1={tx("SEO para que te encuentre la gente correcta")} mark={tx("gente correcta")} sub={tx("Mejoramos la parte técnica, las páginas y el contenido que ayudan a descubrir tu negocio en Google.")} image="local-seo" imageAlt={tx("Pines de mapa y un panel de búsqueda")} />
      <Section>
        <h2 className="center">{tx("Qué cubre el SEO para contratistas")}</h2>
        <div className="grid grid--3">
          <IconCard title={tx("Base técnica")} text={tx("Revisamos rastreo, indexación, velocidad, celular, mapa del sitio y datos estructurados para Google.")} icon="technical-seo" />
          <IconCard title={tx("Mejoras en cada página")} text={tx("Ajustamos títulos, descripciones, encabezados y enlaces según cómo buscan de verdad tus clientes.")} icon="on-page-optimization" />
          <IconCard title={tx("Búsquedas reales")} text={tx("Buscamos demanda e intención útiles y conectamos cada búsqueda con la página que puede responderla bien.")} icon="keyword-research" />
          <IconCard title={tx("Contenido útil")} text={tx("Planeamos servicios y artículos que responden dudas reales, sin agregar texto solo para llenar espacio.")} icon="content-strategy" />
          <IconCard title={tx("Alcance local o nacional")} text={tx("El trabajo puede enfocarse en tu zona, en búsquedas nacionales o en una mezcla razonable de ambas áreas.")} icon="local-seo" />
          <IconCard title={tx("Informes fáciles de leer")} text={tx("Ves impresiones, clics, posiciones y leads de Search Console y analítica en un solo informe claro.")} icon="reporting" />
        </div>
      </Section>
      <Section tint>
        <MediaSplit image="website-audit" alt={tx("Panel de auditoría del sitio con una lista de búsqueda y rendimiento")} locale={locale}>
          <h2><HL text={tx("Cómo priorizamos el trabajo")} mark={tx("priorizamos")} /></h2>
          <p>{locale === "es-ES"
            ? tx("Trabajamos con negocios de servicios locales, cubras una ciudad o una zona más amplia. Primero va la base: un sitio rápido, rastreable, con títulos claros y contenido útil. Nadie puede garantizar posiciones.")
            : tx("Trabajamos con negocios de servicios en Estados Unidos, cubras una ciudad o una zona más amplia. Primero va la base: un sitio rápido, rastreable, con títulos claros y contenido útil. Nadie puede garantizar posiciones.")}</p>
        </MediaSplit>
      </Section>
      <Section narrow><Faq items={faqs} /></Section>
      <CtaBand h={tx("¿Quieres saber qué ve Google?")} mark={tx("qué ve Google")} sub={tx("Empieza con una revisión gratis del sitio y su configuración de búsqueda.")} btn={tx("Revisar mi sitio")} href={href("/audit")} {...band} />
    </>
  );
}

function Pricing({ locale, tx, href, lang }: { locale: Locale; tx: (s: string) => string; href: (p: string) => string; lang: string }) {
  const spainChrome = locale === "es-ES";
  const currency = spainChrome ? "eur" as const : "usd" as const;
  const plans = spanishPlans(tx, { currency });
  const faqs = homeFaqs(tx, spainChrome);
  const pricingMeta = metaFor("/pricing", locale) ?? PAGE_META["/pricing"];
  const table = [
    { group: tx("El sitio"), rows: [[tx("Páginas incluidas"), tx("Hasta 5"), tx("Hasta 10"), tx("Hasta 20"), tx("Hasta 10")], [tx("Hosting, SSL, respaldos"), tx("Incluido"), tx("Incluido"), tx("Incluido"), tx("12 meses")], [tx("Dominio (año 1)"), tx("Incluido"), tx("Incluido"), tx("Incluido"), tx("Incluido")], [tx("Cambios chicos"), tx("2 / mes, 2 días"), tx("Sin tope, 1 día"), tx("Sin tope, el mismo día"), tx("30 min / mes")], [tx("Páginas nuevas"), p("newPage", currency), tx("1 / mes"), tx("2 / mes"), tx("Cotizado")], [tx("Los archivos son tuyos"), "—", "—", "—", tx("Sí")]] },
    { group: tx("Seguimiento"), rows: [[tx("Texto si no contestas"), tx(`Extra ${p("textBackAddonMo", currency)} / mes`), tx(`Opcional · ${p("secondNumberMo", currency)}/mes 2.º número + operador`), tx(`Opcional · EN/ES · ${p("secondNumberMo", currency)}/mes 2.º número + operador`), tx(`Extra ${p("textBackAddonMo", currency)} / mes`)], [tx("Reseñas de Google"), "—", tx("Después de cada trabajo"), tx("Inglés y español"), "—"], [tx("Perfil de Negocio de Google"), "—", tx("Ajuste"), tx("Ajuste + 2 publicaciones"), "—"], [tx("Llamadas y reporte"), "—", tx("Mensual"), tx("Mensual"), "—"], [tx("Sitio bilingüe"), "—", "—", tx("Sí"), "—"]] },
    { group: tx("El acuerdo"), rows: [[tx("Garantía de 60 días"), "—", tx("Sí"), tx("Sí"), "—"], [tx("Devolución en 30 días"), tx("Sí"), tx("Sí"), tx("Sí"), tx("Sí")], [tx("Cobro"), tx("Mes a mes"), tx("Mes a mes"), tx("Mes a mes"), tx("Un pago")], [tx("Cancela cuando quieras"), tx("Sí"), tx("Sí"), tx("Sí"), "—"], [tx("Precio fijo"), tx("24 meses"), tx("24 meses"), tx("24 meses"), tx("Un pago")], [tx("Precio"), `${p("websiteMo", currency)} / mes`, `${p("leadMo", currency)} / mes`, `${p("plusMo", currency)} / mes`, p("ownIt", currency)]] },
  ];
  return (
    <>
      <ContentSchema path={href("/pricing")} title={pricingMeta.title} description={pricingMeta.description} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: tx("Precios"), path: href("/pricing") }]} faqs={faqs} serviceType={tx("Diseño web")} products={plans} inLanguage={lang} />
      <PageHero locale={locale} h1={tx("Costo de un sitio web para contratistas: planes que se adaptan al trabajo")} mark={tx("planes que se adaptan al trabajo")} sub={tx("Empieza con el sitio que necesita tu negocio y agrega el seguimiento que quieras. Todos los planes comienzan con una vista previa gratis.")} image="pricing" imageAlt={tx("Precios con una tarjeta y palomas")} />
      <Section>
        <div className="free-preview">
          <div className="free-preview__copy">
            <span className="free-preview__mark" aria-hidden="true" />
            <div>
              <b>{tx("Vista previa gratis de la página principal en 2 días hábiles.")}</b>
              <span>{tx("Cada plan empieza con una vista previa gratis. Sin tarjeta y sin obligación.")}</span>
            </div>
          </div>
          <span className="free-preview__tag">{tx("Vista previa gratis primero")}</span>
        </div>
        <div className="plans">
          {plans.map((plan) => (
            <article id={plan.slug === "lead-system" ? "lead-system" : undefined} className={`plan${plan.popular ? " plan--pop" : ""}`} key={plan.slug}>
              {plan.popular && <span className="plan__badge">{tx("El más elegido")}</span>}
              <div className="plan__intro">
                <h2 className="plan-title">{plan.name}</h2>
                <p className="plan__tagline">{plan.tagline}</p>
                {!spainChrome && plan.slug !== "own-it" && <SpanishPlanSticker slug={plan.slug} />}
                {!spainChrome && plan.slug === "own-it" && <p className="plan__price"><strong>$1,497</strong> <small>un solo pago</small></p>}
                <p className="plan__note">{plan.note}</p>
                {plan.guarantee && <p className="plan__guarantee">{tx("Incluye la garantía de 60 días")}</p>}
                <p className="plan__guarantee plan__guarantee--refund">{tx("Garantía de devolución en 30 días")}</p>
                <Link className="btn plan__cta btn--primary" href={`${href("/contact")}?plan=${plan.slug}`} prefetch={false}>{plan.cta}</Link>
              </div>
              <div className="plan__body">
                <p className="plan__includes">{tx("Qué incluye")}</p>
                <ul className="ticks">{plan.features.map(([title, detail]) => <li key={title}><b>{title}</b><span>{detail}</span></li>)}</ul>
              </div>
            </article>
          ))}
        </div>
        <p className="pay-bridge">{tx("¿Ya aprobaste la vista previa?")} <Link className="trust-mark" href={withLocale(locale, "/pay")} prefetch={false}>{tx("Seguir al pago")}</Link>.</p>
        <div className="guarantee-stack">
          <div className="guarantee-band">
            <GuaranteeBadge alt={tx("Garantía de leads rastreados de 60 días")} />
            <div>
              <h3><HL text={tx("¿Cero leads rastreados en 60 días? Condonamos dos cargos.")} mark={tx("dos cargos")} /></h3>
              <p>{tx("Solo Lead System y Plus: si no recibes leads rastreados durante tus primeros 60 días en vivo, se condonan los cargos tercero y cuarto. Cuenta una llamada de 30 segundos o más, una respuesta al mensaje tras una llamada perdida o un formulario real de cotización; no cuentan spam, números equivocados, solicitudes de empleo, proveedores ni clientes actuales. Una garantía por negocio, con la cuenta al corriente. No aplica si un cambio tuyo impide el seguimiento o si pausas o cancelas antes del día 60. Own It no está incluido.")}</p>
              <OpenDialog id="guarantee" className="trust-mark">{tx("Leer la garantía")}</OpenDialog>
            </div>
          </div>
          <div className="guarantee-band guarantee-band--refund">
            <div>
              <h3><HL text={tx("Garantía de devolución en 30 días")} mark={tx("devolución")} /></h3>
              <p>{tx("Todos los planes incluyen una garantía de devolución de 30 días. Si no quedas satisfecho con tu sitio en los primeros 30 días desde el lanzamiento, te devolvemos tu pago más reciente completo. Debes pedirlo por escrito. No cubre costos de terceros que ya hayamos pagado.")}</p>
              <OpenDialog id="refund" className="trust-mark">{tx("Leer los detalles de la devolución")}</OpenDialog>
            </div>
          </div>
        </div>
        <aside className="pricing-terms" aria-labelledby="pricing-terms-heading">
          <header className="pricing-terms__head">
            <b id="pricing-terms-heading">{tx("Los términos, en claro")}</b>
            <p>{tx("Resumen en lenguaje sencillo de cobro, cancelación, textos y garantías. El acuerdo que apruebas al pagar manda si algo difiere.")}</p>
          </header>
          <div className="pricing-terms__grid">
            <section className="pricing-terms__group">
              <h3>{tx("Cobro")}</h3>
              <ul>
                <li>{tx(`Los planes mensuales son ${p("zeroDown", currency)} de entrada y mes a mes desde el lanzamiento. No hay contrato largo ni cargo por cancelar.`)}</li>
                <li>{tx("Tu precio mensual queda fijo 24 meses desde el lanzamiento; después avisamos al menos 30 días antes de cualquier cambio.")}</li>
                <li>{tx("El dominio del año 1 va incluido en todos los planes mensuales y en Own It, a tu nombre. Las renovaciones posteriores se cobran al costo.")}</li>
              </ul>
            </section>
            <section className="pricing-terms__group">
              <h3>{tx("Cancelar y quedarte con el sitio")}</h3>
              <ul>
                <li>{tx("Cancela cuando quieras por texto, correo o Messenger. El sitio sigue en línea hasta el final del período que ya pagaste.")}</li>
                <li>{tx(`Cuando ese período termina, el hosting y la administración se detienen y el sitio sale de línea. Para quedártelo, pide una compra de ${p("ownIt", currency)} por escrito de los archivos para hospedarlos tú—o pasa a Own It antes de que termine el período. Pide las condiciones por escrito antes de cancelar.`)}</li>
              </ul>
            </section>
            <section className="pricing-terms__group">
              <h3>{tx("Texto si no contestas")}</h3>
              <ul>
                <li>{tx("El mensaje tras una llamada perdida es un extra opcional. Se necesita una línea dedicada de la empresa.")}</li>
                <li>{tx(`En Lead System o Plus, un segundo número de seguimiento cuesta ${p("secondNumberMo", currency)} al mes, más tarifas del operador.`)}</li>
                <li>{tx("La aprobación del operador suele tardar 10 a 15 días y no está garantizada.")}</li>
                <li>{tx(`En Website u Own It, puedes agregar el mensaje tras una llamada perdida por ${p("textBackAddonMo", currency)} al mes (mismas reglas de línea dedicada y operador).`)}</li>
              </ul>
            </section>
            <section className="pricing-terms__group">
              <h3>{tx("Garantías")}</h3>
              <ul>
                <li>{tx("Lead System y Plus incluyen la garantía de leads de 60 días. Own It no.")}</li>
                <li>{tx("Todos los planes incluyen una garantía de devolución de 30 días. Si no quedas satisfecho en los primeros 30 días desde el lanzamiento, te devolvemos tu pago más reciente completo si lo pides por escrito. No cubre costos de terceros que ya hayamos pagado.")}</li>
                <li>{tx("Un lead rastreado es una llamada de 30 segundos o más, alguien que responde al texto, o un formulario real. No cuentan spam, números equivocados, solicitantes ni clientes actuales.")}</li>
                <li>{tx("La garantía de 60 días es una por negocio y aplica solo con la cuenta al corriente.")}</li>
              </ul>
            </section>
            <section className="pricing-terms__group">
              <h3>{tx("Cambios y Own It")}</h3>
              <ul>
                <li>{tx("Un cambio chico toma 30 minutos o menos. Las peticiones se atienden de una en una.")}</li>
                <li>{tx(`En Own It, los cambios chicos se hacen en 2 días hábiles y el tiempo no usado no se acumula. Después de 12 meses, el Cuidado del sitio opcional es ${p("siteCareMo", currency)} al mes por hosting y hasta 30 minutos de cambios.`)}</li>
                <li>{tx("Las renovaciones de dominio posteriores se cobran al costo, las páginas nuevas en Own It se cotizan por escrito y los precios no incluyen impuestos, si los hay.")}</li>
              </ul>
            </section>
          </div>
          <div className="pricing-terms__foot">
            <div className="plan-notes plan-notes--compact" aria-label={tx("Detalles del mensaje tras una llamada perdida")}>
              <p className="plan-notes__label">{tx("Texto si no contestas")}</p>
              <div className="pricing-footnote pricing-footnote--bullets plan-notes__footnote">
                <ul>
                  <li>{tx("El mensaje tras una llamada perdida es un extra opcional. Se necesita una línea dedicada de la empresa.")}</li>
                  <li>{tx(`En Lead System o Plus, un segundo número de seguimiento cuesta ${p("secondNumberMo", currency)} al mes si lo usas.`)}</li>
                  <li>{tx("Pueden aplicar tarifas del operador.")}</li>
                  <li>{tx("La aprobación del operador suele tardar 10 a 15 días y no está garantizada.")}</li>
                </ul>
              </div>
            </div>
            <Link href={href("/terms")} prefetch={false}>{tx("Términos completos del plan →")}</Link>
          </div>
        </aside>
      </Section>
      <Section tint>
        <h2 className="center"><HL text={tx("Mira qué cubre cada plan")} mark={tx("cada plan")} /></h2>
        <MobilePlanComparison
          plans={plans.map((plan, index) => ({ ...plan, price: table[2].rows[5][index + 1], sticker: plan.slug === "own-it" ? null : undefined }))}
          sections={table}
          hint={tx("Toca un plan para ver qué incluye. Abre dos para comparar.")}
          popularLabel={tx("El más elegido")}
          includedLabel={tx("Incluido")}
          hideStickers
        />
        <div className="table-scroll pricing-comparison-table" role="region" aria-label={tx("Comparación de planes")} tabIndex={0}><table className="plan-table"><thead><tr><th scope="col">{tx("Qué recibes")}</th>{plans.map((plan, planIndex) => <th scope="col" className={plan.popular ? "is-pop" : undefined} key={plan.slug}><span className="plan-table__name">{plan.name}<br /><small>{table[2].rows[5][planIndex + 1]}</small></span></th>)}</tr></thead>
          {table.map((section) => <tbody key={section.group}><tr className="plan-table__group"><th colSpan={5}><span>{section.group}</span></th></tr>{section.rows.map(([label, ...values]) => <tr key={label}><th scope="row">{label}</th>{values.map((value, i) => <td className={i === 1 ? "is-pop" : undefined} key={`${label}-${i}`}>{value}</td>)}</tr>)}</tbody>)}
        </table></div>
        <OwnershipCompare
          heading={tx(ES_OWNERSHIP.headline)}
          mark="frente a"
          data={ES_OWNERSHIP}
        />
      </Section>
      <Section>
        <h2 className="center"><HL text={tx("Costo del sitio por oficio")} mark={tx("por oficio")} /></h2>
        <p className="center muted">{tx("Los mismos cuatro planes. Cada guía explica qué cambia por tipo de trabajo.")}</p>
        <CostGuides
          label={tx("Qué cuesta un sitio para estos oficios")}
          ariaLabel={tx("Guías de costo por oficio")}
          featured={{ href: href("/web-design"), name: tx("Todos los oficios"), title: tx("diseño web para contratistas") }}
          guides={[
            { href: href("/blog/plumber-website-cost"), name: tx("Plomería"), title: tx("costo de página web para plomeros"), iconSlug: "plumbing" },
            { href: href("/blog/hvac-website-cost"), name: "HVAC", title: tx("costo de página web de HVAC"), iconSlug: "hvac" },
            { href: href("/blog/electrician-website-cost"), name: tx("Electricistas"), title: tx("costo de página web para electricistas"), iconSlug: "electrical" },
            { href: href("/blog/roofing-website-cost"), name: tx("Techos"), title: tx("costo de página web de techos"), iconSlug: "roofing" },
            { href: href("/blog/landscaping-website-cost"), name: tx("Paisajismo"), title: tx("costo de página web de paisajismo"), iconSlug: "landscaping" },
            { href: href("/blog/trade-website-cost-guide"), name: tx("Guía de costo"), title: tx("costo de sitios web por oficio"), iconSlug: "garage-doors" },
            { href: href("/blog/pressure-washing-website-cost"), name: tx("Lavado a presión"), title: tx("costo de página web de lavado a presión"), iconSlug: "pressure-washing" },
            { href: href("/blog/contractor-website-pages-guide"), name: tx("Guía de páginas"), title: tx("páginas esenciales para contratistas"), iconSlug: "junk-removal" },
            { href: href("/industries/tree-care"), name: tx("Cuidado de árboles"), title: tx("diseño web de servicio de árboles"), iconSlug: "tree-care" },
          ]}
        />
      </Section>
      <Section narrow><Faq items={faqs} /></Section>
    </>
  );
}

function About({ locale, tx, href, lang }: { locale: Locale; tx: (s: string) => string; href: (p: string) => string; lang: string }) {
  const faqs = homeFaqs(tx, locale === "es-ES").slice(0, 4);
  const steps: Step[] = [
    { tab: "Preview", label: tx("Vista previa"), title: tx("Lo ves primero"), text: tx("La vista previa es el punto de partida. La apruebas, pides cambios o te vas.") },
    { tab: "Plan", label: tx("Plan"), title: tx("Queda por escrito"), text: tx("Qué incluye el plan y la fecha de lanzamiento se confirman por escrito — normalmente 5 días hábiles después de aprobar la vista previa y enviarnos el contenido.") },
    { tab: "Build", label: tx("Construcción"), title: tx("El sitio completo"), text: tx("Servicios, zona, fotos y el dominio, con tu aprobación antes de publicar.") },
    { tab: "Launch", label: tx("Lanzamiento"), title: tx("En vivo"), text: tx("Publicamos en la fecha que confirmamos por escrito. Lead System y Plus incluyen solicitudes de reseña después del trabajo. El mensaje opcional para llamadas perdidas empieza tras la aprobación del operador.") },
    { tab: "Grow", label: tx("Crecer"), title: tx("Se mantiene"), text: tx("Cambios, llamadas y reseñas en Lead System y Plus, para que veas los leads en un reporte.") },
  ];
  return (
    <>
      <ContentSchema path={href("/about")} title={(metaFor("/about", locale) ?? PAGE_META["/about"]).title} description={(metaFor("/about", locale) ?? PAGE_META["/about"]).description} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: tx("Nosotros"), path: href("/about") }]} faqs={faqs} inLanguage={lang} />
      <PageHero locale={locale} h1={tx("Un equipo pequeño para negocios de servicios")} mark={tx("negocios de servicios")} sub={locale === "es-ES"
        ? tx("Creamos sitios, mejoramos la visibilidad, pedimos reseñas en Google y ofrecemos texto opcional si no contestas, para negocios de servicios locales.")
        : tx("Creamos sitios, mejoramos la visibilidad, pedimos reseñas en Google y ofrecemos texto opcional si no contestas, para negocios en Estados Unidos.")} image="about" imageAlt={tx("Computadora y un boceto de una página de inicio")} />
      <Section tint>
        <div className="two-col">
          <div>
            <h2><HL text={tx("Para negocios que dependen del teléfono")} mark={tx("dependen del teléfono")} /></h2>
            <p>{locale === "es-ES"
              ? tx("Kinexis trabaja con fontanería, HVAC, electricidad, techos, jardinería y otros negocios de servicios locales. Tus clientes buscan cuando necesitan ayuda, así que el sitio y el seguimiento dejan claro qué hacer después.")
              : tx("Kinexis trabaja con plomería, HVAC, electricidad, techos, jardinería y otros negocios en Estados Unidos. Tus clientes buscan cuando necesitan ayuda, así que el sitio y el seguimiento dejan claro qué hacer después.")}</p>
            <Link className="btn btn--primary" href={href("/contact")} prefetch={false}>{tx("Cuéntanos sobre tu sitio")}</Link>
          </div>
          <div>
            <h2><HL text={tx("Lo que mantenemos sencillo")} mark={tx("sencillo")} /></h2>
            <ul className="ticks ticks--orange">
              <li><b>{tx("Cuatro planes definidos")}</b><span>{tx("Elige el sitio y el seguimiento que necesitas")}</span></li>
              <li><b>{tx("La parte técnica resuelta")}</b><span>{tx("Los planes mensuales incluyen hosting, SSL y cambios chicos")}</span></li>
              <li><b>{tx("Una recomendación honesta")}</b><span>{tx("Te decimos si un plan no le conviene a tu negocio")}</span></li>
            </ul>
          </div>
        </div>
      </Section>
      <Section>
        <article id="colton-wehr" className="prose">
          <p className="eyebrow">{tx("Quién construye los sitios")}</p>
          <h2><HL text={tx("Colton Wehr, Lead Web Designer & Developer")} mark="Colton Wehr" /></h2>
          <p>{tx("Colton Wehr es Lead Web Designer & Developer en Kinexis Digital. Diseña y desarrolla los sitios para contratistas, la estructura de SEO local y los caminos de conversión de este sitio y de los proyectos publicados. El trabajo es directo: vistas previas del inicio, arquitectura de páginas de servicio, llamadas desde el celular y la base técnica que Google necesita para leer un sitio de oficio.")}</p>
          <p>{tx("Kinexis Digital trabaja con negocios de servicios en todo Estados Unidos. Este sitio no publica una calle porque la empresa atiende clientes a nivel nacional, no desde un local. El teléfono y el correo son (307) 500-3371 y hello@kinexisdigital.com.")}</p>
          <p>{tx("Los trabajos publicados incluyen Preferred Plumbing Solutions en Spirit Lake, Idaho, y A1 Property Services en Cedar Falls, Iowa. Esos casos están en inglés en el portafolio. Esta página no inventa credenciales, premios ni conteos de leads.")}</p>
          <p>{tx("Cada proyecto nuevo empieza con una vista previa gratis del inicio en 2 días hábiles, con $0 de entrada en los planes mensuales.")}</p>
        </article>
      </Section>
      <Section tint><h2 className="center"><HL text={tx("Una forma práctica de empezar")} mark={tx("de empezar")} /></h2><Stepper steps={steps} /></Section>
      <Section narrow><Faq items={faqs} /></Section>
    </>
  );
}

function Contact({ locale, tx, href, lang }: { locale: Locale; tx: (s: string) => string; href: (p: string) => string; lang: string }) {
  return (
    <>
      <ContentSchema path={href("/contact")} title={tx(PAGE_META["/contact"].title)} description={tx(PAGE_META["/contact"].description)} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: tx("Contacto"), path: href("/contact") }]} inLanguage={lang} />
      <PageHero locale={locale} h1={<HL text={tx("¿Quieres ver tu página de inicio?")} mark={tx("página de inicio")} phrase />} sub={tx("Cuéntanos sobre tu negocio y te ayudamos a decidir si uno de los planes te conviene.")} image="contact" imageAlt={tx("Teléfono, sobre y burbujas de chat")} />
      <Section><div className="contact-grid contact-grid--split">
        <div className="form-shell">
          <h2 className="card-title">{tx("Cuéntanos sobre tu negocio")}</h2>
          <p className="muted">{tx("Elige qué necesitas. Si pides una vista previa gratis de tu página, te preguntaremos algunos detalles más para que sea útil para tu negocio.")}</p>
          <Form
            locale="es"
            metaForm="contact"
            fields={[{ label: tx("Nombre"), name: "name", required: true, auto: "given-name" }, { label: tx("Correo"), name: "email", kind: "email", auto: "email" }, { label: tx("Teléfono"), name: "phone", kind: "tel", auto: "tel" }, { label: tx("Nombre del negocio"), name: "business", required: true, auto: "organization" }, { label: tx("Oficio y ciudad (ej. Plomería, Boise)"), name: "trade", required: true }, { label: tx("Sitio web actual (opcional)"), name: "website", auto: "url" }]}
            contactInquiry={{ locale: "es", followupHref: href("/intake") }}
            button={tx("Enviar mi consulta")}
            fast
            fastText={tx("Sin tarjeta. Respondemos rápido.")}
          />
          <div className="inline-action center">
            <p>{tx("¿Prefieres hablarlo?")}</p>
            <Link className="btn btn--ghost" href={href("/strategy-call")} prefetch={false}>{tx("Agendar")}</Link>
          </div>
        </div>
        <aside className="contact-info">
          <div className="card"><h2 className="card-title">{tx("Llamar")}</h2><p><a href={telHref(SITE.phone)}>{SITE.phone}</a></p></div>
          <div className="card"><h2 className="card-title">{tx("Correo")}</h2><p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p></div>
          <div className="card"><h2 className="card-title">{tx("Zona")}</h2><p>{locale === "es-ES"
            ? tx("Negocios de servicios locales. Inglés y español en el plan Plus.")
            : tx("Negocios en Estados Unidos. Inglés y español en el plan Plus.")}</p></div>
          <div className="card"><h2 className="card-title">{tx("Agenda")}</h2><p className="muted">{tx("¿Prefieres hablarlo? Agenda una llamada corta.")}</p><p className="spaced"><Link className="btn btn--ghost" href={href("/strategy-call")} prefetch={false}>{tx("Agendar")}</Link></p></div>
        </aside>
      </div></Section>
    </>
  );
}

function Audit({ locale, tx, href, lang }: { locale: Locale; tx: (s: string) => string; href: (p: string) => string; lang: string }) {
  const aside = [[tx("Velocidad de las páginas"), tx("Revisamos qué tan rápido abren las páginas principales en celular y computadora."), "audit-speed"], [tx("Configuración de búsqueda"), tx("Revisamos títulos, encabezados, indexación y las señales básicas que lee Google."), "search-optimized"], [tx("Uso en el celular"), tx("Vemos cómo cabe, se lee y funciona el sitio en una pantalla de teléfono."), "audit-mobile"], [tx("Llamadas y formularios"), tx("Comprobamos si queda claro cómo llamar, preguntar o pedir una cotización."), "audit-conversion"]] as const;
  return (
    <>
      <ContentSchema path={href("/audit")} title={tx(PAGE_META["/audit"].title)} description={tx(PAGE_META["/audit"].description)} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: tx("Auditoría"), path: href("/audit") }]} inLanguage={lang} serviceType={tx("Auditoría de sitio y SEO")} />
      <PageHero locale={locale} h1={tx("Recibe una lista clara de cambios")} mark={tx("lista clara")} sub={tx("Mándanos el enlace. Lo revisamos y te decimos qué cambios merecen atención primero.")} image="website-audit" imageAlt={tx("Tablero de auditoría con una lupa")} />
      <Section><div className="contact-grid contact-grid--split">
        <div className="form-shell">
          <h2 className="card-title">{tx("Pide tu auditoría gratis")}</h2>
          <p className="muted">{tx("Comparte la URL y te enviamos una lista clara de prioridades. Sin tarjeta.")}</p>
          <Form locale="es" metaForm="audit" conversion="audit" hiddenFields={{ topic: "audit" }} button={tx("Pedir mi auditoría")} fields={[{ label: tx("Tu nombre"), name: "name", required: true, auto: "name" }, { label: tx("Correo"), name: "email", kind: "email", required: true, auto: "email" }, { label: tx("URL del sitio"), name: "url", kind: "url", required: true }, { label: tx("¿Qué debemos ver primero?"), name: "notes", kind: "textarea" }]} />
        </div>
        <aside className="contact-info">{aside.map(([h, t, icon]) => <div className="card" key={icon}><Icon name={icon} alt={h} size={64} /><h2 className="card-title">{h}</h2><p className="muted">{t}</p></div>)}</aside>
      </div></Section>
      <Section tint>
        <div className="prose">
          <h2>{tx("Qué revisa la auditoría")}</h2>
          <p>{tx("Revisamos velocidad, indexación, títulos, uso en celular y si se puede llamar o pedir cotización sin buscar. Recibes una lista de prioridades, no un informe genérico.")}</p>
          <p>{tx("La auditoría es un camino secundario para quien ya tiene sitio. La oferta principal sigue siendo la vista previa gratis del inicio en 2 días hábiles, sin tarjeta.")}</p>
        </div>
      </Section>
    </>
  );
}

function Industries({ locale, tx, href, lang, band }: PageBits & { locale: Locale }) {
  const industries = localizedIndustries(locale);
  return (
    <>
      <ContentSchema path={href("/industries")} title={tx(PAGE_META["/industries"].title)} description={tx(PAGE_META["/industries"].description)} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: tx("Industrias"), path: href("/industries") }]} inLanguage={lang} />
      <PageHero locale={locale} eyebrow={tx("Industrias")} h1={tx("Un sitio que encaja con tu negocio")} mark={tx("tu negocio")} sub={tx("Elige el tipo de trabajo para ver sus servicios comunes, las páginas útiles y el seguimiento del día a día.")} image="industries" imageAlt={tx("Sitios web para distintos negocios de servicios locales")}>
        <p className="btn-row"><Link className="btn btn--primary" href={href("/contact")} prefetch={false}>{tx("Solicitar mi vista previa gratis")}</Link><Link className="btn btn--ghost" href={href("/pricing")} prefetch={false}>{tx("Ver precios")}</Link></p>
      </PageHero>
      <Section tint>
        <div className="trades-feature">
          <div className="trades-feature__copy">
            <p className="eyebrow">{tx("Elige tu oficio")}</p>
            <h2><HL text={tx("Encuentra el trabajo que haces")} mark={tx("trabajo que haces")} /></h2>
            <p className="muted">{tx("Los cuatro planes son los mismos. Cambian las páginas y el texto para las llamadas que sí recibe tu negocio.")}</p>
          </div>
          <HomeSectionArtwork
            name="homepage-built-for-your-trade"
            alt={tx("Un sitio web rodeado de herramientas de varios negocios de servicios")}
            className="home-section-art--trades"
            locale={locale}
          />
        </div>
        <IndustryGrid
          layout="index"
          columns={4}
          industries={industries}
          base={href("/industries")}
          moreHref={href("/contact")}
          moreLabel={tx("y más")}
          moreMeta={tx("Cualquier negocio local: si te llaman tus clientes, podemos ayudarte.")}
          moreLayout="cell"
        />
      </Section>
      <Section narrow>
        <div className="industry-plan-bridge">
          <p className="eyebrow">{tx("Mismos planes · Cada oficio")}</p>
          <h2 className="center"><HL text={tx("Lo que no cambia en ningún plan")} mark={tx("ningún plan")} /></h2>
          <div className="industry-plan-bridge__body">
            <p>{locale === "es-ES"
              ? tx(`La vista previa va primero, sin tarjeta. Después el sitio es uno de cuatro planes: Website a ${p("websiteMo", "eur")} al mes, Lead System a ${p("leadMo", "eur")}, Plus a ${p("plusMo", "eur")}, u Own It por ${p("ownIt", "eur")}.`)
              : tx(`La vista previa va primero, sin tarjeta. Después el sitio es uno de cuatro planes: Website a ${p("websiteMo", "usd")} al mes, Lead System a ${p("leadMo", "usd")}, Plus a ${p("plusMo", "usd")}, u Own It por ${p("ownIt", "usd")}.`)}</p>
            <p>{tx("Lead System y Plus incluyen solicitudes de reseña en Google. El mensaje tras una llamada perdida es un extra opcional en esos planes. El SEO continuo se cotiza aparte.")}</p>
          </div>
          <p className="center btn-row">
            <Link className="btn btn--ghost" href={href("/pricing")} prefetch={false}>{tx("Comparar planes")}</Link>
          </p>
        </div>
      </Section>
      <CtaBand h={tx("Mira cómo podría verse tu negocio")} mark={tx("tu negocio")} sub={tx("Preparamos la página de inicio antes de que pagues, sin tarjeta ni obligación.")} btn={tx("Solicitar mi vista previa gratis")} href={href("/contact")} {...band} />
    </>
  );
}

function Faqs({ locale, tx, href, lang, band }: PageBits) {
  const faqs = [{ q: tx("¿Qué tan rápido recibo mi vista previa gratis?"), a: tx("Tu vista previa gratis de la página principal está lista en 2 días hábiles después de recibir la información de tu negocio, sin tarjeta.") }, ...homeFaqs(tx, locale === "es-ES")];
  return (
    <>
      <ContentSchema path={href("/faqs")} title={tx(PAGE_META["/faqs"].title)} description={tx(PAGE_META["/faqs"].description)} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: tx("Preguntas"), path: href("/faqs") }]} faqs={faqs} inLanguage={lang} />
      <FaqPageSchema path={href("/faqs")} faqs={faqs} />
      <PageHero locale={locale} h1={tx("Preguntas que nos hacen los negocios")} mark={tx("nos hacen")} sub={tx("Consulta los detalles de planes, propiedad, garantía de 60 días y cancelación. Si falta tu duda, escríbenos.")} image="faqs" imageAlt={tx("Signos de interrogación")} />
      <Section tint narrow decor="light">
        <h2 className="center">{tx("Respuestas antes de comprometerte")}</h2>
        <p className="center muted">{tx("Planes, propiedad, garantías y cancelación — en lenguaje claro.")}</p>
        <Faq items={faqs} />
      </Section>
      <CtaBand h={tx("¿Necesitas una respuesta más concreta?")} mark={tx("más concreta")} sub={tx("Escribe o llama. Te explicamos los detalles del plan antes de que pagues.")} btn={tx("Contacto")} href={href("/contact")} {...band} />
    </>
  );
}

function Blog({ locale, tx, href, lang, band }: PageBits) {
  // Only list posts that have Spanish bodies — EN-only drafts 404 on /es|/es-es.
  const posts = POSTS.filter((post) => esPost(post.slug)).map((post) => {
    const es = locale === "es-ES" || locale === "es-419" ? esPostForLocale(post.slug, locale)! : esPost(post.slug)!;
    const text = locale === "es-ES" ? spainizeData(es) : es;
    return {
      ...post,
      title: text.title,
      excerpt: text.excerpt,
      category: text.category,
      image: spanishBlogImage(post.slug),
      width: 1200,
      height: 675,
    };
  });
  const blogSub = locale === "es-ES"
    ? tx("Guías de SEO, diseño y marketing para negocios de servicios locales.")
    : tx("Guías de SEO, diseño y marketing para negocios de servicios en Estados Unidos.");
  return (
    <>
      <ContentSchema path={href("/blog")} title={tx(PAGE_META["/blog"].title)} description={tx(PAGE_META["/blog"].description)} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: "Blog", path: href("/blog") }]} inLanguage={lang} />
      <PageHero locale={locale} h1={tx("Blog de marketing digital")} mark="Blog" sub={blogSub} image="blog" imageAlt={tx("Tarjetas de artículos")} />
      <Section>
        <div className="blog-hub">
          <div className="blog-hub__head">
            <div className="section-head blog-hub__intro">
              <p className="eyebrow">{tx("Artículos")}</p>
              <h2><HL text={tx("Consejos, SEO y diseño")} mark={tx("diseño")} /></h2>
              <p>{tx("Filtra la biblioteca o sigue leyendo todas las guías para negocios de servicios.")}</p>
            </div>
            <Filterable cats={[tx("Consejos"), "SEO", tx("Diseño")]} allLabel={tx("Todo")} />
          </div>
          <div className="grid grid--3 blog-index">
            {posts.map((post) => (
              <article className="card post" key={post.slug} data-cat={post.category}>
                <Link href={href(`/blog/${post.slug}`)} className="post__link" prefetch={false}><div className="post__img" style={{ aspectRatio: `${post.width} / ${post.height}` }}><DeferredImg src={imageVariant(post.image, 640, "webp")} srcSet={imageSrcSet(post.image, BLOG_IMAGE_WIDTHS)} alt={post.title} width={post.width} height={post.height} sizes={IMAGE_SIZES.blogCard} /></div></Link>
                <div className="post__body">
                  <Link href={href(`/blog/${post.slug}`)} className="post__link" prefetch={false}><p className="eyebrow">{post.category}</p><h2 className="card-title">{post.title}</h2></Link>
                  <p className="post__excerpt muted">{post.excerpt}</p>
                  <div className="post__meta">
                    <span>{post.readTime.replace(" min read", " min de lectura")}</span>
                    <Link href={href(`/blog/${post.slug}`)} className="btn btn--ghost btn--sm" aria-label={tx(`Leer ${post.title}`)} prefetch={false}>{tx("Leer la guía")}</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>
      <CtaBand h={tx("¿Quieres que lo apliquemos a tu sitio?")} mark={tx("tu sitio")} sub={tx("Empieza con una revisión o una vista previa.")} btn={tx("Revisar mi sitio")} href={href("/audit")} {...band} />
    </>
  );
}

function PostView({ locale, slug, lang }: { locale: Locale; slug: string; lang: string }) {
  const raw = locale === "es-ES" || locale === "es-419" ? esPostForLocale(slug, locale) : esPost(slug);
  const source = POSTS.find((post) => post.slug === slug);
  if (!raw || !source) notFound();
  const post = locale === "es-ES" ? spainizeData(raw) : raw;
  const coverImage = spanishBlogImage(post.slug);
  const href = (path: string) => L(locale, path);
  const tx = (text: string) => (locale === "es-ES" ? spainize(text) : text);
  const related = POSTS
    .filter((candidate) => candidate.slug !== slug && candidate.category === source.category)
    .sort((a, b) => b.date.localeCompare(a.date))
    .flatMap((candidate) => {
      const translated = locale === "es-ES" || locale === "es-419"
        ? esPostForLocale(candidate.slug, locale)
        : esPost(candidate.slug);
      return translated ? [{ candidate, translated }] : [];
    })
    .slice(0, 3);
  const formattedDate = new Date(source.date).toLocaleDateString(locale === "es-ES" ? "es-ES" : "es-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  return (
    <>
      <ArticleSchema title={post.seoTitle} description={post.excerpt} path={href(`/blog/${post.slug}`)} image={coverImage} date={source.date} modified={source.modified} section={post.category} inLanguage={lang} />
      <PageHero
        locale={locale}
        className="page-hero--article"
        eyebrow={post.category}
        h1={post.title}
        sub={
          <span className="blog-post__byline">
            <Link className="blog-post__author" href={href("/about") + "#colton-wehr"} prefetch={false}>Colton Wehr</Link>
            <span aria-hidden="true">·</span>
            <time dateTime={source.date}>{formattedDate}</time>
            <span aria-hidden="true">·</span>
            <span>{source.readTime.replace(" min read", " min de lectura")}</span>
          </span>
        }
      />
      <Section>
        <div className="container container--narrow">
          <article className="blog-post">
            <nav className="blog-post__crumb" aria-label={tx("Miga de pan")}>
              <Link href={href("/blog")} prefetch={false}>{tx("Blog")}</Link>
              <span aria-hidden="true">/</span>
              <span>{post.category}</span>
            </nav>
            <figure className="blog-post__hero">
              <img
                src={imageVariant(coverImage, 960, "webp")}
                srcSet={imageSrcSet(coverImage, BLOG_IMAGE_WIDTHS)}
                sizes={IMAGE_SIZES.blogArticle}
                alt={post.title}
                width={locale === "en" ? source.width : 1200}
                height={locale === "en" ? source.height : 675}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="blog-post__content prose">
              <p className="blog-post__lead">{post.lead}</p>
              {post.sections.map((section, idx) => (
                <section key={section.h2} className="blog-section">
                  <h2>{section.h2}</h2>
                  <div className="blog-section__body" dangerouslySetInnerHTML={{ __html: localizeHtmlHrefs(section.html, locale) }} />
                  <BlogFigureList slug={slug} index={idx} sectionCount={post.sections.length} locale={locale === "es-ES" ? "es-ES" : "es-419"} />
                </section>
              ))}
            </div>
            <footer className="blog-post__footer">
              <Link className="blog-post__back" href={href("/blog")} prefetch={false}>{tx("← Todas las guías")}</Link>
              <Link className="btn btn--ghost btn--sm" href={href("/pricing")} prefetch={false}>{tx("Ver planes y precios")}</Link>
            </footer>
          </article>
        </div>
      </Section>
      {related.length > 0 ? (
        <Section>
          <div className="container container--narrow">
            <aside className="blog-related" aria-labelledby="es-blog-related-heading">
              <h2 id="es-blog-related-heading">{tx("Más guías relacionadas")}</h2>
              <ul className="blog-related__list">
                {related.map(({ candidate, translated }) => (
                  <li key={candidate.slug}>
                    <Link href={href(`/blog/${candidate.slug}`)} prefetch={false}>
                      <span className="blog-related__title">{translated.title}</span>
                      <span className="blog-related__meta">{candidate.readTime.replace(" min read", " min de lectura")}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </Section>
      ) : null}
      <CtaBand h={tx("¿Quieres esto en tu sitio?")} mark={tx("tu sitio")} sub={tx("La revisión es gratis. La vista previa también, antes de pagar.")} btn={tx("Revisar mi sitio")} href={href("/audit")} secondary={tx("Hablar de tus opciones")} secondaryHref={href("/strategy-call")} locale={locale} />
    </>
  );
}

function spanishBlogImage(slug: string) {
  return `/blog/${slug}-es.webp`;
}

function Care({ locale, tx, href, lang, band }: PageBits) {
  return (
    <>
      <ContentSchema path={href("/website-management")} title={tx(PAGE_META["/website-management"].title)} description={tx(PAGE_META["/website-management"].description)} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: tx("Mantenimiento"), path: href("/website-management") }]} serviceType={tx("Mantenimiento web")} inLanguage={lang} />
      <PageHero locale={locale} h1={tx("Mantén tu sitio al día")} mark={tx("al día")} sub={tx("Nos encargamos del hosting, los cambios de rutina, los respaldos y la seguridad.")} image="maintenance" imageAlt={tx("Paneles de cuidado con un engrane")} />
      <Section><div className="grid grid--4">
        <IconCard level={2} title={tx("Hosting confiable")} text={tx("El sitio tiene un lugar estable donde funcionar sin que administres un servidor.")} icon="hosting" />
        <IconCard level={2} title={tx("Cambios solicitados")} text={tx("Envíanos el texto o los datos nuevos y actualizamos la página por ti al momento.")} icon="updates" />
        <IconCard level={2} title={tx("Respaldos y seguridad")} text={tx("Vigilamos el sitio y guardamos respaldos por si algo sale mal.")} icon="security" />
        <IconCard level={2} title={tx("Una persona que responde")} text={tx("Cuando necesitas un cambio, contactas a alguien que ya conoce el sitio.")} icon="support" />
      </div></Section>
      <Section tint>
        <div className="prose">
          <h2>{tx("Qué incluye el cuidado del sitio")}</h2>
          <p>{tx("Los planes mensuales incluyen hosting, SSL y cambios chicos mientras el plan está activo. Un cambio chico toma 30 minutos o menos. Own It incluye 12 meses de hosting y cambios; después, Site Care opcional es $39/mes.")}</p>
          <p>{tx("El cuidado no es un rediseño ni SEO continuo. Una página extra en Website cuesta $99. El objetivo es que el sitio siga seguro, actualizado y fácil de contactar.")}</p>
          <p>{tx("Los clientes usan el formulario de actualización para nombrar la página y el cambio. El trabajo más grande se cotiza por escrito antes de empezar.")}</p>
        </div>
        <div className="center"><Link className="btn btn--primary" href={href("/update")} prefetch={false}>{tx("Pedir un cambio")}</Link></div>
      </Section>
      <CtaBand h={tx("¿Quieres sacar el cuidado de tu lista?")} mark={tx("de tu lista")} sub={tx("Dinos qué necesita el sitio y te explicamos cómo podemos encargarnos.")} btn={tx("Empezar")} href={href("/contact")} {...band} />
    </>
  );
}

async function Reviews({ locale, tx, href, lang, band }: PageBits) {
  const reviews = await getAllReviews();
  const sourceLabels = {
    site: tx("Sitio web"),
    trustpilot: "Trustpilot",
    facebook: "Facebook",
  };
  return (
    <>
      <ContentSchema path={href("/reviews")} title={tx(PAGE_META["/reviews"].title)} description={tx(PAGE_META["/reviews"].description)} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: tx("Reseñas"), path: href("/reviews") }]} inLanguage={lang} />
      <PageHero locale={locale} h1={tx("Reseñas")} mark={tx("Reseñas")} sub={tx("Lee lo que han compartido los clientes en este sitio, en Trustpilot y en Facebook.")} image="reviews" imageAlt={tx("Tarjetas de reseñas")} />
      <Section>
        <h2 className="center"><HL text={tx("Comparte tu experiencia")} mark={tx("experiencia")} /></h2>
        <p className="center muted">{tx("Deja una reseña aquí en el sitio, o abre Trustpilot en un clic.")}</p>
        <div className="review-actions spaced">
          <LeaveTrustpilotReview label={tx("Dejar una reseña en Trustpilot")} />
        </div>
        <div className="site-review-panel form-shell spaced">
          <SiteReviewForm copy={{
            title: tx("Deja una reseña en este sitio"),
            sub: tx("Envía una reseña corta (máximo 280 caracteres). La revisamos antes de publicarla aquí. ¿Prefieres Trustpilot? Usa el botón de arriba."),
            name: tx("Tu nombre"),
            email: tx("Correo"),
            stars: tx("Calificación"),
            quote: tx("Tu reseña"),
            button: tx("Enviar mi reseña"),
            thanks: tx("Gracias — recibimos tu reseña y la publicaremos tras una revisión rápida."),
            fill: tx("Completa los campos marcados."),
            tooShort: tx("Escribe al menos 20 caracteres."),
            tooLong: tx("La reseña no puede pasar de 280 caracteres."),
            error: tx("Algo salió mal. Inténtalo de nuevo."),
            network: tx("Error de red. Inténtalo de nuevo."),
            gotcha: tx("Déjalo en blanco"),
          }} />
        </div>
      </Section>
      <Section tint>
        <h2 className="center"><HL text={tx("Lo que cuentan los clientes")} mark={tx("los clientes")} /></h2>
        <p className="center muted">
          {reviews.length > 0
            ? tx("Reseñas de este sitio, Trustpilot y Facebook — mismo formato, las más nuevas primero.")
            : tx("Aún no hay reseñas. Sé el primero en compartir tu experiencia.")}
        </p>
        {reviews.length > 0 ? (
          <div className="review-cards">
            {reviews.map((review) => <UnifiedReviewCard key={review.id} review={review} sourceLabels={sourceLabels} locale="es" />)}
          </div>
        ) : null}
      </Section>
      <CtaBand h={tx("¿Quieres un sitio que traiga trabajo?")} mark={tx("traiga trabajo")} sub={tx("Empieza con una vista previa gratis de tu negocio.")} btn={tx("Empezar")} href={href("/contact")} {...band} />
    </>
  );
}

function Upgrades({ locale, tx, href, lang, band }: PageBits) {
  const currency = locale === "es-ES" ? ("eur" as const) : ("usd" as const);
  const secondNumberNote = tx(
    `Extra para Website u Own It. Requiere línea dedicada. Un segundo número cuesta ${p("secondNumberMo", currency)}/mes si lo usas. Pueden aplicar tarifas del operador. La aprobación del operador suele tardar 10 a 15 días y no está garantizada.`,
  );
  const items = [
    ["extra-page", tx("Página extra"), tx("Agrega un servicio, una zona o una landing a Website, Lead System o Plus."), p("newPage", currency)],
    ["site-care", tx("Cuidado del sitio"), tx("Hosting, SSL y hasta 30 minutos de cambios al mes después del primer año en Own It."), `${p("siteCareMo", currency)} / mes`],
    ["missed-call-text-back", tx("Texto si no contestas"), secondNumberNote, `${p("textBackAddonMo", currency)} / mes`],
    ["new-pages", tx("Páginas nuevas en Own It"), tx("Las páginas extra de Own It se cotizan por escrito antes de empezar."), tx("Cotizado")],
  ] as const;
  return (
    <>
      <ContentSchema path={href("/upgrades")} title={tx(PAGE_META["/upgrades"].title)} description={tx(PAGE_META["/upgrades"].description)} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: tx("Extras"), path: href("/upgrades") }]} inLanguage={lang} />
      <PageHero locale={locale} h1={tx("Agrega más cuando lo necesites")} mark={tx("cuando lo necesites")} sub={tx("Empieza con el plan correcto y suma páginas, cuidado o textos cuando cambie el negocio.")} image="upgrades" imageAlt={tx("Extras alrededor de un sitio")} />
      <Section><div className="grid grid--4 upgrades">{items.map(([icon, title, text, price]) => <article className="card center" key={icon}><Icon name={icon} alt={title} /><h2 className="card-title">{title}</h2><p>{text}</p><p className="upgrade__price">{price}</p></article>)}</div></Section>
      <CtaBand h={tx("¿Necesitas ayuda para elegir un extra?")} mark={tx("elegir un extra")} sub={tx("Te decimos qué incluye tu plan y qué puedes agregar después, antes de cobrarlo.")} btn={tx("Escríbenos")} href={href("/contact")} {...band} />
    </>
  );
}

function Strategy({ locale, tx, href, lang }: { locale: Locale; tx: (s: string) => string; href: (p: string) => string; lang: string }) {
  const copy: BookingCopy = {
    fill: tx("Completa los campos marcados."),
    mail: tx("Tu app de correo debería abrirse con esta solicitud. Si no, escribe a"),
    error: tx("Algo salió mal. Inténtalo de nuevo."),
    network: tx("Error de red. Inténtalo de nuevo."),
    requested: tx("Horario pedido"),
    confirm: tx("Lo confirmamos por correo. Si ese horario está tomado, te mandamos el siguiente."),
    prev: tx("Mes anterior"),
    next: tx("Mes siguiente"),
    chooseDay: tx("Elige un día"),
    zone: tx("Días hábiles, hora del Centro. Elige un horario con al menos un día de anticipación."),
    noTimes: tx("No hay horarios este día."),
    chooseTime: tx("Elige una hora"),
    at: tx("a las"),
    firstName: tx("Nombre"),
    email: tx("Correo"),
    phone: tx("Teléfono"),
    business: tx("Tipo de negocio"),
    book: tx("Reservar este horario"),
    days: "DLMXJVS",
    dateLocale: locale === "es-ES" ? "es-ES" : "es-MX",
  };
  return (
    <>
      <ContentSchema path={href("/strategy-call")} title={tx(PAGE_META["/strategy-call"].title)} description={tx(PAGE_META["/strategy-call"].description)} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: tx("Llamada"), path: href("/strategy-call") }]} inLanguage={lang} />
      <PageHero
        locale={locale}
        h1={tx("Hablemos de tus planes para el sitio")}
        mark={tx("planes para el sitio")}
        sub={tx("En una llamada corta puedes mostrar el sitio actual, explicar el negocio y ver qué plan encaja.")}
        image="contact"
        imageAlt={tx("Teléfono, sobre y burbujas de chat")}
      />
      <Section>
        <div className="two-col two-col--book">
          <div>
            <h2><HL text={tx("Lo que vamos a revisar")} mark={tx("vamos a revisar")} /></h2>
            <ul className="ticks">
              <li>{tx("Cómo te encuentran y se ponen en contacto hoy")}</li>
              <li>{tx("Qué servicios quieres apoyar con el sitio")}</li>
              <li>{tx("Qué plan tiene sentido, incluso si ninguno te conviene")}</li>
            </ul>
            <p>{tx("La llamada es una conversación corta de alcance. Trae la URL actual si la tienes, las ciudades que sí cubres y los trabajos que quieres. No incluye garantía de ranking ni conteos inventados de leads. Los precios siguen en la página de precios.")}</p>
            <p>{tx("Elige un horario. Lo confirmamos por correo. También puedes llamar")} <a href={telHref(SITE.phone)}>{SITE.phone}</a>.</p>
            <div className="inline-action inline-action--left">
              <p>{tx("¿Prefieres escribirlo primero?")}</p>
              <Link className="btn btn--ghost" href={href("/contact")} prefetch={false}>{tx("Enviar un mensaje")}</Link>
            </div>
          </div>
          <div className="cal-shell"><BookingCalendar copy={copy} /></div>
        </div>
      </Section>
      <CtaBand
        h={tx("¿Prefieres una vista previa escrita primero?")}
        mark={tx("vista previa escrita")}
        sub={tx("Cuéntanos sobre tu negocio y preparamos un concepto gratis de la página de inicio. Sin tarjeta.")}
        btn={tx("Solicitar mi vista previa gratis")}
        href={href("/contact")}
        secondary={tx("Ver planes y precios")}
        secondaryHref={href("/pricing")}
        locale={locale}
      />
    </>
  );
}

function Terms({ locale, tx, href, lang }: { locale: Locale; tx: (s: string) => string; href: (p: string) => string; lang: string }) {
  const currency = locale === "es-ES" ? "eur" as const : "usd" as const;
  return (
    <>
      <ContentSchema path={href("/terms")} title={tx(PAGE_META["/terms"].title)} description={tx(PAGE_META["/terms"].description)} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: tx("Términos"), path: href("/terms") }]} inLanguage={lang} />
      <PageHero locale={locale} h1={tx("Términos de planes y cobro")} mark={tx("cobro")} sub={tx("Actualizado el 20 de noviembre de 2026. Estos son los términos de los cuatro planes. El acuerdo que apruebas al pagar manda si algo difiere.")} />
      <section className="section"><div className="container container--narrow prose">
        <h2>{tx("1. Vista previa gratis")}</h2>
        <p>{tx("Cada plan empieza con una vista previa de la página de inicio. La vista previa gratis se entrega en un plazo de 2 días hábiles después de recibir los datos de tu negocio. Sin tarjeta y sin obligación. Te mostramos un concepto para tu negocio. Puedes aprobarlo, pedir cambios o irte sin pagar. Después de la aprobación y de recibir el contenido, el lanzamiento suele tomar unos 5 días hábiles; confirmamos el plazo por escrito.")}</p>
        <h2>{tx("2. Planes mensuales")}</h2>
        <p>{tx(`Website es ${p("websiteMo", currency)} al mes. Lead System es ${p("leadMo", currency)} al mes. Plus (bilingüe) es ${p("plusMo", currency)} al mes. Los tres son ${p("zeroDown", currency)} de entrada y empiezan el día del lanzamiento. Son mes a mes, sin contrato largo y sin cargo por cancelar. Puedes cancelar cuando quieras por texto, correo o Messenger. El precio queda fijo 24 meses. Después avisamos al menos 30 días antes de un cambio.`)}</p>
        <h2>{tx("3. Qué incluye")}</h2>
        <p>{tx(`Las páginas y el trabajo incluido están en la página de precios. Una página extra en Website cuesta ${p("newPage", currency)}. Lead System incluye una página nueva al mes y Plus incluye dos. Lo que no usas no se acumula. Un cambio chico toma 30 minutos o menos y se hace uno a la vez. Website incluye hasta dos cambios chicos al mes, hechos en 2 días hábiles; Lead System incluye cambios chicos ilimitados en 1 día hábil; y Plus incluye cambios chicos ilimitados el mismo día hábil si los pides antes del mediodía, hora del Centro. Hosting, SSL, seguridad y respaldos van incluidos mientras el plan mensual está activo. El dominio del año 1 va incluido en todos los planes mensuales y en Own It, a tu nombre; las renovaciones posteriores se cobran al costo. En Own It, hosting y SSL van los primeros 12 meses; después el cuidado opcional es ${p("siteCareMo", currency)} al mes.`)}</p>
        <h2>{tx("4. Textos y el operador")}</h2>
        <p>{tx(`Las solicitudes de reseña en Google se envían por mensaje de texto después de los trabajos en Lead System y Plus. El mensaje opcional para llamadas perdidas es una función aparte y requiere una línea dedicada de la empresa. En Lead System o Plus, un segundo número de seguimiento cuesta ${p("secondNumberMo", currency)} al mes si lo usas, más las tarifas del operador. En Website u Own It, se puede agregar por ${p("textBackAddonMo", currency)} al mes. El envío de mensajes de texto de ambas funciones depende de la aprobación del operador, que suele tardar entre 10 y 15 días y no está garantizada.`)}</p>
        <h2>{tx("5. Garantía de 60 días")}</h2>
        <p>{tx("Solo Lead System y Plus. Si tienes cero leads rastreados durante tus primeros 60 días en vivo, condonamos el tercer y cuarto cargo mensual. Se aplica una vez por negocio y la cuenta debe estar al corriente. Un lead rastreado es una llamada de 30 segundos o más, una persona que responde al texto si no contestas, o un formulario real de cotización. No cuentan el spam, los números equivocados, las solicitudes de empleo, los proveedores ni los clientes actuales. La garantía no aplica si un cambio que haces impide el seguimiento, o si pausas o cancelas el plan antes del día 60. Own It no incluye esta garantía.")}</p>
        <h2>{tx("6. Own It")}</h2>
        <p>{tx(`Own It es un pago de ${p("ownIt", currency)}, al aprobar la vista previa. No hay plan mensual. Los archivos son tuyos desde el lanzamiento. Hosting y SSL van 12 meses, el dominio el primer año, y los cambios chicos 12 meses hasta 30 minutos al mes. El tiempo no usado no se acumula. Después, el cuidado opcional es ${p("siteCareMo", currency)} al mes. Las renovaciones de dominio se cobran al costo. Las páginas nuevas se cotizan por escrito. En Own It, el texto si no contestas se puede agregar por ${p("textBackAddonMo", currency)} al mes. En Lead System o Plus, un segundo número cuesta ${p("secondNumberMo", currency)} al mes si lo usas, más tarifas del operador.`)}</p>
        <h2>{tx("7. Cancelación y acceso")}</h2>
        <p>{tx("Cancela un plan mensual cuando quieras por texto, correo o Messenger. No hay cargo por cancelar. El cobro se detiene al final del período que ya pagaste y el sitio sigue en línea hasta entonces.")}</p>
        <p>{tx("Como en los planes mensuales Kinexis hospeda y administra el sitio, cuando termina el período pagado el hosting y la administración se detienen y el sitio sale de línea, salvo que lo conserves de otra forma.")}</p>
        <p><b>{tx("Compra:")}</b> {tx("un pago único de $1,497 por escrito de los archivos del sitio para moverlos a un hosting que tú controles. Pide las condiciones por escrito antes de cancelar si ese es el camino que quieres.")}</p>
        <p><b>{tx("Pasar a Own It:")}</b> {tx("cambia de un plan mensual al pago único de Own It antes de que termine el período pagado. Los términos de Own It (archivos, hosting incluido y Cuidado del sitio) están en la sección 6.")}</p>
        <p>{tx("Si no arreglas una compra ni pasas a Own It antes de que termine el período pagado, el sitio sale de línea cuando se detienen el hosting y la administración.")}</p>
        <h2>{tx("8. Impuestos y terceros")}</h2>
        <p>{tx(currency === "eur" ? "Los precios se muestran en euros y no incluyen impuestos. Renovaciones de dominio, imágenes de pago, publicidad y otros servicios de terceros no están incluidos salvo que lo pongamos por escrito." : "Los precios están en dólares de EE. UU. y no incluyen impuestos. Renovaciones de dominio, imágenes de pago, publicidad y otros servicios de terceros no están incluidos salvo que lo pongamos por escrito.")}</p>
        <h2>{tx("9. Preguntas")}</h2>
        <p>{tx("Llama al")} <a href={telHref(SITE.phone)}>{SITE.phone}</a> {tx("o escribe a")} <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. {tx("Contestamos dudas del plan antes de que pagues.")}</p>
        <h2>{tx("10. Pedidos de devolución en los primeros 30 días")}</h2>
        <p>{tx("Si no quedas satisfecho con tu sitio en los primeros 30 días desde el lanzamiento, te devolvemos tu pago más reciente completo. Aplica a los planes mensuales y a Own It. Debes pedirlo por escrito por texto, correo o Messenger dentro de esos 30 días. No cubre costos de terceros (renovación de dominio, fotos de stock, publicidad u otros servicios de terceros) que ya hayamos pagado.")}</p>
      </div></section>
    </>
  );
}

function Privacy({ locale, tx, href, lang }: { locale: Locale; tx: (s: string) => string; href: (p: string) => string; lang: string }) {
  return (
    <>
      <ContentSchema path={href("/privacy")} title={tx(PAGE_META["/privacy"].title)} description={tx(PAGE_META["/privacy"].description)} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: tx("Privacidad"), path: href("/privacy") }]} inLanguage={lang} />
      <PageHero locale={locale} h1={tx("Política de privacidad")} mark={tx("privacidad")} sub={tx("Actualizada el 20 de noviembre de 2026. Explica qué recoge este sitio y cómo lo usa Kinexis Digital.")} />
      <section className="section"><div className="container container--narrow prose">
        <h2>{tx("Qué recogemos")}</h2>
        <p>{tx("Si envías un formulario, recogemos lo que escribes: nombre, correo, teléfono, negocio o sitio, la página que quieres cambiar, tu mensaje y cualquier archivo. Si llamas o escribes, guardamos esa correspondencia para responder y hacer el trabajo.")}</p>
        <p>{tx("El sitio está alojado en Cloudflare. Los registros del servidor pueden incluir tu dirección IP, navegador y las páginas que solicitas. También recopilamos mediciones propias de velocidad del sitio (tiempos de carga e interacción) en una muestra aleatoria de aproximadamente el 20 % de las páginas vistas para mejorar su rendimiento. Cada medición contiene solo la ruta de la página, los tiempos y un identificador aleatorio por página; no crea ni lee cookies, no usa un ID de usuario ni incluye cadenas de consulta, y no se usa para publicidad. Tu dirección IP se usa durante aproximadamente un minuto para limitar el abuso de este endpoint. La analítica (GA4) y la medición publicitaria (Meta Pixel y la API de conversiones de Meta) no son esenciales. El Pixel solo se carga después de que aceptes la medición publicitaria en el aviso de cookies o la actives en las preferencias de cookies. Solo enviamos a Meta un evento de lead desde el servidor después de que el servidor acepta un formulario y mientras el consentimiento de publicidad esté activo. Ese evento puede incluir la ruta de la página, tu dirección IP, el navegador, las cookies de Meta para navegador/clic (_fbp y _fbc) y hashes SHA-256 del correo o teléfono que envíes. Si rechazas la medición publicitaria o aún no has elegido, el Pixel no se carga y no enviamos eventos de leads desde el servidor. Tu elección de cookies se guarda durante 180 días. Puedes cambiarla más tarde desde el control de preferencias de cookies.")}</p>
        <p>{tx("El chat en vivo lo ofrece Conferbot, un servicio externo. Su widget y conexión no se cargan a menos que aceptes tanto las cookies de analítica como las de publicidad. Si usas el chat, Conferbot procesa la información que decidas enviar para prestar la conversación.")}</p>
        <h2>{tx("Cómo lo usamos")}</h2>
        <p>{tx("Usamos esta información para contestarte, preparar una vista previa, prestar el plan que compras y enviarte mensajes de ese trabajo. No vendemos información personal.")}</p>
        <h2>{tx("Con quién la compartimos")}</h2>
        <p>{tx("Los proveedores de hosting, correo y formularios procesan los mensajes para que nos lleguen. Si eliges pagar con PayPal, PayPal procesa el pago y maneja los datos de pago; Kinexis recibe la confirmación y los identificadores o estados de la transacción o suscripción necesarios para administrar el cobro. También se aplican las prácticas de privacidad propias de PayPal. Compartimos información cuando la ley lo exige. No vendemos ni rentamos listas de contacto.")}</p>
        <h2>{tx("Cuánto la guardamos")}</h2>
        <p>{tx("Guardamos los datos de una consulta el tiempo necesario para responder y para tener registro del trabajo que pediste. Puedes escribir a")} {SITE.email} {tx("y pedir que borremos una consulta que no forme parte de un plan activo.")}</p>
        <h2>{tx("Contacto")}</h2>
        <p>{tx("Dudas sobre esta política: escribe a")} <a href={`mailto:${SITE.email}`}>{SITE.email}</a> {tx("o llama al")} <a href={telHref(SITE.phone)}>{SITE.phone}</a>.</p>
      </div></section>
    </>
  );
}

function Update({ locale, tx, href, lang }: { locale: Locale; tx: (s: string) => string; href: (p: string) => string; lang: string }) {
  return (
    <>
      <ContentSchema path={href("/update")} title={tx(PAGE_META["/update"].title)} description={tx(PAGE_META["/update"].description)} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: tx("Cambios"), path: href("/update") }]} inLanguage={lang} />
      <PageHero locale={locale} h1={tx("Pide un cambio en el sitio")} mark={tx("cambio")} sub={tx("Dinos la página y el cambio. Los cambios chicos se hacen uno a la vez, dentro del tiempo de tu plan.")} />
      <Section narrow><Form locale="es" button={tx("Enviar solicitud")} note={tx("Website: dos días hábiles. Lead System: un día hábil. Plus: el mismo día hábil si lo pides antes del mediodía, hora del Centro.")} fields={[{ label: tx("Tu nombre"), name: "name", required: true, auto: "name" }, { label: tx("Correo"), name: "email", kind: "email", required: true, auto: "email" }, { label: tx("URL de la página"), name: "page", kind: "url" }, { label: tx("¿Qué debemos cambiar?"), name: "request", kind: "textarea", required: true }, { label: tx("Adjuntar un archivo (opcional)"), name: "file", kind: "file" }]} /></Section>
    </>
  );
}

function Intake({ locale, tx, href, lang }: { locale: Locale; tx: (s: string) => string; href: (p: string) => string; lang: string }) {
  return (
    <>
      <ContentSchema path={href("/intake")} title={tx(PAGE_META["/intake"].title)} description={tx(PAGE_META["/intake"].description)} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: tx("Contenido"), path: href("/intake") }]} inLanguage={lang} />
      <PageHero
        locale={locale}
        previewBar={false}
        h1={tx("Entrega de contenido del sitio")}
        mark={tx("contenido")}
        sub={tx("Envía los datos y fotos que necesitamos para tu vista previa. Fotos de trabajos, tu camioneta y tu logo hacen que se sienta como tu negocio.")}
      />
      <Section narrow>
        <div className="intake-intro">
          <h2 className="card-title">{tx("Qué ayuda más")}</h2>
          <ul className="intake-checklist">
            <li>{tx("Nombre del negocio, teléfono del sitio y las ciudades que atiendes")}</li>
            <li>{tx("Los servicios principales que quieres destacar primero")}</li>
            <li>{tx("Logo si lo tienes, más fotos de trabajos / camioneta / equipo")}</li>
            <li>{tx("Sitios que te gustan, o una nota corta de colores y estilo")}</li>
          </ul>
          <p className="muted">{tx("¿Aún juntando fotos? Marca “empezar con marcadores” y manda lo que tengas — igual podemos empezar la vista previa.")}</p>
        </div>
        <IntakeForm locale="es" />
      </Section>
    </>
  );
}

function Portfolio({ locale, tx, href, lang, band }: PageBits) {
  return (
    <>
      <ContentSchema path={href("/portfolio")} title={tx(PAGE_META["/portfolio"].title)} description={tx(PAGE_META["/portfolio"].description)} crumbs={[{ name: tx("Inicio"), path: href("/") }, { name: tx("Portafolio"), path: href("/portfolio") }]} inLanguage={lang} />
      <PageHero locale={locale} className="portfolio-hero" eyebrow={tx("Sitios para negocios de servicios")} h1={tx("Mira nuestros diseños")} mark={tx("nuestros diseños")} sub={tx("Los sitios reales de clientes aparecen primero. Más abajo mira nuestro trabajo y personalizamos una dirección para tu negocio, desde la primera pantalla hasta la cotización.")} image="portfolio" imageAlt={tx("Sitios de negocios en pantallas")}>
        <div className="btn-row spaced"><Link className="btn btn--primary btn--lg" href={href("/contact")} prefetch={false}>{tx("Ver primero mi página de inicio")}</Link><Link className="btn btn--ghost btn--lg" href={href("/pricing")} prefetch={false}>{tx("Ver los cuatro planes")}</Link></div>
      </PageHero>
      <Section>
        <div className="container">
          <div className="showcase__head"><div><p className="eyebrow">{tx("Sitios en vivo")}</p><h2><HL text={tx("Sitios de clientes")} mark={tx("clientes")} /></h2></div></div>
          <div className="portfolio--live">{LIVE_SITES.map((site, index) => {
            let host = site.url;
            try { host = new URL(site.url).host.replace(/^www\./, ""); } catch { /* keep url */ }
            return (
              <a key={site.slug} className="live-site" href={site.url} target="_blank" rel="noopener noreferrer">
                <div className="shot shot--static" data-name={site.name}><div className="shot__page"><div className="shot__track"><DeferredImg src={portfolioCardFile(site.image, 400)} srcSet={portfolioCardSrcSet(site.image)} avifSrcSet={portfolioCardSrcSet(site.image, "avif")} sizes={IMAGE_SIZES.portfolioCard} alt="" width={400} height={300} className="shot__img" eager={index === 0} /></div></div><span className="btn btn--primary shot__cta-overlay" aria-hidden="true">{tx("Visitar sitio")}</span></div>
                <span className="live-site__copy"><span className="live-site__status"><span className="live-site__dot" aria-hidden="true" />{tx("En vivo")}</span><span className="live-site__id"><span className="live-site__name">{site.name}</span><span className="live-site__meta"><span>{site.trade}</span><span className="live-site__host">{host}</span></span></span></span>
              </a>
            );
          })}</div>
          <div className="showcase__head showcase__head--follow"><div><p className="eyebrow">{tx("Diseños conceptuales")}</p><h2><HL text={tx("Diseños conceptuales por oficio")} mark={tx("por oficio")} /></h2><p className="muted">{tx("Elige un diseño conceptual que te guste. Adaptamos páginas, textos y siguientes pasos a tus servicios y zona. El sitio completo de ejemplo está en inglés.")}</p></div></div>
          <div className="portfolio portfolio--main">{PROJECTS.map((project) => (
            <article key={project.slug} className="work-card">
              <ProjectCard project={project} href={project.placeholder ? undefined : `/portfolio/${project.slug}`} hrefLang="en-US" label={tx(`Ver ${project.name}`)} ctaLabel={tx("Ver este proyecto")} scrollOnHover={false} />
              <div className="work-card__meta">
                <h3>{project.trade}</h3>
                <p className="muted small">{project.name}</p>
                {!project.placeholder && (
                  <Link className="btn btn--ghost btn--sm" href={`/portfolio/${project.slug}`} hrefLang="en-US" prefetch={false}>{tx("Ver este proyecto")}</Link>
                )}
              </div>
            </article>
          ))}</div>
        </div>
      </Section>
      <AuditCta eyebrow={tx("Un punto de partida claro")} heading={tx("Descubre qué está frenando tu sitio")} mark={tx("frenando tu sitio")} text={tx("Te decimos qué funciona, qué estorba y qué cambios conviene hacer primero. Hay revisiones gratis y de pago.")} cta={tx("Revisar mi sitio")} href={href("/audit")} alt={tx("Un cohete sale de una computadora")} />
      <CtaBand h={tx("¿Quieres ver una idea para tu sitio?")} mark={tx("tu sitio")} sub={tx("Cuéntanos sobre tu negocio y preparamos una vista previa gratis para tu negocio.")} btn={tx("Quiero la vista previa")} href={href("/contact")} {...band} />
    </>
  );
}
