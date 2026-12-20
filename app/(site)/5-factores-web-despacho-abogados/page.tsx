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
  title: "Web para abogados: 5 factores clave en 2026",
  description:
    "Colegiación visible, confidencialidad, áreas de práctica y prueba social sin romper la deontología: los 5 factores de la web de un despacho que capta casos.",
  alternates: alternatesFor("/5-factores-web-despacho-abogados/") ?? { canonical: "https://www.mktweb360.com/5-factores-web-despacho-abogados/" },
  openGraph: {
    title: "5 factores clave en la web de un despacho de abogados | Mkt Web 360",
    description: "Colegiación visible, confidencialidad, arquitectura por área de práctica y prueba social sin infringir la deontología.",
    url: "https://www.mktweb360.com/5-factores-web-despacho-abogados/",
    type: "article",
    images: [{ url: "/og-5-factores-web-despacho-abogados.jpg", width: 1200, height: 630 }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "5 factores clave en la web de un despacho de abogados",
  description:
    "Los 5 factores que definen si la web de un despacho de abogados capta casos: identificación colegial obligatoria, confidencialidad del cliente, arquitectura por área de práctica, prueba social dentro de la deontología y captación con intención inmediata.",
  author: autorSchema(),
  publisher: { "@type": "Organization", "@id": "https://www.mktweb360.com/#organization", name: "Mkt Web 360 SLU", url: "https://www.mktweb360.com" },
  datePublished: "2026-09-04",
  dateModified: "2026-12-20",
  url: "https://www.mktweb360.com/5-factores-web-despacho-abogados/",
  mainEntityOfPage: "https://www.mktweb360.com/5-factores-web-despacho-abogados/",
  inLanguage: "es-ES",
  image: "https://www.mktweb360.com/og-5-factores-web-despacho-abogados.jpg",
};

const FAQS = [
  {
    q: "¿Es obligatorio mostrar el número de colegiado en la web del despacho?",
    a: "Sí, por la LSSI: el artículo 10 obliga a quien ejerce una profesión regulada a mostrar en su web los datos del Colegio profesional y su número de colegiado, además del título y las normas profesionales aplicables. El Código Deontológico de la Abogacía (art. 6.3) añade que la publicidad debe indicar el Colegio al que se pertenece.",
  },
  {
    q: "¿Puedo publicar testimonios o casos de éxito de clientes?",
    a: "Con cautela. El Estatuto General de la Abogacía (art. 20.2) prohíbe revelar hechos amparados por el secreto profesional, referirse a clientes sin su autorización y prometer resultados que no dependan exclusivamente del abogado. Lo prudente es publicar un caso o un cliente solo con su autorización expresa y por escrito, y consultar con tu Colegio ante cualquier duda.",
  },
  {
    q: "¿Debo pedir detalles del caso en el formulario de contacto de la web?",
    a: "No es recomendable. Un formulario público no es un canal con garantías equivalentes a una consulta. Lo prudente es pedir solo datos de contacto y una descripción muy general del motivo de consulta, y reservar el detalle del caso para la primera llamada o reunión, donde aplica el secreto profesional.",
  },
  {
    q: "¿Por qué necesito una página distinta por cada área de práctica?",
    a: "Porque quien busca abogado suele buscar por el problema concreto («abogado despido improcedente», «abogado herencias sin testamento») y no por «servicios legales». Cada área de práctica responde a búsquedas con intención distinta y se posiciona mejor con su propia página, su propio contenido y un formulario adaptado.",
  },
  {
    q: "¿Cuánto tarda un despacho en empezar a recibir consultas desde la web?",
    a: "Como orientación, sin garantía: la parte local (ficha de Google bien optimizada) puede mostrar cambios en 1-2 meses, y el posicionamiento orgánico por área de práctica suele dar primeros resultados entre 3 y 6 meses, con consolidación entre 6 y 12, según la competencia de cada especialidad y zona.",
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

export default function FactoresWebAbogadosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <article className="mw-article max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs crumbs={[{ label: "Inicio", href: "/" }, { label: "Blog", href: "/blog/" }, { label: "5 factores clave en la web de un despacho de abogados" }]} />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary-100 text-primary-700 text-xs font-medium px-2.5 py-0.5 rounded-full">Diseño Web · Despachos de Abogados</span>
            <time className="text-sm text-gray-400" dateTime="2026-09-04">4 de septiembre de 2026</time>
            <AuthorByline />
          </div>
          <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
            5 factores clave a tener en cuenta en la web de un despacho de abogados
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            La web de un despacho compite con dos exigencias a la vez: las normas profesionales de la Abogacía (el Estatuto General y el Código Deontológico), que limitan qué y cómo se puede comunicar, y un cliente que busca de forma muy específica y necesita confiar antes de llamar. Estos son los cinco factores que resuelven ambas cosas.
          </p>
          <div className="mt-6 bg-gray-50 border-l-4 border-accent-500 rounded-r-xl p-5">
            <p className="font-semibold text-primary-700 mb-2">En resumen: los 5 factores clave</p>
            <ol className="list-decimal pl-5 space-y-1 text-gray-700">
              <li>Identificación colegial obligatoria</li>
              <li>Confidencialidad desde el primer formulario</li>
              <li>Arquitectura por área de práctica, no un listado genérico</li>
              <li>Prueba social dentro de los límites deontológicos</li>
              <li>Captación con intención inmediata</li>
            </ol>
          </div>
          <Image
            src="/og-5-factores-web-despacho-abogados.jpg"
            alt="5 factores clave en la web de un despacho de abogados"
            width={1200}
            height={630}
            className="w-full rounded-2xl mt-6"
            priority
          />
        </header>

        <div className="text-gray-700 space-y-6 leading-relaxed">
          <p>
            Un despacho de abogados no vende un producto: vende confianza en un momento en el que el cliente casi siempre está preocupado — un despido, una herencia, un desahucio, una demanda. La web tiene que transmitir esa confianza dentro de un marco concreto: la publicidad de la abogacía es libre, pero con los límites del Estatuto General de la Abogacía Española (Real Decreto 135/2021, arts. 19 y 20) y del Código Deontológico.
          </p>
          <p>
            A partir de ahí, hay factores de arquitectura y de captación que determinan si esa confianza se traduce en una llamada o en una pestaña cerrada. Estos son los cinco que más pesan.
          </p>

          <DemoPreviewBanner demo={DEMO_BY_ID.abogados} />

          <h2 className="text-2xl font-bold text-primary-600">1. Identificación colegial obligatoria</h2>
          <p>
            Aquí conviene separar dos obligaciones. La primera es legal: el artículo 10 de la LSSI obliga a quien ejerce una profesión regulada a mostrar en su web, de forma permanente, fácil, directa y gratuita, su nombre o denominación, domicilio, correo electrónico y NIF, los datos del Colegio profesional y el número de colegiado, el título académico y las normas profesionales aplicables. La segunda es deontológica: según el Código Deontológico de la Abogacía (2019, art. 6.3), la publicidad debe indicar el Colegio al que se pertenece. No es un trámite menor de pie de página: para un cliente que está comparando despachos, ver esta información visible y completa es una de las primeras señales de que está ante un profesional serio. Si el despacho menciona especialidades, estas deben basarse en títulos, cursos de especialización homologados o práctica profesional que las avale (Estatuto, art. 20.3).
          </p>

          <h2 className="text-2xl font-bold text-primary-600">2. Confidencialidad desde el primer formulario</h2>
          <p>
            Un formulario de contacto público no es un canal con garantías equivalentes a una consulta, y pedir en él detalles concretos del caso —nombres de la otra parte, cifras, documentación— expone información sensible sin necesidad. Además, tanto el Estatuto (art. 20.2.a) como el Código prohíben que la publicidad revele, directa o indirectamente, hechos amparados por el secreto profesional. El diseño prudente limita el formulario a datos de contacto y un motivo de consulta muy general («derecho laboral», «herencias») y traslada el detalle real del caso a la llamada o la reunión. Esto además reduce la fricción del formulario, que es más corto y rápido de rellenar. Como todo formulario, necesita su primera capa informativa de protección de datos (RGPD) y, si se quieren enviar comunicaciones comerciales, una casilla separada.
          </p>

          <div className="bg-primary-50 rounded-xl p-6 border border-primary-100">
            <p className="font-semibold text-primary-700 mb-2">¿La web de tu despacho cumple con el Código Deontológico y capta consultas?</p>
            <p className="text-gray-600 text-sm mb-4">Revisamos tu web, tu formulario de contacto y tu estructura por áreas de práctica, y te decimos qué falta para captar más casos sin riesgo deontológico.</p>
            <Link href="/auditoria-digital/" className="inline-block bg-accent-500 text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-accent-600 transition-colors">
              Solicitar revisión gratuita
            </Link>
          </div>

          <h2 className="text-2xl font-bold text-primary-600">3. Arquitectura por área de práctica, no un listado genérico</h2>
          <p>
            Quien busca un abogado suele hacerlo por el problema concreto, no por «servicios legales»: «abogado despido improcedente» o «abogado herencias sin testamento» son ejemplos de búsquedas con intención distinta. Cada área de práctica —laboral, herencias, penal, mercantil, familia— responde a búsquedas distintas y a un cliente en un momento vital distinto. Una sola página que resume las «áreas de práctica» en tres párrafos tiene difícil responder a todas esas intenciones; una página propia y bien desarrollada por cada especialidad, con su propia URL, su propio contenido y un formulario adaptado a esa situación, tiene más opciones de posicionar y de convertir. No damos cifras de pérdida de búsquedas porque no tenemos un dato propio: se comprueba en Search Console.
          </p>

          <OfferBannerWebSeo />

          <h2 className="text-2xl font-bold text-primary-600">4. Prueba social dentro de los límites deontológicos</h2>
          <p>
            La publicidad de la abogacía es libre, con límites. El Estatuto General (art. 20.2) prohíbe, entre otras cosas, revelar hechos amparados por el secreto profesional, incitar al pleito o conflicto, ofrecer servicios a víctimas de accidentes o catástrofes durante los 45 días siguientes al hecho salvo que la víctima lo pida expresamente, prometer resultados que no dependan exclusivamente del abogado y referirse a clientes sin su autorización. Esto no significa renunciar a la prueba social, sino construirla bien: solo hablar de un cliente o de un caso con su autorización (el Código la exige por escrito), reseñas reales del despacho gestionadas de forma activa y biografías del equipo con su formación y especialización. Los plazos y matices los fija cada Colegio, así que ante la duda se consulta con el Colegio de adscripción.
          </p>

          <h2 className="text-2xl font-bold text-primary-600">5. Captación con intención inmediata</h2>
          <p>
            Quien llega a la web de un despacho suele estar en una situación que quiere resolver pronto. El diseño puede reflejarlo: teléfono visible en todo momento (no solo en la página de contacto), un formulario corto de «primera consulta» y un mensaje claro sobre qué esperar del primer contacto —si es gratuito, cuánto tarda la respuesta, qué información traer—. Cuanta más incertidumbre elimine la web sobre ese primer paso, más probable es que la consulta se convierta en una llamada; conviene medirlo (llamadas y formularios) en lugar de darlo por hecho. Ojo con ofrecer «primera consulta gratuita» si no lo es del todo: el Código prohíbe presentar como gratuitos servicios que no lo son.
          </p>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center py-2">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold text-primary-600 mb-3">Tu web trabaja aunque tú no puedas atender</h2>
              <p className="text-gray-700 leading-relaxed">
                Mientras estás en un juicio, en una reunión con un cliente o has cerrado el despacho por el fin de semana, tu web sigue abierta. Alguien que necesita un abogado de despidos un domingo por la noche encuentra tu web, entiende en qué te especializas, ve tu identificación colegial y rellena el formulario de primera consulta — sin que tú tengas que estar disponible en ese momento. Esa es la diferencia entre una web que solo existe y una que capta casos mientras tú trabajas en otra cosa.
              </p>
            </div>
            <div className="md:col-span-1">
              <Image
                src="/imagen-web-trabaja-para-el-autonomo.webp"
                alt="Diagrama de un ciclo de 24 horas mostrando cómo la web de un despacho de abogados sigue captando consultas mientras el abogado está ocupado o fuera de horario"
                width={760}
                height={1131}
                className="w-full h-auto rounded-2xl"
              />
            </div>
          </section>

          <p className="text-sm text-gray-500">
            Ver también: <Link href="/diseno-de-paginas-web/paginas-corporativas/" className="text-accent-500 hover:underline">Páginas web corporativas</Link> · <Link href="/seo-local-empresas-servicios/" className="text-accent-500 hover:underline">SEO local para empresas de servicios</Link>
          </p>

          <div className="mw-skin-cta text-white rounded-3xl p-8 my-2 text-center">
            <h2 className="text-2xl font-bold mb-3">¿Tu despacho necesita una web que cumpla y que capte casos?</h2>
            <p className="text-primary-200 mb-6">
              Diseñamos webs de despachos de abogados con identificación colegial correcta, arquitectura por área de práctica y captación pensada para el primer contacto.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contacto/" className="bg-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-accent-600 transition-colors">
                Hablar con un especialista
              </Link>
              <Link href="/diseno-de-paginas-web/paginas-corporativas/" className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors">
                Ver páginas corporativas
              </Link>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-primary-600">Preguntas frecuentes sobre la web de un despacho de abogados</h2>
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


          <section aria-labelledby="fuentes-abogados" className="pt-2">
            <h2 id="fuentes-abogados" className="text-xl font-bold text-primary-600 mb-2">Fuentes consultadas</h2>
            <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
              <li><a href="https://www.boe.es/eli/es/rd/2021/03/02/135" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">BOE — Real Decreto 135/2021, por el que se aprueba el Estatuto General de la Abogacía Española</a> (arts. 19 y 20, publicidad).</li>
              <li><a href="https://www.abogacia.es/publicaciones/estatuto-general-de-la-abogacia/novedades-en-la-regulacion-de-la-actividad-publicitaria-de-la-abogacia-introducidas-por-el-nuevo-estatuto-general-de-la-abogacia/" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Consejo General de la Abogacía — Novedades en la regulación de la actividad publicitaria introducidas por el nuevo Estatuto</a>.</li>
              <li><a href="https://www.abogacia.es/publicaciones/blogs/blog-comunicacion-y-marketing-juridicos/las-buenas-practicas-en-el-marketing-legal-xvii-las-nuevas-obligaciones-deontologicas/" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Consejo General de la Abogacía — Las nuevas obligaciones deontológicas (Código Deontológico 2019, art. 6 y 7)</a>.</li>
              <li><a href="https://www.boe.es/eli/es/l/2002/07/11/34/con" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">BOE — Ley 34/2002 (LSSI), artículo 10: información general</a>.</li>
            </ul>
            <p className="text-xs text-gray-500 mt-2">Contenido informativo, no asesoramiento jurídico; las normas de publicidad las interpreta y aplica cada Colegio de Abogados. Última revisión de fuentes: 20 de diciembre de 2026.</p>
          </section>

          <p className="text-sm text-gray-500 pt-4">
            Servicios relacionados: <Link href="/diseno-de-paginas-web/paginas-corporativas/" className="text-accent-500 hover:underline">Páginas Web Corporativas</Link> · <Link href="/seo-local/" className="text-accent-500 hover:underline">SEO Local</Link>
          </p>
        </div>

        <nav className="mt-12 pt-8 border-t border-gray-200">
          <Link href="/blog/" className="text-accent-500 hover:text-accent-600 font-medium text-sm">← Volver al blog</Link>
        </nav>
      </article>
      <RelatedArticles currentSlug="5-factores-web-despacho-abogados" />
    </>
  );
}
