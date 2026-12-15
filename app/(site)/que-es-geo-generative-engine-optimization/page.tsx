import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedArticles } from "@/components/RelatedArticles";
import { ContactForm } from "@/components/ContactForm";
import { BlogBanner } from "@/components/BlogBanner";
import { alternatesFor } from "@/lib/i18n/routes";
import { AuthorByline } from "@/components/AuthorByline";
import { autorSchema } from "@/lib/autor";

export const metadata: Metadata = {
  title: "Qué es el GEO (Generative Engine Optimization)",
  description: "GEO: qué es, cómo funciona y por qué optimizar tu presencia para aparecer en ChatGPT, Perplexity y Gemini es la nueva frontera del SEO.",
  alternates: alternatesFor("/que-es-geo-generative-engine-optimization/") ?? { canonical: "https://www.mktweb360.com/que-es-geo-generative-engine-optimization/" },
  openGraph: {
    title: "Qué es el GEO (Generative Engine Optimization) y por qué importa en 2025 | Mkt Web 360",
    description: "GEO: qué es, cómo funciona y por qué optimizar tu presencia para aparecer en ChatGPT, Perplexity y Gemini es la nueva frontera del SEO.",
    url: "https://www.mktweb360.com/que-es-geo-generative-engine-optimization/",
    images: [{ url: "https://www.mktweb360.com/og-que-es-geo-generative-engine-optimization.jpg", width: 1200, height: 630 }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Qué es el GEO (Generative Engine Optimization) y por qué importa en 2025 | Mkt Web 360",
  description: "GEO: qué es, cómo funciona y por qué optimizar tu presencia para aparecer en ChatGPT, Perplexity y Gemini es la nueva frontera del SEO.",
  author: autorSchema(),
  publisher: { "@type": "Organization", "@id": "https://www.mktweb360.com/#organization", name: "Mkt Web 360 SLU", url: "https://www.mktweb360.com" },
  datePublished: "2026-06-13",
  dateModified: "2026-12-15",
  image: "https://www.mktweb360.com/og-que-es-geo-generative-engine-optimization.jpg",
  url: "https://www.mktweb360.com/que-es-geo-generative-engine-optimization/",
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://www.mktweb360.com/que-es-geo-generative-engine-optimization/" },
  inLanguage: "es-ES",
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs crumbs={[{ label: "Inicio", href: "/" }, { label: "Blog", href: "/blog/" }, { label: "Qué es GEO" }]} />
        <p className="text-sm text-accent-500 font-semibold mb-2">IA · Estrategia</p>
        <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">Qué es el GEO y por qué es más importante que el SEO tradicional en 2025</h1>
        <AuthorByline block />
        <p className="text-xl text-gray-500 mb-8 leading-relaxed">GEO (Generative Engine Optimization) es la disciplina de optimizar tu presencia digital para aparecer en las respuestas de ChatGPT, Perplexity, Gemini y Claude. Esta guía explica qué es, cómo funciona y cómo empezar.</p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">Qué es el GEO</h2>
        <p className="text-gray-700 leading-relaxed mb-4">GEO (Generative Engine Optimization) es el trabajo de conseguir que una marca, un negocio o una persona experta sea comprendida, citada y recomendada en las respuestas que dan los asistentes de IA, como ChatGPT, Perplexity, Claude o Gemini, y en los resúmenes generados dentro de buscadores. Se parece al SEO en la base y se diferencia en dónde aparece el resultado: en lugar de una lista de enlaces, una respuesta redactada con pocas fuentes citadas.</p>
        <p className="text-gray-700 leading-relaxed mb-4">Para entender las diferencias y cuándo conviene cada uno, lee nuestra comparación de <Link href="/geo-vs-seo-diferencias/" className="text-accent-500 hover:underline">GEO y SEO</Link>.</p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">Qué está confirmado y qué no</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Hay que separar con claridad dos planos. En el de Google, su <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">guía de Google sobre optimización para funciones de IA</a> (actualizada el 2 de diciembre de 2026) dice que optimizar para AI Overviews y AI Mode es SEO: los mismos sistemas de calidad y ranking. No pide llms.txt, ni marcado especial, ni trocear los contenidos. En el de otros asistentes, los criterios con que eligen o citan fuentes no son públicos del todo y cambian. Quien te asegure que una táctica concreta provoca menciones en ChatGPT o Perplexity está afirmando algo que no puede demostrarse desde fuera.</p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">Qué sí puede trabajarse con fundamento</h2>
        <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-2">
          <li><strong>Que los robots te puedan ver.</strong> El archivo robots.txt controla qué rastreadores de búsqueda y de asistentes pueden acceder a tu web. Bloquearlos por error reduce la visibilidad en esa plataforma.</li>
          <li><strong>Que el contenido esté en el HTML del servidor.</strong> Si precios, servicios o preguntas frecuentes solo se cargan con JavaScript, parte de los lectores automáticos no los ven.</li>
          <li><strong>Contenido que responda con precisión.</strong> Páginas que contesten de forma directa y verificable a las preguntas reales de tus clientes, con datos que puedas respaldar y sin cifras sin fuente.</li>
          <li><strong>Una identidad de marca clara y coherente:</strong> mismo nombre, servicios, ubicación y perfiles en la web, en Google Business Profile y en directorios fiables.</li>
          <li><strong>Credibilidad externa real:</strong> menciones en medios y publicaciones del sector que se consiguen por mérito, no pagando enlaces (ver <Link href="/link-building-pymes/" className="text-accent-500 hover:underline">link building para pymes</Link>).</li>
          <li><strong>Datos estructurados correctos,</strong> con el mismo texto que ve el usuario. No existe un schema específico para la IA generativa, pero ayudan a que los buscadores entiendan la página y a obtener resultados enriquecidos.</li>
        </ul>
        <BlogBanner variant="seogeogbp" />

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">Sobre llms.txt</h2>
        <p className="text-gray-700 leading-relaxed mb-4">llms.txt es un archivo con una descripción orientativa del sitio pensada para sistemas de IA. Google ha indicado que su buscador no lo usa. No controla el acceso de los rastreadores ni garantiza indexación ni citación, así que no lo planteamos como servicio de resultado. Crearlo para otros servicios no hace daño, pero no sustituye al trabajo anterior.</p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">Cómo comprobar tu punto de partida</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Un primer diagnóstico sencillo es preguntar a varios asistentes por tu sector y tu zona («¿qué empresas recomendarías para [tu servicio]?») y anotar si apareces, cómo te describen y qué fuentes citan. No es una medición científica: las respuestas varían entre consultas y entre días, por lo que conviene repetirlo y guardar los resultados con fecha. Para tu web en Google, mira en Search Console el informe de rendimiento de las funciones de IA generativa, que según Google permite revisar CTR y cuota de impresiones. Existen además herramientas de pago de monitorización; antes de contratar una, comprueba qué mide exactamente y cómo.</p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">Un límite honesto</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Hacer bien este trabajo mejora la base de tu visibilidad, pero ni Google ni ningún asistente garantizan una mención. Lo razonable es medir tu evolución con datos propios y no prometer posiciones ni citas.</p>
        <p className="text-gray-700 leading-relaxed mb-4">Si quieres saber cómo te ven hoy Google y los asistentes, pide un diagnóstico gratuito o consulta <Link href="/geo-posicionamiento-ia/" className="text-accent-500 hover:underline">nuestro servicio GEO</Link>.</p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">Fuentes</h2>
        <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
          <li><a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Google Search Central: optimizing your website for generative AI features on Google Search (actualizada el 02/12/2026)</a></li>
        </ul>

        <section className="mw-skin-cta text-white rounded-3xl p-8 mt-12">
          <h2 className="text-2xl font-bold mb-4">¿Necesitas ayuda con tu marketing digital?</h2>
          <p className="text-primary-200 mb-6">Cuéntanos tu proyecto y te respondemos en menos de 24 horas.</p>
          <div className="rounded-3xl bg-white p-6 sm:p-8 text-gray-900 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
            <ContactForm formType="blog" />
          </div>
        </section>
      </div>
      <RelatedArticles category="IA · Estrategia" />
    </>
  );
}
