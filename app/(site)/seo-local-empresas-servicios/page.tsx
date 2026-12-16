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
  title: "SEO local para empresas de servicios",
  description:
    "Aprende qué necesita una empresa de servicios para mejorar su presencia local y captar más clientes desde Google en su zona.",
  alternates: alternatesFor("/seo-local-empresas-servicios/") ?? { canonical: "https://www.mktweb360.com/seo-local-empresas-servicios/" },
  openGraph: {
    title: "SEO local para empresas de servicios: cómo captar clientes en 2026 | Mkt Web 360",
    description: "Aprende qué necesita una empresa de servicios para mejorar su presencia local y captar más clientes desde Google en su zona.",
    url: "https://www.mktweb360.com/seo-local-empresas-servicios/",
    type: "article",
    images: [{ url: "/og-seo-local-empresas-servicios.jpg", width: 1200, height: 630 }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "SEO local para empresas de servicios: cómo conseguir clientes en tu zona",
  description: "Aprende qué necesita una empresa de servicios para mejorar su presencia local y captar más clientes desde Google en su zona.",
  author: autorSchema(),
  publisher: { "@type": "Organization", "@id": "https://www.mktweb360.com/#organization", name: "Mkt Web 360 SLU", url: "https://www.mktweb360.com" },
  datePublished: "2025-03-24",
  dateModified: "2026-12-15",
  url: "https://www.mktweb360.com/seo-local-empresas-servicios/",
  mainEntityOfPage: "https://www.mktweb360.com/seo-local-empresas-servicios/",
  inLanguage: "es-ES",
  image: "https://www.mktweb360.com/og-seo-local-empresas-servicios.jpg",
};

const FAQS = [
  {
    q: "¿Necesito web si ya tengo ficha de Google?",
    a: "Sí. La ficha ayuda a aparecer, pero la web refuerza confianza, relevancia y capacidad de conversión.",
  },
  {
    q: "¿Vale la pena crear páginas por ciudad?",
    a: "Solo cuando existe intención real, servicio real en esa zona y capacidad de crear contenido útil. Las páginas locales vacías no aportan valor y pueden perjudicar.",
  },
  {
    q: "¿Cuánto tiempo tarda el SEO local?",
    a: "Orientativamente, con una ficha bien trabajada y constancia pueden verse mejoras en Google Maps en 1–2 meses, y el posicionamiento orgánico local de la web suele tardar entre 3 y 6 meses. Son plazos de referencia, no una garantía: dependen de la competencia de tu zona y de tu punto de partida.",
  },
  {
    q: "¿Necesito web para hacer SEO local?",
    a: "No es imprescindible para aparecer en Google Maps, pero sí muy recomendable. Una web con páginas de servicio claras amplía tu visibilidad a las búsquedas orgánicas y refuerza la confianza. Además, los enlaces de otras webs forman parte de lo que Google considera prominencia. La combinación de ficha + web suele ser la más completa.",
  },
  {
    q: "¿Qué es el pack de 3 de Google?",
    a: "El pack de 3 (o Local Pack) es el bloque que Google muestra en algunas búsquedas con un mapa y varios negocios locales relevantes. Aparecer ahí es uno de los objetivos habituales del SEO local, porque pone tu negocio delante de quien busca con intención clara. Qué se muestra depende de la búsqueda, del lugar y de quién busca, y nadie puede garantizar aparecer.",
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

export default function SeoLocalPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <article className="mw-article max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs crumbs={[{ label: "Inicio", href: "/" }, { label: "Blog", href: "/blog/" }, { label: "SEO local para empresas de servicios" }]} />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary-100 text-primary-700 text-xs font-medium px-2.5 py-0.5 rounded-full">SEO Local</span>
            <time className="text-sm text-gray-400" dateTime="2025-03-24">24 de marzo de 2025</time>
            <AuthorByline />
          </div>
          <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
            SEO local para empresas de servicios: cómo conseguir clientes en tu zona
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Muchas búsquedas en Google tienen intención local. Si tienes una empresa de servicios y no apareces cuando alguien busca lo que haces en tu zona, es probable que esa persona acabe contactando con otra empresa.
          </p>
          <Image
            src="/og-seo-local-empresas-servicios.jpg"
            alt="SEO local para empresas de servicios: cómo captar clientes en tu zona"
            width={1200}
            height={630}
            className="w-full rounded-2xl mt-6"
            priority
          />
        </header>

        <div className="text-gray-700 space-y-6 leading-relaxed">
          <p>
            Las búsquedas locales tienen una característica que las hace valiosas: suelen tener una intención clara. Quien busca «instalador de aires acondicionados» más el nombre de su ciudad normalmente no está navegando por curiosidad, sino buscando a quién contratar. Aparecer bien en esa búsqueda te pone delante de esa persona en el momento oportuno, aunque ninguna posición está garantizada.
          </p>
          <p>
            Google Business Profile (antes Google My Business) es la palanca más importante del SEO local. Una ficha completa y precisa, con fotos reales, horario correcto, categoría principal adecuada y reseñas gestionadas puede generar contactos directos, sin pasar por la web. Google es claro en un punto: no se puede pagar por mejorar el posicionamiento local.
          </p>

          <h2 className="text-2xl font-bold text-primary-600">Cómo busca un cliente local</h2>
          <p>El proceso suele ser bastante directo: detecta una necesidad, busca por servicio y ubicación, compara varias opciones y contacta con una o dos. Esto hace que el SEO local no se gane solo por «estar», sino por aparecer bien y convencer rápido. Por eso importan tanto la ficha, la web, las reseñas y la claridad del servicio.</p>

          <h2 className="text-2xl font-bold text-primary-600">Los pilares que sí importan</h2>
          <p>Según la propia ayuda de Google, los resultados locales se basan sobre todo en tres factores: relevancia (cuánto se ajusta tu ficha a la búsqueda), distancia (a qué distancia estás de quien busca o del lugar indicado) y prominencia (lo conocido que es tu negocio, que depende en parte de las reseñas y de los enlaces de otras webs). Google mantiene en secreto los detalles del algoritmo. Sobre esa base, Google Business Profile, la coherencia del NAP, la web orientada a servicio, las páginas bien planteadas por servicio y la reputación visible son las piezas que más suelen marcar la diferencia. También importa mucho que la web deje claro qué haces, a quién ayudas, en qué zona trabajas y cómo se puede contactar sin fricción.</p>
          <ul className="space-y-2">
            {["Ficha de Google bien gestionada y actualizada", "Web clara con páginas de servicio útiles y bien enfocadas", "Reseñas y señales de confianza", "Experiencia móvil y medición de llamadas o formularios"].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-gray-700 py-1">
                <span className="text-accent-500 font-bold shrink-0 mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>

          <div className="bg-primary-50 rounded-xl p-6 border border-primary-100">
            <p className="font-semibold text-primary-700 mb-2">¿Tu empresa depende de clientes de una zona concreta?</p>
            <p className="text-gray-600 text-sm mb-4">Te analizamos la visibilidad local y te decimos exactamente qué está frenando tu aparición en Google Maps y en las búsquedas de tu zona.</p>
            <Link href="/contacto/" className="inline-block bg-accent-500 text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-accent-600 transition-colors">
              Solicitar análisis de SEO local
            </Link>
          </div>

          <p className="text-sm text-gray-500">Fuente: <a href="https://support.google.com/business/answer/7091?hl=es" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Ayuda de Google Business Profile: mejorar tu posicionamiento local en Google</a>.</p>

          <h2 className="text-2xl font-bold text-primary-600">Errores frecuentes</h2>
          <p>Depender solo de la ficha, tener una web genérica, crear páginas locales vacías, no cuidar la reputación o no medir son fallos muy habituales que reducen bastante el rendimiento local. También es un error intentar forzar decenas de páginas por ciudades sin una lógica real de servicio o sin contenido útil.</p>

          <BlogBanner variant="seogeogbp" />

          <h2 className="text-2xl font-bold text-primary-600">Qué debe tener una web local para convertir</h2>
          <p>Una buena web local debe presentar con claridad el servicio, la zona de trabajo, las señales de credibilidad y la forma de contacto. La versión móvil tiene que estar muy bien resuelta porque gran parte de la demanda local llega desde el teléfono. El objetivo no es solo atraer clics, sino generar oportunidades útiles en el mercado local.</p>

          <p className="text-sm text-gray-500">
            Ver también: <Link href="/cuando-elegir-seo-vs-google-ads/" className="text-accent-500 hover:underline">SEO o Google Ads: cuándo elegir cada uno</Link> · <Link href="/como-puede-un-autonomo-conseguir-clientes-por-internet/" className="text-accent-500 hover:underline">Cómo puede un autónomo conseguir clientes por internet</Link>
          </p>

          <div className="mw-skin-cta text-white rounded-3xl p-8 my-2 text-center">
            <h2 className="text-2xl font-bold mb-3">Detecta qué está frenando tu visibilidad local</h2>
            <p className="text-primary-200 mb-6">
              Analizamos tu ficha de Google, tu web y tu presencia en buscadores locales. Te decimos exactamente qué mejorar para empezar a captar más clientes en tu zona.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auditoria-digital/" className="bg-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-accent-600 transition-colors">
                Solicitar auditoría digital
              </Link>
              <Link href="/seo-posicionamiento-web-organico/" className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors">
                Ver servicio SEO
              </Link>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-primary-600">Preguntas frecuentes sobre SEO local</h2>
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
            Servicio relacionado: <Link href="/seo-posicionamiento-web-organico/" className="text-accent-500 hover:underline">SEO Posicionamiento Web</Link> · <Link href="/precios-seo/" className="text-accent-500 hover:underline">Cuánto cuesta el SEO</Link> · <Link href="/consultor-seo/" className="text-accent-500 hover:underline">Consultor SEO</Link> · <Link href="/auditoria-digital/" className="text-accent-500 hover:underline">Auditoría Digital</Link>
          </p>
        </div>

        <nav className="mt-12 pt-8 border-t border-gray-200">
          <Link href="/blog/" className="text-accent-500 hover:text-accent-600 font-medium text-sm">← Volver al blog</Link>
        </nav>
      </article>
      <RelatedArticles currentSlug="seo-local-empresas-servicios" />
    </>
  );
}
