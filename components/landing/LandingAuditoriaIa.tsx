import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { langSlug } from "@/lib/i18n/routes";
import { LANDING_IA, type LangIa } from "@/lib/landing-ia-visibilidad";

// Landing «Auditoría gratuita de visibilidad en IA» (ES/EN/FR). Un solo componente, copia en lib/landing-ia-visibilidad.ts.
export const LANDING_IA_BASE = "https://www.mktweb360.com";

const SLUG_ES = "auditoria-visibilidad-ia";
const SLUG_EN = "ai-visibility-audit";

export function landingIaPath(lang: LangIa): string {
  return lang === "es" ? `/${SLUG_ES}/` : `/${lang}/${langSlug(lang, SLUG_EN)}/`;
}

function href(lang: LangIa, key: string): string {
  return lang === "es" ? `/${key}/` : `/${lang}/${langSlug(lang, key)}/`;
}

export function LandingAuditoriaIa({ lang }: { lang: LangIa }) {
  const t = LANDING_IA[lang];
  const url = LANDING_IA_BASE + landingIaPath(lang);
  const modoIa = href(lang, lang === "es" ? "modo-ia-google-que-es-como-aparecer" : "google-ai-mode-what-it-is-how-to-appear");
  const medir = href(lang, lang === "es" ? "medir-trafico-ia-google-analytics-search-console" : "measure-ai-traffic-google-analytics-search-console");
  const linkCls = "text-accent-700 underline underline-offset-2";

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t.schemaName,
    serviceType: t.schemaType,
    provider: { "@id": "https://www.mktweb360.com/#organization" },
    areaServed: { "@type": "Country", name: t.country },
    url,
    inLanguage: t.inLanguage,
    offers: { "@type": "Offer", price: 0, priceCurrency: "EUR", description: t.offerDesc },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="mw-skin-hero text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <Breadcrumbs crumbs={[{ label: t.home, href: lang === "es" ? "/" : `/${lang}/` }, { label: t.crumb }]} />
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight mt-4">
              {t.h1}<br />
              <span className="text-accent-400">{t.h1Accent}</span>
            </h1>
            <p className="text-xl text-primary-200 mb-6 leading-relaxed">{t.intro}</p>
            <ul className="space-y-2 text-primary-100">
              {t.bullets.map((b) => <li key={b}>✓ {b}</li>)}
            </ul>
          </div>
          <div id="solicitar" className="bg-white rounded-2xl p-6 text-gray-900 shadow-xl">
            <h2 className="text-xl font-bold text-primary-700 mb-1">{t.formTitle}</h2>
            <p className="text-sm text-gray-500 mb-4">{t.formSub}</p>
            <ContactForm
              formType="auditoria-ia"
              lang={lang}
              websiteRequired
              messageLabel={t.messageLabel}
              messageOptional
              messagePlaceholder={t.placeholder}
              submitLabel={t.submit}
            />
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-primary-50 border-y border-primary-100">
        <div className="max-w-4xl mx-auto space-y-4 text-gray-700 leading-relaxed">
          <h2 className="text-2xl font-bold text-primary-600 mb-2">{t.whyTitle}</h2>
          {t.why.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-primary-700 mb-4">{t.receiveTitle}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">{t.receiveSub}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.deliverables.map((e, i) => (
              <div key={e.t} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                <span className="text-accent-500 font-bold text-2xl">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-bold text-primary-700 mt-2 mb-2">{e.t}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{e.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-primary-700 mb-10 text-center">{t.howTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {t.steps.map((p) => (
              <div key={p.n} className="text-center">
                <span className="inline-flex w-12 h-12 rounded-full bg-primary-600 text-white font-bold items-center justify-center mb-3">{p.n}</span>
                <h3 className="font-bold text-primary-700 mb-2">{p.t}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-gray-700 leading-relaxed">
          <h2 className="text-2xl font-bold text-primary-600 mb-3">{t.googleTitle}</h2>
          <p>
            {t.google.before}
            <Link href={modoIa} className={linkCls}>{t.google.link}</Link>
            {t.google.mid}
            <Link href={medir} className={linkCls}>{t.google.link2}</Link>
            {t.google.after}
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-primary-700 mb-8 text-center">{t.faqTitle}</h2>
          <div className="space-y-4">
            {t.faqs.map((f) => (
              <details key={f.q} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                <summary className="font-semibold text-primary-700 cursor-pointer">{f.q}</summary>
                <p className="text-gray-600 mt-3 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="text-center mt-10">
            <a href="#solicitar" className="inline-block bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-colors">{t.cta}</a>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 bg-primary-50 border-t border-primary-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl font-bold text-primary-700 mb-4">{t.moreTitle}</h2>
          <ul className="space-y-2">
            {t.more.map((m) => (
              <li key={m.slugKey}>
                <Link href={href(lang, m.slugKey)} className={linkCls}>{m.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
