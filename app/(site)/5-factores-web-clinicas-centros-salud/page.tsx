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
  title: "Web para clínicas: 5 factores clave en 2026",
  description:
    "Publicidad sanitaria, datos de salud protegidos por el RGPD, cita online y ficha de Google: los 5 factores que deciden si la web de tu clínica capta pacientes.",
  alternates: alternatesFor("/5-factores-web-clinicas-centros-salud/") ?? { canonical: "https://www.mktweb360.com/5-factores-web-clinicas-centros-salud/" },
  openGraph: {
    title: "5 factores clave en la web de una clínica o centro de salud | Mkt Web 360",
    description: "Publicidad sanitaria regulada, RGPD, cita online y Google Business Profile: los 5 factores que determinan si tu web de clínica capta pacientes.",
    url: "https://www.mktweb360.com/5-factores-web-clinicas-centros-salud/",
    type: "article",
    images: [{ url: "/og-5-factores-web-clinicas-centros-salud.jpg", width: 1200, height: 630 }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "5 factores clave en la web de una clínica o centro de salud",
  description:
    "Los 5 factores que determinan si la web de una clínica capta pacientes: publicidad sanitaria regulada, protección de datos de salud, cita online, Google Business Profile y señales de confianza médica.",
  author: autorSchema(),
  publisher: { "@type": "Organization", "@id": "https://www.mktweb360.com/#organization", name: "Mkt Web 360 SLU", url: "https://www.mktweb360.com" },
  datePublished: "2026-09-04",
  dateModified: "2026-12-20",
  url: "https://www.mktweb360.com/5-factores-web-clinicas-centros-salud/",
  mainEntityOfPage: "https://www.mktweb360.com/5-factores-web-clinicas-centros-salud/",
  inLanguage: "es-ES",
  image: "https://www.mktweb360.com/og-5-factores-web-clinicas-centros-salud.jpg",
};

const FAQS = [
  {
    q: "¿Puedo prometer resultados o curaciones en la web de mi clínica?",
    a: "No es aconsejable. El artículo 4 del Real Decreto 1907/1996 prohíbe, entre otros supuestos, la publicidad que prometa seguridad de curación o que use como respaldo autorizaciones sanitarias o testimonios de profesionales, famosos o pacientes. Cómo se aplica a cada clínica autorizada tiene matices, así que lo prudente es un lenguaje descriptivo de los tratamientos y nunca promesas de resultado.",
  },
  {
    q: "¿Necesito autorización para anunciar mi centro en la web?",
    a: "El artículo 6 del Real Decreto 1907/1996 dice que la publicidad de los centros sanitarios debe ajustarse a su autorización sanitaria y que cualquier otra publicidad requiere autorización previa y expresa de la autoridad sanitaria. Las comunidades autónomas, que son las que autorizan los centros, pueden tener exigencias propias: confirma con la consejería de sanidad de tu comunidad qué debes comunicar o autorizar antes de publicar.",
  },
  {
    q: "¿Un formulario de contacto normal es suficiente para pedir cita?",
    a: "Si el formulario recoge datos de salud (motivo de consulta, síntomas, historial), trata una categoría especial de datos del artículo 9 del RGPD. En un formulario público lo defendible es pedir consentimiento explícito de forma separada, enviar los datos por conexión cifrada, incluir en la política de privacidad la información específica sobre datos de salud y pedir los mínimos datos clínicos posibles.",
  },
  {
    q: "¿Merece la pena invertir en la ficha de Google Business Profile si ya tengo web?",
    a: "Para búsquedas locales, sí: Google suele mostrar sobre los resultados orgánicos un bloque con mapa y fichas de negocio, así que ficha y web deben trabajar juntas, con los mismos datos de nombre, dirección y horario. No hay una cifra general de cuánto pesa cada una: depende de la especialidad y de la competencia en tu zona.",
  },
  {
    q: "¿Cuánto tarda en notarse el trabajo hecho en la web de una clínica?",
    a: "Como orientación, sin garantía: la parte local (ficha de Google bien optimizada) puede mostrar cambios en 1-2 meses, y el posicionamiento orgánico de la web suele dar primeros resultados entre 3 y 6 meses, con consolidación entre 6 y 12. Depende de la competencia y del punto de partida.",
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

export default function FactoresWebClinicasPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <article className="mw-article max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs crumbs={[{ label: "Inicio", href: "/" }, { label: "Blog", href: "/blog/" }, { label: "5 factores clave en la web de una clínica" }]} />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary-100 text-primary-700 text-xs font-medium px-2.5 py-0.5 rounded-full">Diseño Web · Clínicas y Salud</span>
            <time className="text-sm text-gray-400" dateTime="2026-09-04">4 de septiembre de 2026</time>
            <AuthorByline />
          </div>
          <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
            5 factores clave a tener en cuenta en la web de una clínica o centro de salud
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            La web de una clínica no es una web más: opera bajo publicidad sanitaria regulada y maneja datos de salud, una categoría especial protegida por el RGPD. Estos son los cinco factores que hay que resolver antes de diseñarla, no después.
          </p>
          <div className="mt-6 bg-gray-50 border-l-4 border-accent-500 rounded-r-xl p-5">
            <p className="font-semibold text-primary-700 mb-2">En resumen: los 5 factores clave</p>
            <ol className="list-decimal pl-5 space-y-1 text-gray-700">
              <li>Publicidad sanitaria: lo que puedes decir y lo que no</li>
              <li>Datos de salud: una categoría especial del RGPD</li>
              <li>Reserva de cita online sin fricción</li>
              <li>Google Business Profile integrado con la estrategia web</li>
              <li>Señales de confianza médica (E-E-A-T)</li>
            </ol>
          </div>
          <Image
            src="/og-5-factores-web-clinicas-centros-salud.jpg"
            alt="5 factores clave en la web de una clínica o centro de salud"
            width={1200}
            height={630}
            className="w-full rounded-2xl mt-6"
            priority
          />
        </header>

        <div className="text-gray-700 space-y-6 leading-relaxed">
          <p>
            Una clínica dental, un centro de fisioterapia o una consulta de psicología no pueden tratar su web como la de cualquier negocio. Hay dos capas normativas que condicionan cada decisión de diseño y de contenido: la publicidad sanitaria (con el Real Decreto 1907/1996 como norma estatal de referencia) y el tratamiento de datos de salud, que el RGPD clasifica como categoría especial con requisitos reforzados. Ignorarlas no solo es un riesgo legal — también es la diferencia entre una web que transmite autoridad médica y una que parece cualquier landing genérica.
          </p>
          <p>
            A partir de ahí, hay tres factores más, de negocio, que influyen en que esa web capte pacientes o se quede en una tarjeta de presentación. Estos son los cinco que conviene tener resueltos.
          </p>

          <DemoPreviewBanner demo={DEMO_BY_ID.clinica} />

          <h2 className="text-2xl font-bold text-primary-600">1. Publicidad sanitaria: lo que puedes decir y lo que no</h2>
          <p>
            El Real Decreto 1907/1996 regula la publicidad y promoción comercial de productos, actividades o servicios con pretendida finalidad sanitaria. Su artículo 4 prohíbe, entre otros supuestos, la publicidad que prometa seguridad de curación, que se apoye en autorizaciones sanitarias o que use como respaldo el testimonio de profesionales sanitarios, personajes conocidos o pacientes, reales o supuestos. Su artículo 6 añade que la publicidad de los centros sanitarios debe ajustarse a lo que figura en su autorización sanitaria y que cualquier otra publicidad del centro requiere autorización previa y expresa de la autoridad sanitaria. Sobre cómo se aplica ese artículo 4 a una clínica ya autorizada hay matices —y las comunidades autónomas, que autorizan los centros, pueden añadir exigencias propias—, así que una pauta prudente es no prometer resultados, no usar testimonios clínicos de pacientes como reclamo y confirmar con la consejería de sanidad de tu comunidad qué debe autorizarse antes de publicarlo. En la práctica, redacta cada página de servicio en términos descriptivos —qué es el tratamiento, para quién está indicado, cómo se realiza— y evita el lenguaje de resultado garantizado («elimina el dolor para siempre», «resultados garantizados»). No es asesoramiento jurídico: ante la duda, consulta con tu colegio profesional o un abogado sanitario.
          </p>

          <h2 className="text-2xl font-bold text-primary-600">2. Datos de salud: una categoría especial del RGPD</h2>
          <p>
            En cuanto un formulario de contacto o de cita pide el motivo de la consulta, un síntoma o cualquier dato de salud, deja de ser un formulario cualquiera: el artículo 9 del RGPD prohíbe como regla general tratar datos de salud y solo lo permite si se da una de las excepciones de su apartado 2. Las dos que interesan aquí son el consentimiento explícito del interesado (letra a) y el tratamiento necesario para la asistencia sanitaria cuando lo realiza un profesional sujeto a secreto profesional o bajo su responsabilidad (letra h), según resume la AEPD. En un formulario público, previo a la relación asistencial, lo más defendible es pedir el consentimiento de forma inequívoca y separada del resto de casillas, enviar los datos por una conexión cifrada (el artículo 32 del RGPD cita el cifrado como una de las medidas de seguridad posibles) e incluir en la política de privacidad la información específica sobre datos de salud, no la genérica de una tienda online. Cuantos menos datos clínicos pida el formulario —limitándose al motivo de contacto general y dejando el detalle para la consulta— menor es el riesgo y la fricción para el paciente.
          </p>

          <div className="bg-primary-50 rounded-xl p-6 border border-primary-100">
            <p className="font-semibold text-primary-700 mb-2">¿Tu web de clínica cumple con publicidad sanitaria y RGPD de datos de salud?</p>
            <p className="text-gray-600 text-sm mb-4">Revisamos tu web, tu formulario de cita y tu ficha de Google, y te decimos exactamente qué falta para captar pacientes sin riesgo legal.</p>
            <Link href="/auditoria-digital/" className="inline-block bg-accent-500 text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-accent-600 transition-colors">
              Solicitar revisión gratuita
            </Link>
          </div>

          <h2 className="text-2xl font-bold text-primary-600">3. Reserva de cita online sin fricción</h2>
          <p>
            Cada llamada que un paciente tiene que hacer para pedir cita es una oportunidad de que elija a otra clínica, especialmente fuera del horario de atención telefónica. Un sistema de reserva online integrado en la propia web —sincronizado con la agenda real del centro, no un formulario que genera un email que alguien revisa al día siguiente— facilita que el paciente pida cita cuando le va bien y evita idas y venidas de llamadas. No damos cifras de mejora porque dependen de cada centro: lo razonable es medir las solicitudes de cita antes y después. La clave de diseño es que el botón de «pedir cita» esté visible en todo momento, no escondido al final de una página de servicio. Si el sistema de reserva es de un tercero, ese proveedor trata datos de salud por cuenta de la clínica y debe constar como encargado del tratamiento en tu política de privacidad.
          </p>

          <h2 className="text-2xl font-bold text-primary-600">4. Google Business Profile integrado con la estrategia web</h2>
          <p>
            En las búsquedas locales («fisioterapeuta cerca de mí»), Google suele mostrar sobre los resultados orgánicos un bloque con mapa y varias fichas de negocio. Por eso, para una clínica la ficha de Google es una vía de captación local que compite con la propia web, no un añadido. Eso no hace prescindible la web; la hace complementaria. La web necesita una página propia por cada especialidad (odontología, fisioterapia, psicología, cada una con su propia URL) en lugar de una única página de «servicios» genérica, porque así es como busca el paciente y porque permite enlazar cada servicio con su categoría en Google Business Profile. Web y ficha de Google deben decir siempre lo mismo: mismo nombre, mismo horario, misma dirección.
          </p>

          <OfferBannerWebSeo />

          <h2 className="text-2xl font-bold text-primary-600">5. Señales de confianza médica (E-E-A-T)</h2>
          <p>
            Google define como YMYL («Your Money or Your Life») los temas que pueden afectar de forma significativa a la salud, la estabilidad financiera, la seguridad o el bienestar de las personas. Según su documentación para creadores, E-E-A-T (experiencia, pericia, autoridad y fiabilidad) no es un factor de posicionamiento en sí mismo, sino un marco que describe lo que sus sistemas intentan identificar, y en los temas YMYL esos sistemas dan más peso al contenido ligado a esas señales; la fiabilidad es la más importante de las cuatro. En la práctica esto se traduce en mostrar con claridad quién escribe y quién trata al paciente: biografías reales del equipo con titulación y número de colegiación, contenido de blog redactado con criterio clínico —nunca copiado de otra web— que responda a dudas reales, y datos de contacto y de la autorización del centro visibles. Las reseñas de pacientes, además, conviene gestionarlas en Google con respuestas cuidadosas que no revelen datos de salud del paciente, y ser prudente con su uso como reclamo en la web (ver el factor 1). Una clínica que muestra quién trata al paciente y con qué formación transmite más confianza que una que solo enseña instalaciones.
          </p>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center py-2">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold text-primary-600 mb-3">Tu web trabaja aunque tú no puedas atender</h2>
              <p className="text-gray-700 leading-relaxed">
                Mientras atiendes a un paciente, revisas historiales o cierras la consulta al final del día, tu web sigue abierta. Alguien que busca fisioterapeuta a las 23:00 o un domingo por la mañana encuentra tu ficha, lee tus especialidades y puede dejar su solicitud de cita sin que tú tengas que estar disponible en ese momento. Esa es la diferencia entre una web que solo existe y una que recoge solicitudes mientras tú trabajas en otra cosa.
              </p>
            </div>
            <div className="md:col-span-1">
              <Image
                src="/imagen-web-trabaja-para-el-autonomo.webp"
                alt="Diagrama de un ciclo de 24 horas mostrando cómo la web de una clínica sigue captando pacientes mientras el profesional está ocupado o fuera de horario"
                width={760}
                height={1131}
                className="w-full h-auto rounded-2xl"
              />
            </div>
          </section>

          <p className="text-sm text-gray-500">
            Ver también: <Link href="/seo-para-clinicas-centros-salud-captar-pacientes-google/" className="text-accent-500 hover:underline">SEO para clínicas y centros de salud</Link> · <Link href="/diseno-web-para-clinicas/" className="text-accent-500 hover:underline">Diseño web para clínicas</Link> · <Link href="/google-my-business-empresas-guia/" className="text-accent-500 hover:underline">Guía de Google Business Profile</Link>
          </p>

          <div className="mw-skin-cta text-white rounded-3xl p-8 my-2 text-center">
            <h2 className="text-2xl font-bold mb-3">¿Tu clínica necesita una web que cumpla y que capte pacientes?</h2>
            <p className="text-primary-200 mb-6">
              Diseñamos webs de clínicas y centros de salud con publicidad sanitaria correcta, formularios seguros para datos de salud y cita online integrada.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contacto/" className="bg-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-accent-600 transition-colors">
                Hablar con un especialista
              </Link>
              <Link href="/diseno-web-para-clinicas/" className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors">
                Ver diseño web para clínicas
              </Link>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-primary-600">Preguntas frecuentes sobre la web de una clínica</h2>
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


          <section aria-labelledby="fuentes-clinicas" className="pt-2">
            <h2 id="fuentes-clinicas" className="text-xl font-bold text-primary-600 mb-2">Fuentes consultadas</h2>
            <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
              <li><a href="https://www.boe.es/eli/es/rd/1996/08/02/1907" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">BOE — Real Decreto 1907/1996, sobre publicidad y promoción comercial de productos, actividades o servicios con pretendida finalidad sanitaria</a> (artículos 4 y 6).</li>
              <li><a href="https://gdpr-text.com/es/read/article-9" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Reglamento (UE) 2016/679 (RGPD), artículo 9: tratamiento de categorías especiales de datos</a>.</li>
              <li><a href="https://www.aepd.es/preguntas-frecuentes/2-tus-obligaciones-como-responsable-del-tratamiento/5-bases-legitimadoras-del-tratamiento/FAQ-0215-cuales-son-las-bases-de-legitimacion-para-el-tratamiento-de-las-categorias-especiales-de-datos" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">AEPD — Bases de legitimación para el tratamiento de las categorías especiales de datos</a>.</li>
              <li><a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=es" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Google Search Central — Crear contenido útil, fiable y centrado en las personas</a> (E-E-A-T y temas YMYL).</li>
            </ul>
            <p className="text-xs text-gray-500 mt-2">Contenido informativo, no asesoramiento jurídico. Última revisión de fuentes: 20 de diciembre de 2026.</p>
          </section>

          <p className="text-sm text-gray-500 pt-4">
            Servicios relacionados: <Link href="/diseno-web-para-clinicas/" className="text-accent-500 hover:underline">Diseño Web para Clínicas</Link> · <Link href="/seo-local/" className="text-accent-500 hover:underline">SEO Local</Link>
          </p>
        </div>

        <nav className="mt-12 pt-8 border-t border-gray-200">
          <Link href="/blog/" className="text-accent-500 hover:text-accent-600 font-medium text-sm">← Volver al blog</Link>
        </nav>
      </article>
      <RelatedArticles currentSlug="5-factores-web-clinicas-centros-salud" />
    </>
  );
}
