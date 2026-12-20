import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedArticles } from "@/components/RelatedArticles";
import { OfferBannerWebSeo } from "@/components/offers/OfferBannerWebSeo";
import { alternatesFor } from "@/lib/i18n/routes";
import { DemoPreviewBanner } from "@/components/DemoPreviewBanner";
import { DEMO_BY_ID } from "@/lib/demos";
import { AuthorByline } from "@/components/AuthorByline";
import { autorSchema } from "@/lib/autor";

export const metadata: Metadata = {
  title: "Web para clínicas dentales: 5 factores clave",
  description:
    "Publicidad sanitaria (RD 1907/1996), datos de salud, número de colegiado y precios claros: 5 claves para que la web de tu clínica dental capte pacientes.",
  alternates: alternatesFor("/5-factores-web-clinicas-dentales/") ?? { canonical: "https://www.mktweb360.com/5-factores-web-clinicas-dentales/" },
  openGraph: {
    title: "5 factores clave en la web de una clínica dental | Mkt Web 360",
    description: "Publicidad sanitaria (RD 1907/1996), RGPD y datos de salud, número de colegiado y transparencia de precios: los 5 factores que determinan si tu web de clínica dental capta pacientes.",
    url: "https://www.mktweb360.com/5-factores-web-clinicas-dentales/",
    type: "article",
    images: [{ url: "/og-5-factores-web-clinicas-dentales.jpg", width: 1200, height: 630 }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "5 factores clave en la web de una clínica dental",
  description:
    "Los 5 factores que determinan si la web de una clínica dental capta pacientes: publicidad sanitaria conforme al RD 1907/1996, protección de datos de salud (RGPD), reserva de cita online, identificación profesional con número de colegiado y transparencia de precios.",
  author: autorSchema(),
  publisher: { "@type": "Organization", "@id": "https://www.mktweb360.com/#organization", name: "Mkt Web 360 SLU", url: "https://www.mktweb360.com" },
  datePublished: "2026-09-06",
  dateModified: "2026-12-20",
  url: "https://www.mktweb360.com/5-factores-web-clinicas-dentales/",
  mainEntityOfPage: "https://www.mktweb360.com/5-factores-web-clinicas-dentales/",
  inLanguage: "es-ES",
  image: "https://www.mktweb360.com/og-5-factores-web-clinicas-dentales.jpg",
};

const FAQS = [
  {
    q: "¿Es obligatorio incluir el número de colegiado en la web de la clínica?",
    a: "Sí, si el odontólogo presta servicios a través de la web. La Ley 34/2002 (LSSI), en su artículo 10.1.d, obliga a quien ejerce una profesión regulada a indicar en su sitio los datos del colegio profesional al que pertenece, su número de colegiado y su título académico oficial. Conviene mostrarlo en el aviso legal y en la página del equipo.",
  },
  {
    q: "¿Qué no puedo prometer en la publicidad de mi clínica dental?",
    a: "El artículo 4 del Real Decreto 1907/1996 prohíbe, entre otros supuestos, la publicidad que prometa seguridad de curación o que use como respaldo el testimonio de profesionales sanitarios, personajes conocidos o pacientes. El artículo 6 añade que la publicidad de los centros sanitarios debe ajustarse a su autorización sanitaria y que cualquier otra requiere autorización previa. Como las comunidades autónomas autorizan los centros, confirma sus exigencias con tu consejería de sanidad.",
  },
  {
    q: "¿Qué sanción hay por tratar mal los datos de salud de los pacientes?",
    a: "Los datos de salud son una categoría especial según el artículo 9 del RGPD. El artículo 83.5 del RGPD prevé multas administrativas de hasta 20 millones de euros o el 4 % de la facturación anual global, la cantidad mayor, para las infracciones de los principios básicos del tratamiento, entre ellos las condiciones del artículo 9. La cuantía concreta depende de cada caso.",
  },
  {
    q: "¿Merece la pena mostrar precios orientativos de los tratamientos en la web?",
    a: "Es una decisión comercial, no una obligación que hayamos encontrado en el RD 1907/1996. Nuestra recomendación es mostrar rangos orientativos de los tratamientos más consultados, aclarando de qué depende el precio final, porque ayuda al paciente a decidir. Ten en cuenta que los precios y las ofertas son publicidad: se les aplican los mismos límites de la publicidad sanitaria.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FactoresWebClinicasDentalesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <article className="mw-article max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs crumbs={[{ label: "Inicio", href: "/" }, { label: "Blog", href: "/blog/" }, { label: "5 factores clave en la web de una clínica dental" }]} />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary-100 text-primary-700 text-xs font-medium px-2.5 py-0.5 rounded-full">Diseño Web · Clínicas Dentales</span>
            <time className="text-sm text-gray-400" dateTime="2026-09-06">6 de septiembre de 2026</time>
            <AuthorByline />
          </div>
          <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
            5 factores clave a tener en cuenta en la web de una clínica dental
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            La web de una clínica dental no es solo una tarjeta de presentación — es publicidad sanitaria regulada, es la puerta de entrada de datos de salud protegidos y, muchas veces, es lo único que un paciente potencial revisa antes de pedir cita. Un error aquí no es solo estético: puede ser una infracción.
          </p>
          <div className="mt-6 bg-gray-50 border-l-4 border-accent-500 rounded-r-xl p-5">
            <p className="font-semibold text-primary-700 mb-2">En resumen: los 5 factores clave</p>
            <ol className="list-decimal pl-5 space-y-1 text-gray-700">
              <li>Publicidad sanitaria conforme al RD 1907/1996</li>
              <li>Datos de salud protegidos: RGPD reforzado</li>
              <li>Reserva de cita online sin llamar</li>
              <li>Identificación profesional: nombre y número de colegiado</li>
              <li>Transparencia de precios y financiación de tratamientos</li>
            </ol>
          </div>
          <Image
            src="/og-5-factores-web-clinicas-dentales.jpg"
            alt="5 factores clave en la web de una clínica dental"
            width={1200}
            height={630}
            className="w-full rounded-2xl mt-6"
            priority
          />
        </header>

        <div className="text-gray-700 space-y-6 leading-relaxed">
          <p>
            Entre la normativa de publicidad sanitaria, la protección de datos de salud y las expectativas de un paciente que compara varias clínicas antes de decidir, la web de una clínica dental tiene que cumplir mucho más que otras webs de servicios. Estos son los cinco factores que determinan si capta pacientes o genera desconfianza.
          </p>

          <DemoPreviewBanner demo={DEMO_BY_ID.clinica} />

          <h2 className="text-2xl font-bold text-primary-600">1. Publicidad sanitaria conforme al RD 1907/1996</h2>
          <p>
            El Real Decreto 1907/1996 regula la publicidad y promoción comercial de productos, actividades o servicios con pretendida finalidad sanitaria. Su artículo 4 prohíbe, entre otros supuestos, la publicidad que prometa seguridad de curación, que se apoye en autorizaciones sanitarias o que use como respaldo el testimonio de profesionales sanitarios, personajes conocidos o pacientes, reales o supuestos. Su artículo 6 añade que la publicidad de los centros sanitarios debe ajustarse a lo que figura en su autorización sanitaria y que cualquier otra publicidad del centro requiere autorización previa y expresa de la autoridad sanitaria. Una promesa del tipo «sonrisa perfecta garantizada» es justo el tipo de mensaje que conviene evitar. Como las comunidades autónomas son las que autorizan los centros, pueden tener exigencias propias: confirma con tu consejería de sanidad qué debes comunicar antes de publicar.
          </p>

          <h2 className="text-2xl font-bold text-primary-600">2. Datos de salud protegidos: RGPD reforzado</h2>
          <p>
            Los datos que un paciente introduce en un formulario de contacto o de primera consulta —motivo de consulta, historial, fotografías clínicas— son datos de categoría especial según el artículo 9 del RGPD, que como regla general prohíbe tratarlos salvo en los supuestos de su apartado 2. Los que interesan aquí son el consentimiento explícito (letra a) y la asistencia sanitaria prestada por un profesional sujeto a secreto profesional (letra h), según resume la AEPD. En un formulario público, previo a la relación asistencial, lo más defendible es pedir el consentimiento de forma inequívoca y no solicitar más datos de salud de los necesarios. El artículo 32 del RGPD exige además medidas de seguridad adecuadas al riesgo, y el cifrado de la transmisión (HTTPS) es una de las medidas que cita como ejemplo. Para las infracciones de los principios básicos del tratamiento, el artículo 83.5 prevé multas de hasta 20 millones de euros o el 4 % de la facturación anual global; la cuantía concreta depende de cada caso.
          </p>

          <div className="bg-primary-50 rounded-xl p-6 border border-primary-100">
            <p className="font-semibold text-primary-700 mb-2">¿Tu web cumple con la normativa de publicidad sanitaria y protección de datos de salud?</p>
            <p className="text-gray-600 text-sm mb-4">Revisamos tu web, tus formularios y tu ficha de Google, y te decimos exactamente qué falta para captar pacientes sin riesgo legal.</p>
            <Link href="/auditoria-digital/" className="inline-block bg-accent-500 text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-accent-600 transition-colors">
              Solicitar revisión gratuita
            </Link>
          </div>

          <h2 className="text-2xl font-bold text-primary-600">3. Reserva de cita online sin llamar</h2>
          <p>
            Un paciente puede decidir pedir cita cuando la clínica está cerrada o ocupada. Un sistema de reserva integrado en la web le permite hacerlo en ese momento, sin depender de que alguien conteste el teléfono. Si lo añades, recuerda que pide datos personales y, a menudo, el motivo de la consulta: se aplica lo del factor 2 (consentimiento, mínimo de datos y primera capa informativa).
          </p>

          <OfferBannerWebSeo />

          <h2 className="text-2xl font-bold text-primary-600">4. Identificación profesional: nombre y número de colegiado</h2>
          <p>
            La Ley 34/2002 (LSSI), en su artículo 10.1.d, obliga a quien ejerce una profesión regulada y presta servicios por internet a indicar los datos del colegio profesional al que pertenece, su número de colegiado y su título académico oficial. Mostrarlo con claridad en la web, junto al nombre del odontólogo, cumple esa obligación y además es una señal de confianza para el paciente. Si la clínica es una sociedad, identifícala también en el aviso legal.
          </p>

          <h2 className="text-2xl font-bold text-primary-600">5. Transparencia de precios y financiación de tratamientos</h2>
          <p>
            Esta es una recomendación nuestra, no una obligación del RD 1907/1996. Explicar de qué depende el precio de los tratamientos más consultados —limpieza, implante, ortodoncia— y, si la hay, la financiación disponible, ayuda al paciente a decidir y evita llamadas que solo buscan una cifra. Cuidado con lo que se publica: los precios y las ofertas son publicidad y se les aplican los límites del factor 1. No prometas resultados ni presentes como garantizado lo que depende del caso clínico.
          </p>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center py-2">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold text-primary-600 mb-3">Tu web trabaja aunque la clínica esté a tope de agenda</h2>
              <p className="text-gray-700 leading-relaxed">
                Mientras atiendes pacientes o cierras la agenda del día, tu web sigue abierta. Alguien que busca clínica dental a última hora encuentra tu ficha, ve al profesional identificado con su colegiado, revisa los precios orientativos y reserva — sin que tengas que estar disponible para atenderlo en ese momento.
              </p>
            </div>
            <div className="md:col-span-1">
              <Image
                src="/imagen-web-trabaja-para-el-autonomo.webp"
                alt="Diagrama de un ciclo de 24 horas mostrando cómo la web de una clínica dental sigue captando pacientes mientras la consulta está cerrada o a tope de agenda"
                width={760}
                height={1131}
                className="w-full h-auto rounded-2xl"
              />
            </div>
          </section>

          <p className="text-sm text-gray-500">
            Ver también: <Link href="/diseno-de-paginas-web/" className="text-accent-500 hover:underline">Diseño de páginas web</Link> · <Link href="/seo-local/" className="text-accent-500 hover:underline">SEO Local</Link>
          </p>

          <div className="mw-skin-cta text-white rounded-3xl p-8 my-2 text-center">
            <h2 className="text-2xl font-bold mb-3">¿Tu clínica dental necesita una web que cumpla y que capte pacientes?</h2>
            <p className="text-primary-200 mb-6">
              Diseñamos webs de clínicas dentales con publicidad sanitaria conforme a normativa, formularios seguros para datos de salud y reserva de cita online.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contacto/" className="bg-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-accent-600 transition-colors">
                Hablar con un especialista
              </Link>
              <Link href="/diseno-de-paginas-web/" className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors">
                Ver diseño de páginas web
              </Link>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-primary-600">Preguntas frecuentes sobre la web de una clínica dental</h2>
          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details key={faq.q} className="mw-faq group rounded-2xl bg-gray-50 ring-1 ring-gray-200 transition-all duration-300 open:bg-white open:ring-transparent open:shadow-[0_20px_45px_-25px_rgba(124,58,237,0.45)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-bold text-primary-700 [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span className="text-accent-500 group-open:rotate-180 transition-transform">﹀</span>
                </summary>
                <div className="mw-faq-body px-6 pb-6 text-gray-600 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>

          <section aria-labelledby="fuentes-dentales" className="pt-2">
            <h2 id="fuentes-dentales" className="text-xl font-bold text-primary-600 mb-2">Fuentes consultadas</h2>
            <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
              <li><a href="https://www.boe.es/eli/es/rd/1996/08/02/1907" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">BOE — Real Decreto 1907/1996, sobre publicidad y promoción comercial de productos, actividades o servicios con pretendida finalidad sanitaria</a> (artículos 4 y 6).</li>
              <li><a href="https://www.boe.es/eli/es/l/2002/07/11/34" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">BOE — Ley 34/2002 (LSSI)</a>, artículo 10.1.d: información sobre profesiones reguladas.</li>
              <li><a href="https://gdpr-text.com/es/read/article-9" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Reglamento (UE) 2016/679 (RGPD), artículo 9: categorías especiales de datos</a>.</li>
              <li><a href="https://www.aepd.es/preguntas-frecuentes/2-tus-obligaciones-como-responsable-del-tratamiento/5-bases-legitimadoras-del-tratamiento/FAQ-0215-cuales-son-las-bases-de-legitimacion-para-el-tratamiento-de-las-categorias-especiales-de-datos" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">AEPD — Bases de legitimación para el tratamiento de las categorías especiales de datos</a>.</li>
              <li><a href="https://gdpr-text.com/es/read/article-83" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">RGPD, artículo 83: condiciones para la imposición de multas administrativas</a> (apartado 5) y <a href="https://gdpr-text.com/es/read/article-32" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">artículo 32: seguridad del tratamiento</a>.</li>
            </ul>
            <p className="text-xs text-gray-500 mt-2">Contenido informativo, no asesoramiento jurídico. Última revisión de fuentes: 20 de diciembre de 2026.</p>
          </section>

          <p className="text-sm text-gray-500 pt-4">
            Servicios relacionados: <Link href="/diseno-de-paginas-web/" className="text-accent-500 hover:underline">Diseño Web</Link> · <Link href="/seo-local/" className="text-accent-500 hover:underline">SEO Local</Link>
          </p>
        </div>

        <nav className="mt-12 pt-8 border-t border-gray-200">
          <Link href="/blog/" className="text-accent-500 hover:text-accent-600 font-medium text-sm">← Volver al blog</Link>
        </nav>
      </article>
      <RelatedArticles currentSlug="5-factores-web-clinicas-dentales" />
    </>
  );
}
