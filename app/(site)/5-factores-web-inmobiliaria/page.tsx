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
  title: "Web para inmobiliarias: 5 factores clave",
  description:
    "Certificado energético, portales, velocidad con fotos pesadas, buscador de inmuebles y captación de leads: los 5 factores clave en la web de una inmobiliaria.",
  alternates: alternatesFor("/5-factores-web-inmobiliaria/") ?? { canonical: "https://www.mktweb360.com/5-factores-web-inmobiliaria/" },
  openGraph: {
    title: "5 factores clave en la web de una inmobiliaria | Mkt Web 360",
    description: "Certificado energético obligatorio, sindicación con portales, velocidad de carga y buscador de propiedades.",
    url: "https://www.mktweb360.com/5-factores-web-inmobiliaria/",
    type: "article",
    images: [{ url: "/og-5-factores-web-inmobiliaria.jpg", width: 1200, height: 630 }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "5 factores clave en la web de una inmobiliaria",
  description:
    "Los 5 factores que definen si la web de una inmobiliaria vende: certificado energético obligatorio en cada ficha, sindicación con portales, velocidad con fotografía pesada, buscador avanzado de propiedades y captación de leads cualificados por inmueble.",
  author: autorSchema(),
  publisher: { "@type": "Organization", "@id": "https://www.mktweb360.com/#organization", name: "Mkt Web 360 SLU", url: "https://www.mktweb360.com" },
  datePublished: "2026-09-04",
  dateModified: "2026-12-20",
  url: "https://www.mktweb360.com/5-factores-web-inmobiliaria/",
  mainEntityOfPage: "https://www.mktweb360.com/5-factores-web-inmobiliaria/",
  inLanguage: "es-ES",
  image: "https://www.mktweb360.com/og-5-factores-web-inmobiliaria.jpg",
};

const FAQS = [
  {
    q: "¿Es obligatorio mostrar el certificado energético en la ficha de cada inmueble?",
    a: "Según el Ministerio para la Transición Ecológica, para ofertar o publicitar un inmueble en venta o alquiler hace falta el certificado de eficiencia energética firmado por un técnico competente, y la publicidad —webs y portales incluidos— debe incluir la calificación energética (etiqueta de la A a la G). Conviene tener el certificado antes de anunciar el inmueble y mostrar la etiqueta de forma visible en el anuncio.",
  },
  {
    q: "¿Necesito cargar mis inmuebles a mano en Idealista o Fotocasa además de en mi web?",
    a: "No debería hacer falta. Lo eficiente es que tu web o tu software de gestión genere un feed de inmuebles que se sincronice con los portales, de forma que cada inmueble se dé de alta, se actualice o se retire una sola vez. Los formatos y condiciones los define cada portal, así que hay que confirmarlos con cada uno.",
  },
  {
    q: "¿Por qué las webs de inmobiliarias suelen ir lentas?",
    a: "Con frecuencia por las fotografías: una ficha puede llevar muchas imágenes en alta resolución sin optimizar. Con compresión, formatos modernos (WebP/AVIF) y carga diferida (lazy loading) se reduce ese peso. Google considera «bueno» un LCP de 2,5 segundos o menos en el percentil 75, y se puede medir en Search Console y PageSpeed Insights.",
  },
  {
    q: "¿Qué filtros no pueden faltar en el buscador de propiedades?",
    a: "Como mínimo: zona o localidad, tipo de operación (venta o alquiler), rango de precio, número de habitaciones y metros cuadrados. Son criterios habituales para empezar a filtrar; si faltan, es más fácil que el usuario abandone sin ver resultados. Puedes medirlo con analítica (uso de filtros y búsquedas sin resultados).",
  },
  {
    q: "¿Puedo usar en mi web fotos de un inmueble en las que aparecen personas u objetos personales del propietario?",
    a: "Es recomendable evitarlo salvo autorización expresa de las personas que aparecen: la imagen de una persona identificable es un dato personal (RGPD) y está protegida por la Ley Orgánica 1/1982 sobre el derecho a la propia imagen. Lo habitual es fotografiar sin presencia de personas o recurrir a virtual staging, indicando en el anuncio que la imagen está retocada o amueblada digitalmente.",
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

export default function FactoresWebInmobiliariaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <article className="mw-article max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs crumbs={[{ label: "Inicio", href: "/" }, { label: "Blog", href: "/blog/" }, { label: "5 factores clave en la web de una inmobiliaria" }]} />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary-100 text-primary-700 text-xs font-medium px-2.5 py-0.5 rounded-full">Diseño Web · Inmobiliarias</span>
            <time className="text-sm text-gray-400" dateTime="2026-09-04">4 de septiembre de 2026</time>
            <AuthorByline />
          </div>
          <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
            5 factores clave a tener en cuenta en la web de una inmobiliaria
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            La web de una inmobiliaria vive de la fotografía y del volumen de inmuebles, y ahí suelen aparecer los fallos habituales: peso de imagen sin optimizar, carga manual en cada portal y fichas sin la información obligatoria. Estos son los cinco factores que conviene tener resueltos.
          </p>
          <div className="mt-6 bg-gray-50 border-l-4 border-accent-500 rounded-r-xl p-5">
            <p className="font-semibold text-primary-700 mb-2">En resumen: los 5 factores clave</p>
            <ol className="list-decimal pl-5 space-y-1 text-gray-700">
              <li>Certificado de eficiencia energética en cada ficha</li>
              <li>Sindicación automática con los portales</li>
              <li>Velocidad de carga con fotografía pesada</li>
              <li>Buscador avanzado de propiedades</li>
              <li>Captación de leads cualificados por inmueble</li>
            </ol>
          </div>
          <Image
            src="/og-5-factores-web-inmobiliaria.jpg"
            alt="5 factores clave en la web de una inmobiliaria"
            width={1200}
            height={630}
            className="w-full rounded-2xl mt-6"
            priority
          />
        </header>

        <div className="text-gray-700 space-y-6 leading-relaxed">
          <p>
            Una inmobiliaria no vende una vivienda desde su web: la muestra, la compara y la filtra. El comprador o inquilino decide en gran medida antes de llamar, a partir de las fotos, el precio y los datos del inmueble que ve en pantalla. Eso convierte a la web en un catálogo vivo, no en una tarjeta de presentación, y le exige un nivel de rendimiento y de cumplimiento normativo que muchas webs del sector todavía no tienen resuelto.
          </p>

          <DemoPreviewBanner demo={DEMO_BY_ID.inmobiliaria} />

          <h2 className="text-2xl font-bold text-primary-600">1. Certificado de eficiencia energética en cada ficha</h2>
          <p>
            El Real Decreto 390/2021 regula la certificación de eficiencia energética de los edificios. Según el Ministerio para la Transición Ecológica, para ofertar o publicitar un inmueble en venta o alquiler hace falta el certificado firmado por un técnico competente, y la publicidad —agencias, webs, portales, catálogos o prensa— debe incluir la calificación energética. En la práctica, esto significa que la ficha de cada inmueble necesita un campo obligatorio y visible para la etiqueta (de la A a la G) y que el alta de un inmueble debería bloquear la publicación si ese dato falta. El Ministerio permite adaptar el tamaño de la etiqueta si se mantienen el formato, las proporciones y la legibilidad, y en portales basta con mostrar las escalas y los valores. No es un detalle estético: es un requisito legal que afecta tanto a particulares como a inmobiliarias. Las sanciones y los matices por comunidad autónoma no los hemos verificado aquí: consúltalos con tu comunidad.
          </p>

          <h2 className="text-2xl font-bold text-primary-600">2. Sindicación automática con los portales</h2>
          <p>
            Cargar cada inmueble a mano en la web y en cada portal (Idealista, Fotocasa, Habitaclia…) multiplica el trabajo y el riesgo de que un inmueble aparezca desactualizado en algún canal —vendido en la web pero disponible todavía en un portal—. La solución técnica habitual es que la web (o el software de gestión inmobiliaria) genere un feed de inmuebles que se sincronice con los portales: se da de alta, se actualiza de precio o se retira una sola vez y el cambio se replica en el resto. Los formatos y condiciones de integración los define cada portal y cambian con el tiempo, por lo que hay que confirmarlos con cada uno antes de diseñar la integración.
          </p>

          <div className="bg-primary-50 rounded-xl p-6 border border-primary-100">
            <p className="font-semibold text-primary-700 mb-2">¿Tu web inmobiliaria cumple con el certificado energético y sincroniza bien con los portales?</p>
            <p className="text-gray-600 text-sm mb-4">Revisamos tu web, tus fichas de inmueble y tu velocidad de carga, y te decimos exactamente qué está frenando la captación de leads.</p>
            <Link href="/auditoria-digital/" className="inline-block bg-accent-500 text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-accent-600 transition-colors">
              Solicitar revisión gratuita
            </Link>
          </div>

          <h2 className="text-2xl font-bold text-primary-600">3. Velocidad de carga con fotografía pesada</h2>
          <p>
            Una ficha de inmueble suele llevar muchas fotografías en alta resolución, y ese volumen de imagen sin optimizar es una causa muy frecuente de que las webs inmobiliarias vayan lentas. La solución no es reducir la calidad de las fotos —son el elemento que más vende— sino optimizar el formato (WebP o AVIF en lugar de JPG sin comprimir), servir tamaños distintos según el dispositivo y cargar de forma diferida (lazy loading) las que no se ven al entrar, cuidando que la primera imagen visible no se retrase. Como referencia objetiva, Google considera «bueno» un Largest Contentful Paint (LCP) de 2,5 segundos o menos, medido en el percentil 75 de las cargas; se puede comprobar en Search Console (Core Web Vitals) o con PageSpeed Insights.
          </p>

          <OfferBannerWebSeo />

          <h2 className="text-2xl font-bold text-primary-600">4. Buscador avanzado de propiedades</h2>
          <p>
            El buscador es la puerta de entrada al catálogo y conviene que ofrezca como mínimo los filtros con los que se suele empezar a decidir: zona o localidad, tipo de operación (venta o alquiler), rango de precio, número de habitaciones y metros cuadrados. Un buscador que obliga a abrir los inmuebles uno por uno para descubrir el precio, o que no permite combinar zona y presupuesto, aumenta el abandono. No tenemos un dato propio de cuánto: se puede medir en analítica (uso de filtros, búsquedas sin resultados). La experiencia de filtrado cumple, para una inmobiliaria, un papel parecido al del catálogo de producto en una tienda online.
          </p>

          <h2 className="text-2xl font-bold text-primary-600">5. Captación de leads cualificados por inmueble</h2>
          <p>
            Un formulario de «contacto» genérico al final de la web suele captar menos que uno específico en cada ficha de inmueble («Solicitar visita a este piso», con el inmueble ya identificado). Ese contexto reduce la fricción, mejora la calidad del lead —el comercial sabe qué inmueble interesa antes de descolgar el teléfono— y permite medir qué inmuebles generan más interés, información útil para ajustar precio o estrategia de venta. Para saber cuánto mejora en tu caso, mide las solicitudes por ficha antes y después. Como todo formulario, lleva primera capa informativa de protección de datos (RGPD) y, para comunicaciones comerciales, una casilla separada.
          </p>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center py-2">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold text-primary-600 mb-3">Tu web trabaja aunque tú no puedas atender</h2>
              <p className="text-gray-700 leading-relaxed">
                Mientras enseñas un piso, cierras una operación o la oficina ya está cerrada por la tarde, tu web sigue abierta. Alguien que busca piso en tu zona un sábado por la noche filtra por precio y habitaciones, ve las fotos de cada inmueble y pide visita para el que le interesa — sin que tú tengas que estar disponible para atenderlo en ese momento. Esa es la diferencia entre un catálogo que solo existe y uno que capta leads mientras tú trabajas en otra cosa.
              </p>
            </div>
            <div className="md:col-span-1">
              <Image
                src="/imagen-web-trabaja-para-el-autonomo.webp"
                alt="Diagrama de un ciclo de 24 horas mostrando cómo la web de una inmobiliaria sigue captando leads mientras el agente está ocupado o fuera de horario"
                width={760}
                height={1131}
                className="w-full h-auto rounded-2xl"
              />
            </div>
          </section>

          <p className="text-sm text-gray-500">
            Ver también: <Link href="/diseno-de-paginas-web/diseno-tiendas-online/" className="text-accent-500 hover:underline">Diseño de tiendas online</Link> · <Link href="/senales-web-necesita-rediseno/" className="text-accent-500 hover:underline">Señales de que tu web necesita un rediseño</Link>
          </p>

          <div className="mw-skin-cta text-white rounded-3xl p-8 my-2 text-center">
            <h2 className="text-2xl font-bold mb-3">¿Tu inmobiliaria necesita una web rápida, legal y que capte leads?</h2>
            <p className="text-primary-200 mb-6">
              Diseñamos webs de inmobiliarias con certificado energético integrado, sindicación con portales, buscador avanzado y captación por inmueble.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contacto/" className="bg-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-accent-600 transition-colors">
                Hablar con un especialista
              </Link>
              <Link href="/diseno-de-paginas-web/paginas-corporativas/" className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors">
                Ver diseño web corporativo
              </Link>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-primary-600">Preguntas frecuentes sobre la web de una inmobiliaria</h2>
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


          <section aria-labelledby="fuentes-inmobiliaria" className="pt-2">
            <h2 id="fuentes-inmobiliaria" className="text-xl font-bold text-primary-600 mb-2">Fuentes consultadas</h2>
            <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
              <li><a href="https://www.miteco.gob.es/es/energia/eficiencia/certificacion-energetica/real-decreto-390-2021.html" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Ministerio para la Transición Ecológica — Real Decreto 390/2021, certificación energética de edificios</a> (certificado y etiqueta en la publicidad).</li>
              <li><a href="https://boe.es/buscar/act.php?id=BOE-A-2021-9176" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">BOE — Real Decreto 390/2021, procedimiento básico para la certificación de la eficiencia energética de los edificios</a>.</li>
              <li><a href="https://web.dev/articles/lcp" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">web.dev — Largest Contentful Paint (LCP): umbrales y qué mide</a>.</li>
              <li><a href="https://www.boe.es/eli/es/lo/1982/05/05/1" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">BOE — Ley Orgánica 1/1982, de protección civil del derecho al honor, a la intimidad y a la propia imagen</a>.</li>
            </ul>
            <p className="text-xs text-gray-500 mt-2">Contenido informativo, no asesoramiento jurídico. Última revisión de fuentes: 20 de diciembre de 2026.</p>
          </section>

          <p className="text-sm text-gray-500 pt-4">
            Servicios relacionados: <Link href="/diseno-de-paginas-web/paginas-corporativas/" className="text-accent-500 hover:underline">Diseño Web Corporativo</Link> · <Link href="/seo-posicionamiento-web-organico/" className="text-accent-500 hover:underline">SEO Posicionamiento Web</Link>
          </p>
        </div>

        <nav className="mt-12 pt-8 border-t border-gray-200">
          <Link href="/blog/" className="text-accent-500 hover:text-accent-600 font-medium text-sm">← Volver al blog</Link>
        </nav>
      </article>
      <RelatedArticles currentSlug="5-factores-web-inmobiliaria" />
    </>
  );
}
