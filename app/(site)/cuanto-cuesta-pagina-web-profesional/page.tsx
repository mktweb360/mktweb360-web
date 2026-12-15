import Image from "next/image";
﻿import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";

import { RelatedArticles } from "@/components/RelatedArticles";
import { BlogBanner } from "@/components/BlogBanner";
import { alternatesFor } from "@/lib/i18n/routes";
import { AuthorByline } from "@/components/AuthorByline";
import { autorSchema } from "@/lib/autor";

export const metadata: Metadata = {
  title: "Precio de una página web profesional en 2026",
  description:
    "Cuánto cuesta una página web profesional en 2026, qué influye de verdad en el precio y qué debe incluir para que te ayude a captar clientes.",
  alternates: alternatesFor("/cuanto-cuesta-pagina-web-profesional/") ?? { canonical: "https://www.mktweb360.com/cuanto-cuesta-pagina-web-profesional/" },
  openGraph: {
    title: "Precio de una página web profesional en 2026: qué debe incluir | Mkt Web 360",
    description: "Descubre qué influye de verdad en el precio de una web profesional y qué debe incluir para captar clientes.",
    url: "https://www.mktweb360.com/cuanto-cuesta-pagina-web-profesional/",
    type: "article",
    images: [{ url: "/og-cuanto-cuesta-pagina-web-profesional.jpg", width: 1200, height: 630 }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Cuánto cuesta una página web profesional y qué debe incluir para generar clientes",
  description: "Descubre qué influye de verdad en el precio de una web profesional y qué debe incluir para ayudarte a captar clientes.",
  author: autorSchema(),
  publisher: { "@type": "Organization", "@id": "https://www.mktweb360.com/#organization", name: "Mkt Web 360 SLU", url: "https://www.mktweb360.com" },
  datePublished: "2025-03-10",
  dateModified: "2026-12-15",
  url: "https://www.mktweb360.com/cuanto-cuesta-pagina-web-profesional/",
  mainEntityOfPage: "https://www.mktweb360.com/cuanto-cuesta-pagina-web-profesional/",
  inLanguage: "es-ES",
  image: "https://www.mktweb360.com/og-cuanto-cuesta-pagina-web-profesional.jpg",
};

const FAQS = [
  {
    q: "¿Incluye SEO una web profesional?",
    a: "Como mínimo debería salir con una base SEO correcta: estructura lógica, jerarquía, URLs limpias, metadatos y versión móvil cuidada.",
  },
  {
    q: "¿Siempre hace falta rehacer una web desde cero?",
    a: "No. A veces basta con optimizar. La decisión depende de la base técnica, la arquitectura actual y la capacidad de la web para crecer sin arrastrar limitaciones.",
  },
  {
    q: "¿Puedo hacer mi propia web con WordPress?",
    a: "Sí, es técnicamente posible. Pero hacerlo bien —con diseño de calidad, SEO técnico correcto, velocidad optimizada y orientación a la conversión— requiere conocimiento específico. Si lo haces tú, revisa al menos la base técnica y la velocidad antes de darla por buena.",
  },
  {
    q: "¿Cuánto tarda en hacerse una web profesional?",
    a: "Depende del alcance, de las integraciones y, sobre todo, de lo rápido que se entreguen los contenidos y se den las aprobaciones. El plazo debe figurar por escrito, por fases, en el presupuesto. Desconfía de plazos que no dejan tiempo para la arquitectura, los textos y la revisión.",
  },
  {
    q: "¿Necesito mantenimiento web?",
    a: "Sí. Una web sin mantenimiento se desactualiza, se ralentiza y acumula vulnerabilidades de seguridad. El mantenimiento incluye actualizaciones de plugins y CMS, copias de seguridad, monitoreo de errores y pequeños ajustes. Suele costar menos que rehacerla desde cero, aunque depende de cada caso.",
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

export default function CuantoCuestaWebPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <article className="mw-article max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs crumbs={[{ label: "Inicio", href: "/" }, { label: "Blog", href: "/blog/" }, { label: "Precio página web profesional" }]} />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary-100 text-primary-700 text-xs font-medium px-2.5 py-0.5 rounded-full">Diseño Web</span>
            <time className="text-sm text-gray-400" dateTime="2025-03-10">10 de marzo de 2025</time>
            <AuthorByline />
          </div>
          <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
            Cuánto cuesta una página web profesional y qué debe incluir para generar clientes
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            El precio de una web varía enormemente según quién la hace y con qué criterio. Pero la pregunta relevante no es cuánto cuesta hacerla, sino cuánto te cuesta no tenerla bien hecha.
          </p>
          <Image
            src="/og-cuanto-cuesta-pagina-web-profesional.jpg"
            alt="Precio de una página web profesional: qué debe incluir"
            width={1200}
            height={630}
            className="w-full rounded-2xl mt-6"
            priority
          />
        </header>

        <div className="text-gray-700 space-y-6 leading-relaxed">
          <p>
            Dos presupuestos para webs que a primera vista parecen iguales pueden diferir mucho. La diferencia rara vez está solo en el diseño: está en el alcance, en quién escribe los textos, en qué base técnica y de SEO se entrega y en si la web está pensada para captar clientes o simplemente para existir online. Por eso en esta guía no hay una tarifa genérica: un precio sin alcance no sirve para comparar. Lo útil es saber qué preguntar y qué comparar.
          </p>
          <p>
            La opción más barata puede acabar siendo la más cara si hay que rehacerla, si no se puede encontrar en Google o si no transmite confianza a quien la visita. No es una regla: depende de lo que se haya dejado fuera del presupuesto.
          </p>

          <h2 className="text-2xl font-bold text-primary-600">Por qué no todas las webs cuestan lo mismo</h2>
          <p>El precio cambia según el tipo de proyecto, el nivel de personalización, la calidad del diseño, la estrategia previa, el trabajo de copy, la base SEO, las integraciones y la medición. No es lo mismo una web corporativa simple que una web de servicios bien estructurada, una landing de captación o una tienda online con lógica comercial.</p>
          <ul className="space-y-2">
            {["Tipo de negocio y complejidad del proyecto", "Número y función real de las páginas", "Necesidad de copywriting, SEO y arquitectura", "Integraciones, formularios, automatizaciones o comercio electrónico", "Quién redacta los textos y quién aporta fotos o vídeo", "Si hay que migrar una web existente sin perder posicionamiento", "Quién la hace: plataforma de plantillas, autónomo o agencia"].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-gray-700 py-1">
                <span className="text-accent-500 font-bold shrink-0 mt-0.5">▸</span>
                {item}
              </li>
            ))}
          </ul>

          <div className="bg-primary-50 rounded-xl p-6 border border-primary-100">
            <p className="font-semibold text-primary-700 mb-2">¿No sabes si necesitas una web nueva o mejorar la actual?</p>
            <p className="text-gray-600 text-sm mb-4">Revisamos tu caso y te orientamos sobre qué tendría más sentido: optimizar, rediseñar o crear desde cero.</p>
            <Link href="/auditoria-digital/" className="inline-block bg-accent-500 text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-accent-600 transition-colors">
              Solicitar revisión web
            </Link>
          </div>

          <h2 className="text-2xl font-bold text-primary-600">Qué debe incluir una web profesional orientada a negocio</h2>
          <p>Una web profesional debería dejar claro en pocos segundos qué hace la empresa, para quién trabaja y qué paso quiere que dé el usuario. También debería ordenar bien la información, reforzar la credibilidad y preparar el terreno para SEO, campañas y medición. Cuando falta esa capa estratégica, aparecen webs bonitas pero confusas, con poca capacidad de conversión y demasiado dependientes de explicaciones posteriores.</p>
          <ul className="space-y-2">
            {["Mensaje principal claro y diferenciador", "Estructura y jerarquía orientadas a intención de búsqueda y conversión", "Diseño profesional y experiencia móvil correcta", "CTAs bien planteados y pruebas de confianza", "Base SEO y sistema de medición"].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-gray-700 py-1">
                <span className="text-accent-500 font-bold shrink-0 mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>

          <h2 className="text-2xl font-bold text-primary-600">Costes que no siempre aparecen en el presupuesto</h2>
          <p>Antes de comparar cifras, comprueba qué entra en cada una. Estos conceptos suelen quedar fuera o repetirse cada año, y conviene tenerlos por escrito:</p>
          <ul className="space-y-2">
            {["Dominio y alojamiento (hosting), y quién figura como titular", "Cuentas de correo profesional", "Licencias de plantillas o complementos, si las hay, y su renovación", "Mantenimiento: actualizaciones, copias de seguridad y seguridad", "Textos, fotografías o vídeo, si no los aportas tú", "Cambios posteriores a la entrega: cuántas revisiones incluye y cómo se facturan los extras"].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-gray-700 py-1">
                <span className="text-accent-500 font-bold shrink-0 mt-0.5">▸</span>
                {item}
              </li>
            ))}
          </ul>

          <h2 className="text-2xl font-bold text-primary-600">Cuándo una web barata sale cara</h2>
          <p>Una web barata puede servir en algunos contextos, por ejemplo una presencia provisional o un proyecto muy pequeño. Se encarece cuando hay que rehacerla en poco tiempo, cuando no se puede mejorar su posicionamiento por limitaciones técnicas o cuando no genera confianza en quien la visita. En términos de negocio, lo que importa es si la web apoya la captación y acompaña la estrategia comercial, no solo cuánto costó.</p>

          <h2 className="text-2xl font-bold text-primary-600">Qué dice Google sobre lo básico</h2>
          <p>Lo que Google recomienda como base no es caro ni misterioso: títulos claros y únicos en cada página, descripciones útiles, direcciones (URL) descriptivas, contenido original y bien organizado, enlaces con texto descriptivo y una web usable en móvil. Está recogido en la <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">guía de inicio de SEO de Google Search Central</a>. Es una buena lista para comprobar que el presupuesto incluye esa base. Ninguna web, por bien hecha que esté, garantiza una posición concreta en Google.</p>

          <BlogBanner variant="default" />

          <h2 className="text-2xl font-bold text-primary-600">Qué conviene preguntar antes de contratar</h2>
          <p>Antes de aceptar un presupuesto, conviene saber qué incluye exactamente: estrategia, arquitectura, diseño, copy, SEO base, analítica, integraciones, revisiones y soporte. También conviene aclarar si la web está pensada solo para verse o también para captar, y si será mantenible y escalable cuando el negocio evolucione. Y pregunta quién es el titular del dominio y del código al terminar el proyecto, y cómo se te entrega el acceso.</p>

          <p className="text-sm text-gray-500">
            Ver también: <Link href="/senales-web-necesita-rediseno/" className="text-accent-500 hover:underline">Señales de que tu web necesita un rediseño urgente</Link> · <Link href="/cuando-elegir-seo-vs-google-ads/" className="text-accent-500 hover:underline">SEO o Google Ads: cuándo elegir cada uno</Link>
          </p>

          <div className="mw-skin-cta text-white rounded-3xl p-8 my-2 text-center">
            <h2 className="text-2xl font-bold mb-3">Valora tu web con enfoque de negocio, no solo por precio</h2>
            <p className="text-primary-200 mb-6">
              No publicamos una tarifa general de diseño web: el presupuesto se hace a medida tras un diagnóstico gratuito, con el alcance por escrito. Si buscas un punto de partida acotado, consulta la <Link href="/oferta-web-seo-organico/" className="underline">oferta de web profesional vigente</Link>.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contacto/" className="bg-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-accent-600 transition-colors">
                Solicitar presupuesto web
              </Link>
              <Link href="/diseno-de-paginas-web/" className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors">
                Ver servicio de diseño web
              </Link>
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">Antes de comparar presupuestos conviene tener claro qué debe incluir una web que vende: repasa los <Link href="/diseno-web-pymes/" className="text-accent-500 hover:underline">elementos imprescindibles del diseño web para pymes</Link>.</p>


          <h2 className="text-2xl font-bold text-primary-600">Preguntas frecuentes sobre el precio de una web profesional</h2>
          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details key={faq.q} className="mw-faq group rounded-2xl bg-gray-50 ring-1 ring-gray-200 transition-all duration-300 open:bg-white open:ring-transparent open:shadow-[0_20px_45px_-25px_rgba(124,58,237,0.45)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-bold text-primary-700 [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-xl leading-none text-accent-500 ring-1 ring-gray-200 transition-all duration-300 group-open:rotate-45 group-open:bg-gradient-to-br group-open:from-[#7c3aed] group-open:to-accent-500 group-open:text-white group-open:ring-0" aria-hidden="true">+</span>
                </summary>
                <div className="mw-faq-body px-6 pb-6 text-gray-600 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>

          <p className="text-sm text-gray-500 pt-4">
            Artículos relacionados: <Link href="/diseno-de-paginas-web/" className="text-accent-500 hover:underline">Diseño de páginas web</Link> · <Link href="/auditoria-digital/" className="text-accent-500 hover:underline">Auditoría digital</Link>
          </p>
        </div>

        <nav className="mt-12 pt-8 border-t border-gray-200">
          <Link href="/blog/" className="text-accent-500 hover:text-accent-600 font-medium text-sm">← Volver al blog</Link>
        </nav>
      </article>
      <RelatedArticles currentSlug="cuanto-cuesta-pagina-web-profesional" />
    </>
  );
}
