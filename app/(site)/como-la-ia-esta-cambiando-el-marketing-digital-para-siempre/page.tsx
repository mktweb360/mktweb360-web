import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedArticles } from "@/components/RelatedArticles";
import { BlogBanner } from "@/components/BlogBanner";
import { alternatesFor } from "@/lib/i18n/routes";
import { AuthorByline } from "@/components/AuthorByline";
import { autorSchema } from "@/lib/autor";

export const metadata: Metadata = {
  title: "Cómo la IA está cambiando el marketing digital",
  description:
    "La IA ya es la infraestructura del marketing digital. Qué cambia, qué no cambia y qué debe hacer tu negocio para aprovecharla sin perder autenticidad.",
  alternates: alternatesFor("/como-la-ia-esta-cambiando-el-marketing-digital-para-siempre/") ?? { canonical: "https://www.mktweb360.com/como-la-ia-esta-cambiando-el-marketing-digital-para-siempre/" },
  openGraph: {
    title: "Cómo la IA está cambiando el marketing digital para siempre (y qué significa para tu negocio) | Mkt Web 360",
    description: "La IA ya no es una tendencia en marketing: es la infraestructura. Qué cambia, qué no cambia y qué tienes que hacer, con las fuentes oficiales de Google.",
    url: "https://www.mktweb360.com/como-la-ia-esta-cambiando-el-marketing-digital-para-siempre/",
    type: "article",
    images: [{ url: "https://www.mktweb360.com/og-chatgpt-para-marketing-digital.jpg", width: 1200, height: 630 }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Cómo la IA está cambiando el marketing digital para siempre (y qué significa para tu negocio)",
  description: "La IA ya no es una tendencia en marketing: es la infraestructura. Qué cambia, qué no cambia y qué tienes que hacer, con las fuentes oficiales de Google.",
  author: autorSchema(),
  publisher: { "@type": "Organization", "@id": "https://www.mktweb360.com/#organization", name: "Mkt Web 360 SLU", url: "https://www.mktweb360.com" },
  datePublished: "2026-07-07",
  dateModified: "2026-12-16",
  image: "https://www.mktweb360.com/og-chatgpt-para-marketing-digital.jpg",
  url: "https://www.mktweb360.com/como-la-ia-esta-cambiando-el-marketing-digital-para-siempre/",
  mainEntityOfPage: "https://www.mktweb360.com/como-la-ia-esta-cambiando-el-marketing-digital-para-siempre/",
  inLanguage: "es-ES",
};

const FAQS = [
  {
    q: "¿La IA va a sustituir a los profesionales de marketing digital?",
    a: "No va a sustituirlos, pero va a cambiar lo que hacen. Las tareas repetitivas serán cada vez más automatizadas. Las que requieren criterio estratégico, creatividad genuina, comprensión del contexto de negocio y relaciones humanas no. El profesional de marketing del futuro combina conocimiento de negocio con alfabetización en IA.",
  },
  {
    q: "¿Qué presupuesto debería dedicar una pyme a herramientas de IA en 2026?",
    a: "Depende de las herramientas y del uso que les des; muchas tienen plan gratuito o de pago, y los precios cambian con frecuencia, así que consulta la web de cada proveedor. Empieza por una o dos herramientas y mide el resultado. El coste que más se subestima no está en la licencia, sino en el tiempo de aprendizaje y de configuración.",
  },
  {
    q: "¿Cómo sé si una agencia de marketing realmente usa IA o solo lo dice?",
    a: "Pregunta por sus procesos específicos: qué herramientas usan en cada fase, cómo documentan los prompts y flujos, qué resultados atribuyen específicamente a la IA. Una agencia que usa IA de verdad puede mostrarte cómo funciona, no solo decir que lo hace.",
  },
  {
    q: "¿Debería una pyme invertir en IA propia o usar herramientas SaaS?",
    a: "Para la mayoría de las pymes, usar herramientas ya hechas suele ser lo más razonable. Desarrollar una IA propia requiere datos, infraestructura y personal especializado que rara vez se justifican en una empresa pequeña, aunque hay excepciones según el caso.",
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

export default function ComoLaIaCambiaMarketingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <article className="mw-article max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs crumbs={[{ label: "Inicio", href: "/" }, { label: "Blog", href: "/blog/" }, { label: "Cómo la IA cambia el marketing digital" }]} />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary-100 text-primary-700 text-xs font-medium px-2.5 py-0.5 rounded-full">IA · Estrategia</span>
            <time className="text-sm text-gray-400" dateTime="2026-07-07">7 de julio de 2026</time>
            <AuthorByline />
          </div>
          <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
            Cómo la IA está cambiando el marketing digital para siempre
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            La IA ya no es una tendencia en marketing: es la infraestructura. Analizamos qué cambia, qué no cambia y qué tienes que hacer, empezando por entender la <Link href="/ia-aplicada-al-marketing/" className="text-accent-500 hover:underline">IA aplicada al marketing</Link>.
          </p>
        </header>

        <div className="text-gray-700 space-y-6 leading-relaxed">
          <p>
            Hablar de si la IA «va a cambiar» el marketing ya es tarde: el cambio ocurrió. Lo que antes era una herramienta que algunos probaban hoy es la capa sobre la que funcionan la búsqueda, la publicidad, la creación de contenido y la relación con el cliente. La pregunta útil ya no es si adoptarla, sino cómo hacerlo con criterio.
          </p>

          <h2 className="text-2xl font-bold text-primary-600">El cambio que ya ocurrió: la IA como infraestructura de marketing</h2>
          <p>La IA ya no es un canal ni una campaña: está presente en el buscador, en la publicidad y en las herramientas con las que se produce contenido. En la Búsqueda de Google hay funciones de IA como las vistas creadas con IA y el modo IA, y desde el 31 de agosto de 2026 Search Console ofrece a todas las webs un informe de rendimiento de IA generativa. Los sistemas publicitarios, por su parte, automatizan cada vez más la puja y la segmentación.</p>
          <p>Importa una precisión: Google indica en su guía oficial que optimizar para estas funciones de IA sigue siendo, en lo esencial, SEO, es decir, contenido útil, original y bien organizado en páginas indexadas. No hay un truco aparte. No damos una cifra de «cuántas interacciones están influenciadas por IA» porque no hemos encontrado una fuente fiable y verificable que la respalde.</p>

          <h2 className="text-2xl font-bold text-primary-600">Lo que la IA hace bien en marketing con datos reales</h2>
          <p>La IA destaca en tres frentes concretos. El primero es la producción de contenido: acelera mucho la generación de borradores, textos y variaciones (siempre con revisión humana). El segundo es el análisis de datos, donde procesa volúmenes que ningún equipo humano abarcaría a mano. El tercero es la personalización a escala, adaptando mensajes a segmentos que antes eran imposibles de atender uno a uno.</p>
          <p>Estos tres usos son los que dan retorno inmediato a una pyme. Para aprovecharlos sin dispersarte, conviene apoyarse en las <Link href="/herramientas-ia-para-marketing-digital-2026-las-que-realmente-funcionan/" className="text-accent-500 hover:underline">herramientas de IA que realmente funcionan</Link> y descartar el resto.</p>

          <h2 className="text-2xl font-bold text-primary-600">Lo que la IA no puede hacer todavía</h2>
          <p>Frente a lo que cambia, hay un núcleo que se mantiene: la estrategia, el criterio, las relaciones y la creatividad genuina. La IA no decide el posicionamiento de tu marca, no entiende las particularidades de tu mercado como quien lo vive cada día, ni construye la confianza que se genera entre personas.</p>
          <p>Confundir velocidad con estrategia es el error más caro de esta etapa. Producir mucho contenido mediocre a gran velocidad no mejora ningún negocio. La IA amplifica lo que ya tienes: si la estrategia es buena, la multiplica; si no la hay, multiplica el ruido.</p>

          <BlogBanner variant="geo" />

          <h2 className="text-2xl font-bold text-primary-600">El nuevo rol del profesional de marketing en la era de la IA</h2>
          <p>El profesional de marketing no desaparece, se transforma. Su valor se desplaza desde ejecutar tareas repetitivas hacia dirigir, revisar y dar criterio a lo que la IA produce. La alfabetización en IA se convierte en una competencia básica, tan importante como saber redactar o analizar datos hace unos años.</p>
          <p>El perfil que gana es el que combina conocimiento profundo del negocio con soltura en las herramientas de IA. Ahí entran también los <Link href="/agentes-ia-marketing-que-son-como-usarlos-en-tu-negocio/" className="text-accent-500 hover:underline">agentes de IA para marketing</Link>, que delegan la ejecución para que las personas se concentren en decidir.</p>

          <h2 className="text-2xl font-bold text-primary-600">Cómo preparar tu empresa para el marketing con IA</h2>
          <p>La preparación no empieza comprando herramientas, sino ordenando lo que ya tienes. Define qué tareas repetitivas consumen más tiempo, elige una o dos herramientas para atacarlas y reserva tiempo de aprendizaje y de configuración, que suele ser el coste más subestimado. Los planes y precios de las herramientas cambian con frecuencia: consulta siempre la web de cada proveedor antes de decidir.</p>
          <p>Un frente que ninguna empresa debería descuidar es la visibilidad en los motores generativos. A medida que la gente pregunta directamente a la IA, aparecer en sus respuestas se vuelve tan importante como aparecer en Google, y ahí entra en juego el <Link href="/geo-posicionamiento-ia/" className="text-accent-500 hover:underline">posicionamiento en IA</Link>.</p>

          <h2 className="text-2xl font-bold text-primary-600">Empezar con criterio, sin prisas</h2>
          <p>No hace falta correr detrás de cada novedad. Las herramientas de IA son cada vez más accesibles, así que la ventaja no está en tener la herramienta, sino en saber para qué la usas, cómo revisas lo que produce y cómo lo conectas con tu estrategia comercial.</p>
          <p>Un buen punto de partida es probar una tarea concreta durante un mes, medir si ahorra tiempo o mejora un resultado y solo entonces ampliar. Lo que no se mide no se puede defender.</p>

          <p className="text-sm text-gray-500">Fuentes: <a href="https://developers.google.com/search/docs/appearance/ai-features" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Google Search Central: funciones de IA y tu web</a> · <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Google Search Central: guía de optimización para la IA</a> · <a href="https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Informes de rendimiento de IA generativa en Search Console</a>.</p>

          <div className="mw-skin-cta text-white rounded-3xl p-8 my-2 text-center">
            <h2 className="text-2xl font-bold mb-3">Prepara tu negocio para el marketing con IA</h2>
            <p className="text-primary-200 mb-6">
              En Mkt Web 360 ayudamos a pymes y autónomos a integrar la IA en su estrategia digital con criterio, empezando por lo que de verdad aporta valor a tu negocio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contacto/" className="bg-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-accent-600 transition-colors">
                Hablar con un especialista
              </Link>
              <Link href="/geo-posicionamiento-ia/" className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors">
                Ver posicionamiento en IA
              </Link>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-primary-600">Preguntas frecuentes</h2>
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
        </div>

        <nav className="mt-12 pt-8 border-t border-gray-200">
          <Link href="/blog/" className="text-accent-500 hover:text-accent-600 font-medium text-sm">← Volver al blog</Link>
        </nav>
      </article>
      <RelatedArticles currentSlug="como-la-ia-esta-cambiando-el-marketing-digital-para-siempre" />
    </>
  );
}
