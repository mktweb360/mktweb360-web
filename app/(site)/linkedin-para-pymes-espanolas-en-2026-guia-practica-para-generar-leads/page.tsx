import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedArticles } from "@/components/RelatedArticles";
import { BlogBanner } from "@/components/BlogBanner";
import { alternatesFor } from "@/lib/i18n/routes";
import { AuthorByline } from "@/components/AuthorByline";
import { autorSchema } from "@/lib/autor";

export const metadata: Metadata = {
  title: "LinkedIn para pymes: cómo generar leads",
  description:
    "Cómo usar LinkedIn en 2026 si eres una pyme: qué dice el estudio de Metricool sobre formatos, perfiles personales y contenido de empleados, y cómo hacer social selling.",
  alternates: alternatesFor("/linkedin-para-pymes-espanolas-en-2026-guia-practica-para-generar-leads/") ?? { canonical: "https://www.mktweb360.com/linkedin-para-pymes-espanolas-en-2026-guia-practica-para-generar-leads/" },
  openGraph: {
    title: "LinkedIn para pymes españolas en 2026: guía práctica para generar leads | Mkt Web 360",
    description: "Qué muestra el estudio de LinkedIn 2026 de Metricool (673.658 publicaciones) para las pymes: perfiles personales, carruseles, vídeo, Employee Generated Content y social selling.",
    url: "https://www.mktweb360.com/linkedin-para-pymes-espanolas-en-2026-guia-practica-para-generar-leads/",
    type: "article",
    images: [{ url: "https://www.mktweb360.com/og-smm.jpg", width: 1200, height: 630 }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "LinkedIn para pymes españolas en 2026: guía práctica para generar leads",
  description: "Qué muestra el estudio de LinkedIn 2026 de Metricool (673.658 publicaciones) para las pymes: perfiles personales, carruseles, vídeo, Employee Generated Content y social selling.",
  author: autorSchema(),
  publisher: { "@type": "Organization", "@id": "https://www.mktweb360.com/#organization", name: "Mkt Web 360 SLU", url: "https://www.mktweb360.com" },
  datePublished: "2026-07-07",
  dateModified: "2026-12-18",
  image: "https://www.mktweb360.com/og-smm.jpg",
  url: "https://www.mktweb360.com/linkedin-para-pymes-espanolas-en-2026-guia-practica-para-generar-leads/",
  mainEntityOfPage: "https://www.mktweb360.com/linkedin-para-pymes-espanolas-en-2026-guia-practica-para-generar-leads/",
  inLanguage: "es-ES",
};

const FAQS = [
  {
    q: "¿Cuánto cuesta anunciarse en LinkedIn para una pyme?",
    a: "Depende del público, del objetivo y de la competencia, por eso no damos una cifra fija: el presupuesto lo defines tú en Campaign Manager. Anunciarse en LinkedIn suele ser más caro por clic que en otras redes, así que solo compensa si un lead B2B vale lo suficiente. Para pymes con presupuesto limitado, la estrategia orgánica basada en contenido de empleados es el punto de partida; una prueba de pago se puede dimensionar tras un diagnóstico gratuito.",
  },
  {
    q: "¿Es mejor publicar desde el perfil personal o desde la página de empresa?",
    a: "En el estudio de LinkedIn 2026 de Metricool (673.658 publicaciones de 63.108 cuentas), los perfiles personales tuvieron una tasa de engagement media un 63 % superior a las páginas de empresa y generaron más comentarios, mientras que las páginas se compartieron más. Es un patrón observado, no una promesa de resultados. Enfoque razonable: mantener la página como escaparate y activar al fundador o equipo comercial como creadores de contenido.",
  },
  {
    q: "¿Con qué frecuencia debo publicar en LinkedIn?",
    a: "No hay una cifra ideal oficial. En el estudio de Metricool, los perfiles personales publicaron de media unas 3 veces por semana y las páginas de empresa unas 2,3, pero eso es lo que hacen las cuentas, no un óptimo demostrado. Elige un ritmo que puedas sostener durante meses: la constancia importa más que la frecuencia exacta.",
  },
  {
    q: "¿Funciona el vídeo en LinkedIn para pymes?",
    a: "Menos de lo que se suele creer. El estudio 2026 de Metricool concluye que la adopción del vídeo ha superado a su rendimiento: los carruseles y las publicaciones de varias imágenes rindieron mejor que las imágenes simples y el vídeo en la mayoría de métricas. El vídeo puede servir para mostrar a las personas y la experiencia, pero pruébalo frente a los carruseles en vez de dar por hecho que gana.",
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

export default function LinkedInPymesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <article className="mw-article max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs crumbs={[{ label: "Inicio", href: "/" }, { label: "Blog", href: "/blog/" }, { label: "LinkedIn para pymes españolas en 2026" }]} />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary-100 text-primary-700 text-xs font-medium px-2.5 py-0.5 rounded-full">Social Media · LinkedIn</span>
            <time className="text-sm text-gray-400" dateTime="2026-07-07">7 de julio de 2026</time>
            <AuthorByline />
          </div>
          <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
            LinkedIn para pymes en 2026: cómo generar leads sin gastar en publicidad
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            ¿Qué dicen los datos de LinkedIn en 2026 para una pyme? Repasamos el estudio de Metricool (673.658 publicaciones): qué formatos rinden más, cómo se comparan los perfiles personales con las páginas de empresa y cómo el contenido de empleados y el social selling pueden ayudar a <Link href="/como-generar-leads-calidad-pyme/" className="text-accent-500 hover:underline">generar leads de calidad</Link> sin depender de la publicidad.
          </p>
        </header>

        <div className="text-gray-700 space-y-6 leading-relaxed">
          <p>
            Muchas pymes siguen viendo LinkedIn como una simple base de datos de currículums. Es un error caro. Para negocios que venden a empresas, LinkedIn puede generar consultas cualificadas sin gasto en anuncios, aunque los resultados dependen de la constancia y de lo que publiques. La clave está en entender qué muestran los datos hoy.
          </p>

          <h2 className="text-2xl font-bold text-primary-600">El nuevo LinkedIn de 2026: qué ha cambiado</h2>
          <p>Los mejores datos recientes vienen del estudio de LinkedIn 2026 de Metricool, que analizó 673.658 publicaciones de 63.108 cuentas de todo el mundo, comparando enero–febrero de 2025 con enero–febrero de 2026. El engagement global subió casi un 14 %, pero los «me gusta», comentarios y compartidos por publicación bajaron, señal de interacciones menos visibles. Solo el 7 % de las páginas de empresa creció lo bastante para subir de tramo de seguidores: el alcance en LinkedIn hay que ganárselo.</p>
          <p>LinkedIn no publica cómo funciona su algoritmo, así que no afirmamos qué premia o penaliza; lo que sí muestran los datos es qué formatos rinden más. Para una pyme, la conclusión práctica es que no hace falta un gran presupuesto, hace falta contenido relevante y constante. Es la misma lógica que rige el resto de plataformas según los <Link href="/redes-sociales-para-empresas-2026-que-funciona-de-verdad-segun-los-datos/" className="text-accent-500 hover:underline">datos de redes sociales para empresas en 2026</Link>.</p>

          <h2 className="text-2xl font-bold text-primary-600">Por qué el perfil personal gana a la página de empresa</h2>
          <p>La página de empresa sigue siendo necesaria como escaparate, pero en el estudio los perfiles personales tuvieron una tasa de engagement media del 2,60 % frente al 1,60 % de las páginas de empresa, con impresiones por publicación similares. El estudio no explica por qué; una lectura plausible (interpretación nuestra) es que la gente conecta más con personas que con logotipos. Un matiz: las publicaciones con enlace obtuvieron más impresiones en páginas de empresa y menos en perfiles personales.</p>
          <p>Para una pyme esto tiene una implicación estratégica clara: hay que activar al fundador, a la persona que lidera el negocio o al equipo comercial como creadores de contenido. No se trata de convertirse en influencer, sino de compartir con criterio lo que ya se sabe del sector. Esa presencia personal es también el mejor complemento a una estrategia de <Link href="/marketing-de-contenidos/" className="text-accent-500 hover:underline">marketing de contenidos</Link>.</p>

          <h2 className="text-2xl font-bold text-primary-600">Los formatos que funcionan en 2026 con datos reales</h2>
          <p>En el estudio, los carruseles y las publicaciones de varias imágenes rindieron mejor que las imágenes simples y el vídeo en la mayoría de métricas clave, lo que hace del carrusel un buen formato para explicar procesos, compartir aprendizajes o desglosar un caso paso a paso. El vídeo fue el formato más usado en perfiles personales, pero rindió menos que carruseles, imágenes y multiimagen. Las encuestas fueron menos del 1 % de las publicaciones, pero lograron las mayores impresiones medias en páginas de empresa.</p>
          <p>La consecuencia práctica para una pyme: no hace falta una gran producción. Empieza por carruseles hechos con tu propio conocimiento y añade vídeos cortos solo donde ver a la persona aporte algo. Mide tus propios resultados antes de apostar por un formato.</p>

          <BlogBanner variant="default" />

          <h2 className="text-2xl font-bold text-primary-600">Employee Generated Content: dejar hablar al equipo</h2>
          <p>El Employee Generated Content (EGC), o contenido generado por los propios empleados, es un enfoque razonable a la vista de los datos del estudio sobre perfiles personales. Cuando varias personas del equipo comparten contenido relacionado con la empresa desde sus perfiles, la marca puede ampliar su alcance sin gasto publicitario; el resultado depende de la calidad y la constancia de lo que publiquen.</p>
          <p>Para una pyme, activar a tres o cuatro personas del equipo como creadores merece una prueba antes de pagar anuncios. La coordinación es sencilla: temas comunes, libertad de estilo y constancia. El objetivo es una presencia distribuida y auténtica que complemente a la página de empresa.</p>

          <h2 className="text-2xl font-bold text-primary-600">Social selling: cómo convertir LinkedIn en fuente de clientes</h2>
          <p>El social selling consiste en usar LinkedIn para construir relaciones que acaban en oportunidades comerciales, sin recurrir a los mensajes en frío de siempre. Se basa en aportar valor de forma constante para que, cuando el potencial cliente tenga la necesidad, tu negocio sea el primero que le venga a la mente.</p>
          <p>En la práctica: publicar contenido útil, comentar de forma genuina en las publicaciones de tu red y contactar solo cuando hay contexto real. Esta forma de vender encaja de manera natural dentro de una estrategia más amplia de <Link href="/smm-social-media-marketing/" className="text-accent-500 hover:underline">social media marketing</Link> orientada a resultados.</p>

          <h2 className="text-2xl font-bold text-primary-600">El error que destruye la estrategia de LinkedIn de muchas pymes</h2>
          <p>El error más común es la inconsistencia. Muchas pymes empiezan con energía, publican durante dos semanas y lo abandonan al no ver resultados inmediatos. LinkedIn es un canal de construcción a medio plazo: los resultados vienen de publicar de forma útil y sostenida, no de dos semanas de esfuerzo.</p>
          <p>El segundo error es convertir el perfil en un catálogo de autobombo. Por nuestra experiencia, en LinkedIn funciona enseñar, aportar y conversar, no solo anunciarse. La regla es sencilla: aportar valor la mayor parte del tiempo y vender de forma explícita solo de vez en cuando.</p>

          <h2 className="text-2xl font-bold text-primary-600">Fuentes</h2>
          <p>
            <a href="https://metricool.com/press-release-linkedin-study-2026/" className="text-accent-500 hover:underline" rel="noopener noreferrer" target="_blank">Metricool, 2026 LinkedIn Study (nota de prensa)</a>
            {" · "}
            <a href="https://metricool.com/linkedin-trends/" className="text-accent-500 hover:underline" rel="noopener noreferrer" target="_blank">Metricool, LinkedIn Trends 2026</a>
            . Muestra: 673.658 publicaciones de 63.108 cuentas; compara enero–febrero de 2025 con enero–febrero de 2026.
          </p>

          <div className="mw-skin-cta text-white rounded-3xl p-8 my-2 text-center">
            <h2 className="text-2xl font-bold mb-3">Convierte LinkedIn en un canal de clientes para tu pyme</h2>
            <p className="text-primary-200 mb-6">
              En Mkt Web 360 diseñamos y ejecutamos estrategias de LinkedIn y social media orientadas a generar leads reales, no solo seguidores.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contacto/" className="bg-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-accent-600 transition-colors">
                Hablar con un especialista
              </Link>
              <Link href="/smm-social-media-marketing/" className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors">
                Ver servicio de Social Media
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
      <RelatedArticles currentSlug="linkedin-para-pymes-espanolas-en-2026-guia-practica-para-generar-leads" />
    </>
  );
}
