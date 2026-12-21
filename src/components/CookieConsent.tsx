/**
 * Server markup only. Visibility + Accept/Reject/Preferences are owned by
 * boot.js (and a same-tick inline script) so marketing layouts need no React
 * island for consent. Markup/classes match the prior client component for e2e.
 */

const COPY = {
  en: {
    title: "Cookies & measurement",
    body: "Necessary cookies keep the site working. Analytics and ads load only if you allow them.",
    accept: "Accept",
    reject: "Reject",
    manage: "Preferences",
    save: "Save preferences",
    back: "Back",
    analytics: "Analytics",
    analyticsHint: "GA4 page and funnel events",
    ads: "Advertising",
    adsHint: "Meta Pixel for lead measurement",
    privacy: "Privacy policy",
    prefs: "Cookie preferences",
    necessary: "Necessary",
    necessaryHint: "Always on — security and basic site function",
    on: "On",
  },
  es: {
    title: "Cookies y medición",
    body: "Las cookies necesarias hacen funcionar el sitio. Analítica y anuncios solo se cargan si las permites.",
    accept: "Aceptar",
    reject: "Rechazar",
    manage: "Preferencias",
    save: "Guardar preferencias",
    back: "Volver",
    analytics: "Analítica",
    analyticsHint: "Eventos de página y embudo (GA4)",
    ads: "Publicidad",
    adsHint: "Meta Pixel para medición de leads",
    privacy: "Privacidad",
    prefs: "Preferencias de cookies",
    necessary: "Necesarias",
    necessaryHint: "Siempre activas — seguridad y función básica",
    on: "Activas",
  },
} as const;

export function cookiePreferencesLabel(locale: "en" | "es-419" | "es-ES") {
  return COPY[locale === "en" ? "en" : "es"].prefs;
}

const COOKIE_SVG = (
  <svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true">
    <circle cx="24" cy="24" r="21.5" fill="#0b3dff" />
    <path d="M8 16c2.7-6.1 8.3-10.2 15-11.2M9 32c3.8 6 9.8 9.3 16.5 9.6" fill="none" stroke="#7c9aff" strokeWidth="2" strokeLinecap="round" opacity=".9" />
    <circle cx="15.2" cy="15.4" r="2.5" fill="#061d79" />
    <circle cx="29.8" cy="11.8" r="2.2" fill="#061d79" />
    <circle cx="35.1" cy="24.1" r="2.7" fill="#061d79" />
    <circle cx="23.2" cy="31.9" r="2.8" fill="#061d79" />
    <circle cx="12.9" cy="29" r="1.8" fill="#061d79" />
    <circle cx="25.3" cy="19.5" r="1.7" fill="#061d79" />
    <circle cx="17.8" cy="23.3" r=".9" fill="#7c9aff" />
    <circle cx="30.5" cy="35" r="1.1" fill="#7c9aff" />
  </svg>
);

export default function CookieConsent({
  privacyHref = "/privacy",
  lang = "en",
}: {
  privacyHref?: string;
  lang?: "en" | "es";
}) {
  const t = COPY[lang];
  const titleId = "kx-consent-title";

  return (
    <div id="kx-consent" data-consent-root="" data-privacy={privacyHref} data-lang={lang} hidden={false}>
      {/* Dock starts hidden so SSR matches the pre-geo client state (avoids React #418). */}
      <div className="consent-dock" data-consent-dock="" role="presentation" hidden suppressHydrationWarning>
        <div
          className="consent-banner"
          data-consent-banner=""
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <div className="consent-banner__inner">
            <div className="consent-banner__copy">
              <p className="sr-only" id={titleId} data-consent-title="">
                {t.title}
              </p>
              <p className="consent-banner__body">
                {t.body}{" "}
                <a href={privacyHref}>{t.privacy}</a>
              </p>
              <form className="consent-banner__prefs" role="group" aria-label={t.manage} data-consent-prefs="" hidden>
                <div className="consent-pref consent-pref--locked">
                  <div className="consent-pref__text">
                    <span className="consent-pref__name">{t.necessary}</span>
                    <span className="consent-pref__hint">{t.necessaryHint}</span>
                  </div>
                  <span className="consent-pref__state" aria-hidden="true">{t.on}</span>
                </div>
                <label className="consent-pref">
                  <div className="consent-pref__text">
                    <span className="consent-pref__name">{t.analytics}</span>
                    <span className="consent-pref__hint">{t.analyticsHint}</span>
                  </div>
                  <input type="checkbox" className="consent-pref__input" data-consent-analytics="" />
                  <span className="consent-pref__switch" aria-hidden="true" />
                </label>
                <label className="consent-pref">
                  <div className="consent-pref__text">
                    <span className="consent-pref__name">{t.ads}</span>
                    <span className="consent-pref__hint">{t.adsHint}</span>
                  </div>
                  <input type="checkbox" className="consent-pref__input" data-consent-ads="" />
                  <span className="consent-pref__switch" aria-hidden="true" />
                </label>
              </form>
            </div>
            <div className="consent-banner__actions" data-consent-actions-main="">
              <div className="consent-banner__choice">
                <button type="button" className="btn btn--ghost consent-banner__btn" data-consent-reject="">
                  {t.reject}
                </button>
                <button type="button" className="btn btn--ghost consent-banner__btn" data-consent-accept="">
                  {t.accept}
                </button>
              </div>
              <button type="button" className="consent-banner__prefs-link" data-consent-manage="">
                {t.manage}
              </button>
            </div>
            <div className="consent-banner__actions" data-consent-actions-panel="" hidden>
              <button type="button" className="btn btn--ghost consent-banner__btn" data-consent-save="">
                {t.save}
              </button>
              <button type="button" className="btn btn--ghost consent-banner__btn" data-consent-back="">
                {t.back}
              </button>
            </div>
          </div>
        </div>
      </div>
      <button type="button" className="consent-fab" data-consent-fab="" aria-label={t.prefs} hidden suppressHydrationWarning>
        <span className="consent-fab__icon" aria-hidden="true">
          {COOKIE_SVG}
        </span>
        <span className="consent-fab__label">{t.prefs}</span>
      </button>
          {/* Full consent UI before paint — must not wait on lazyOnload boot.
          User dismiss detaches .consent-banner (React-parity / e2e count 0).
          Never detach on geo auto-consent — that races hydration (React #418). */}
      <script src="/js/kx-consent.js" defer />
    </div>
  );
}
