import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedArticles } from "@/components/RelatedArticles";
import { BlogBanner } from "@/components/BlogBanner";
import { alternatesFor } from "@/lib/i18n/routes";
import { AuthorByline } from "@/components/AuthorByline";
import { autorSchema } from "@/lib/autor";

export const metadata: Metadata = {
  title: "SEO para clínicas: cómo captar pacientes",
  description:
    "SEO para clínicas dentales, fisioterapia y centros de salud: ficha de Google, contenido sanitario fiable y SEO local para captar más pacientes desde Google.",
  alternates: alternatesFor("/seo-para-clinicas-centros-salud-captar-pacientes-google/") ?? { canonical: "https://www.mktweb360.com/seo-para-clinicas-centros-salud-captar-pacientes-google/" },
  openGraph: {
    title: "SEO para clínicas y centros de salud: cómo captar pacientes en Google | Mkt Web 360",
    description: "SEO específico para clínicas dentales, fisioterapia y centros de salud en España. Capta más pacientes desde Google.",
    url: "https://www.mktweb360.com/seo-para-clinicas-centros-salud-captar-pacientes-google/",
    type: "article",
    images: [{ url: "/og-seo-clinicas-centros-salud-captar-pacientes.jpg", width: 1200, height: 630 }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "SEO para clínicas y centros de salud: cómo captar pacientes en Google",
  description: "Guía de SEO específico para clínicas dentales, fisioterapia y centros de salud en España: E-E-A-T médico, Google Business Profile y captación de pacientes.",
  author: autorSchema(),
  publisher: { "@type": "Organization", "@id": "https://www.mktweb360.com/#organization", name: "Mkt Web 360 SLU", url: "https://www.mktweb360.com" },
  datePublished: "2026-06-26",
  dateModified: "2026-12-16",
  url: "https://www.mktweb360.com/seo-para-clinicas-centros-salud-captar-pacientes-google/",
  mainEntityOfPage: "https://www.mktweb360.com/seo-para-clinicas-centros-salud-captar-pacientes-google/",
  inLanguage: "es-ES",
  image: "https://www.mktweb360.com/og-seo-clinicas-centros-salud-captar-pacientes.jpg",
};

const FAQS = [
  {
    q: "¿Por qué el SEO de una clínica es diferente al de otros negocios?",
    a: "Porque la salud es un sector YMYL (Your Money or Your Life) para Google: las decisiones afectan al bienestar de las personas, así que sus sistemas dan aún más peso al contenido con E-E-A-T sólido (experiencia, pericia, autoridad y confianza). Una clínica debe demostrar experiencia, especialización médica y confianza de forma más explícita que un negocio convencional.",
  },
  {
    q: "¿Cuánto tarda una clínica en notar resultados con SEO?",
    a: "Como referencia, no como garantía: los primeros efectos de una ficha de Google Business Profile bien optimizada suelen verse en 1 a 2 meses. El posicionamiento orgánico de la web requiere más tiempo (primeros resultados a los 3-6 meses y consolidación a los 6-12), según la competencia de la zona y el punto de partida. Nadie puede prometer una posición: Google indica que no se puede pagar por un mejor posicionamiento local.",
  },
  {
    q: "¿Es imprescindible Google Business Profile para una clínica?",
    a: "En la práctica, sí. En las búsquedas con intención local Google muestra un bloque de fichas con mapa (el Local Pack) por encima de los resultados orgánicos habituales, y ese bloque se alimenta de las fichas de Google Business Profile. Google indica que los resultados locales dependen sobre todo de la relevancia, la distancia y la prominencia. Sin una ficha completa (categorías, servicios, fotos, horarios y reseñas), una clínica tiene muchas menos opciones de aparecer ahí.",
  },
  {
    q: "¿Las reseñas influyen en el posicionamiento de una clínica?",
    a: "Ayudan. Google indica que más reseñas y valoraciones positivas pueden ayudar al posicionamiento local de un negocio, y para el paciente son una señal de confianza antes de la primera llamada. Lo sensato es un flujo constante de reseñas reales que se responden, nunca compradas ni incentivadas. No podemos prometer un efecto concreto en el posicionamiento ni en las citas.",
  },
  {
    q: "¿Sirve tener blog en la web de una clínica?",
    a: "Sí, si se hace bien. Un blog que responde a las dudas reales de los pacientes refuerza la autoridad temática y capta búsquedas informativas que luego se convierten en pacientes. El error frecuente es publicar contenido genérico o sin criterio médico, que no aporta ni a Google ni al paciente.",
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

export default function SeoClinicasPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <article className="mw-article max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs crumbs={[{ label: "Inicio", href: "/" }, { label: "Blog", href: "/blog/" }, { label: "SEO para clínicas y centros de salud" }]} />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary-100 text-primary-700 text-xs font-medium px-2.5 py-0.5 rounded-full">SEO · Salud</span>
            <time className="text-sm text-gray-400" dateTime="2026-06-26">26 de junio de 2026</time>
            <AuthorByline />
          </div>
          <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
            SEO para clínicas y centros de salud: cómo captar pacientes en Google
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Muchos pacientes buscan una clínica en Google antes de llamar. Si tu centro no aparece cuando alguien busca tu especialidad en tu zona, esa persona puede acabar en la consulta de al lado. El SEO sanitario tiene reglas propias, y conviene conocerlas.
          </p>
          <Image
            src="/og-seo-clinicas-centros-salud-captar-pacientes.jpg"
            alt="SEO para clínicas y centros de salud: cómo captar pacientes en Google"
            width={1200}
            height={630}
            className="w-full rounded-2xl mt-6"
            priority
          />
        </header>

        <div className="text-gray-700 space-y-6 leading-relaxed">
          <p>
            Captar pacientes ya no depende solo del boca a boca ni del cartel en la fachada: mucha gente consulta una clínica en internet antes de decidir si llama. No ponemos aquí un porcentaje porque las cifras que circulan proceden de blogs del sector que no podemos verificar. Lo que no necesita estadística es la lógica: para una clínica dental, un centro de fisioterapia o una consulta de psicología, ser visible en el momento en que el paciente busca puede marcar la diferencia en la agenda.
          </p>

          <h2 className="text-2xl font-bold text-primary-600">Por qué el SEO de clínicas es diferente</h2>
          <p>La salud es, para Google, un sector YMYL —Your Money or Your Life—: contenidos que pueden afectar al bienestar o las decisiones importantes de una persona. Google indica que sus sistemas dan aún más peso al contenido con E-E-A-T sólido (experiencia, pericia, autoridad y confianza) en estas temáticas, y que de todos esos aspectos la confianza es el más importante. El E-E-A-T no es un factor de ranking concreto en sí mismo, pero orienta qué es un buen contenido. Una clínica no compite solo por palabras clave: tiene que demostrar que es una fuente médica fiable. En la práctica, información del equipo y sus titulaciones, especialidades bien definidas y contenido exacto y acorde con el consenso médico establecido. Fuente: <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" target="_blank" rel="noopener noreferrer" className="text-accent-500 hover:underline">Google Search Central, contenido útil, fiable y centrado en las personas</a>.</p>

          <h2 className="text-2xl font-bold text-primary-600">La triple intención del paciente</h2>
          <p>Quien busca salud en Google no siempre busca lo mismo. Hay una intención informativa («por qué duele la mandíbula al masticar»), una local («dentista cerca de mí abierto hoy») y una transaccional («pedir cita implante dental [ciudad]»). Una estrategia de SEO sanitario eficaz cubre las tres: contenido que resuelve dudas, presencia local que capta proximidad y páginas de servicio que convierten la búsqueda en cita. Atender solo una de ellas deja pacientes por el camino.</p>

          <h2 className="text-2xl font-bold text-primary-600">Google Business Profile: el activo principal</h2>
          <p>En las búsquedas locales la ficha de Google suele pesar tanto como la web, porque el bloque de fichas con mapa (el Local Pack) aparece antes que los resultados orgánicos. Google indica que los resultados locales se basan sobre todo en la relevancia (cuánto encaja la ficha con la búsqueda), la distancia y la prominencia (lo conocido que es el negocio, incluidos enlaces y reseñas), y que no se puede pagar por un mejor posicionamiento local. Por eso merece la pena cuidar tu <Link href="/google-business-profile/" className="text-accent-500 hover:underline">ficha de Google Business Profile</Link>: categorías y servicios correctos, fotos reales, horarios exactos y un flujo constante de reseñas genuinas. Fuente: <a href="https://support.google.com/business/answer/7091?hl=es" target="_blank" rel="noopener noreferrer" className="text-accent-500 hover:underline">Ayuda de Google Business Profile</a>.</p>

          <div className="bg-primary-50 rounded-xl p-6 border border-primary-100">
            <p className="font-semibold text-primary-700 mb-2">¿Tu clínica aparece cuando buscan tu especialidad en tu zona?</p>
            <p className="text-gray-600 text-sm mb-4">Analizamos tu visibilidad local, tu ficha de Google y tu web, y te decimos qué falta para captar más pacientes.</p>
            <Link href="/seo-local/" className="inline-block bg-accent-500 text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-accent-600 transition-colors">
              Ver SEO local para clínicas
            </Link>
          </div>

          <h2 className="text-2xl font-bold text-primary-600">Las búsquedas que generan pacientes reales</h2>
          <p>No todas las visitas valen lo mismo. Las búsquedas con intención local y transaccional —«clínica dental [ciudad]», «urgencias fisioterapia [barrio]», «primera consulta psicología [zona]»— son las que llenan la agenda. El trabajo consiste en identificar esas consultas para cada especialidad y zona, y construir páginas que respondan a ellas con claridad: qué ofreces, para quién, con qué garantías y cómo pedir cita. Una clínica con varias especialidades necesita una página por servicio, no una sola página genérica.</p>

          <BlogBanner variant="seogeogbp" />

          <h2 className="text-2xl font-bold text-primary-600">Errores frecuentes en el blog de una clínica</h2>
          <p>El blog médico mal entendido resta en lugar de sumar. Los errores más comunes: copiar contenido genérico de otras webs (Google penaliza la falta de originalidad, más aún en salud), publicar sin criterio profesional, o redactar para el buscador y no para el paciente. Un buen contenido sanitario responde a una duda real con rigor, transmite confianza y enlaza de forma natural hacia el servicio correspondiente. Calidad y autoridad por encima de cantidad.</p>

          <h2 className="text-2xl font-bold text-primary-600">Cuánto tarda en notarse</h2>
          <p>La parte local suele moverse primero. Como referencia, no como garantía, los primeros efectos de una ficha de Google Business Profile bien optimizada suelen verse en 1 a 2 meses. El posicionamiento orgánico de la web es más lento: primeros resultados entre 3 y 6 meses y consolidación entre 6 y 12, según la competencia de la zona y el punto de partida. Trabajar ambos en paralelo permite ganar visibilidad a corto plazo y construir una base sólida a medio plazo. No prometemos posiciones ni un número de citas.</p>

          <p className="text-sm text-gray-500">
            Ver también: <Link href="/seo-local-empresas-servicios/" className="text-accent-500 hover:underline">SEO local para empresas de servicios</Link> · <Link href="/google-my-business-empresas-guia/" className="text-accent-500 hover:underline">Guía de Google Business Profile</Link>
          </p>

          <div className="mw-skin-cta text-white rounded-3xl p-8 my-2 text-center">
            <h2 className="text-2xl font-bold mb-3">Llena la agenda de tu clínica con pacientes de tu zona</h2>
            <p className="text-primary-200 mb-6">
              Trabajamos el SEO sanitario con sus reglas propias: autoridad médica, ficha de Google optimizada y páginas que convierten búsquedas en citas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contacto/" className="bg-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-accent-600 transition-colors">
                Solicitar diagnóstico para tu clínica
              </Link>
              <Link href="/google-business-profile/" className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors">
                Ver Google Business Profile
              </Link>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-primary-600">Preguntas frecuentes sobre SEO para clínicas</h2>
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
            Servicios relacionados: <Link href="/seo-local/" className="text-accent-500 hover:underline">SEO Local</Link> · <Link href="/google-business-profile/" className="text-accent-500 hover:underline">Google Business Profile</Link>
          </p>
        </div>

        <nav className="mt-12 pt-8 border-t border-gray-200">
          <Link href="/blog/" className="text-accent-500 hover:text-accent-600 font-medium text-sm">← Volver al blog</Link>
        </nav>
      </article>
      <RelatedArticles currentSlug="seo-para-clinicas-centros-salud-captar-pacientes-google" />
    </>
  );
}
