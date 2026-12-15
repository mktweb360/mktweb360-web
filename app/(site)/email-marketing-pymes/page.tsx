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
  title: "Email marketing para pymes: primeros pasos",
  description: "Guía de email marketing para PYMEs. Cómo empezar, qué herramientas usar, cómo construir tu lista y diseñar campañas que convierten, con las reglas de Google y de protección de datos en cuenta.",
  alternates: alternatesFor("/email-marketing-pymes/") ?? { canonical: "https://www.mktweb360.com/email-marketing-pymes/" },
  openGraph: {
    title: "Email Marketing para PYMEs — Primeros Pasos y Estrategia | Mkt Web 360",
    description: "Guía de email marketing para PYMEs. Cómo empezar, qué herramientas usar, cómo construir tu lista y diseñar campañas que convierten, con las reglas de Google y de protección de datos en cuenta.",
    url: "https://www.mktweb360.com/email-marketing-pymes/",
    images: [{ url: "https://www.mktweb360.com/og-email-marketing-pymes.jpg", width: 1200, height: 630 }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Email Marketing para PYMEs — Primeros Pasos y Estrategia | Mkt Web 360",
  description: "Guía de email marketing para PYMEs. Cómo empezar, qué herramientas usar, cómo construir tu lista y diseñar campañas que convierten, con las reglas de Google y de protección de datos en cuenta.",
  author: autorSchema(),
  publisher: { "@type": "Organization", "@id": "https://www.mktweb360.com/#organization", name: "Mkt Web 360 SLU", url: "https://www.mktweb360.com" },
  datePublished: "2026-06-13",
  dateModified: "2026-12-15",
  image: "https://www.mktweb360.com/og-email-marketing-pymes.jpg",
  url: "https://www.mktweb360.com/email-marketing-pymes/",
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://www.mktweb360.com/email-marketing-pymes/" },
  inLanguage: "es-ES",
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs crumbs={[{ label: "Inicio", href: "/" }, { label: "Blog", href: "/blog/" }, { label: "Email marketing para PYMEs" }]} />
        <p className="text-sm text-accent-500 font-semibold mb-2">Marketing Digital</p>
        <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">Email marketing para PYMEs: guía de primeros pasos para empezar a vender por email</h1>
        <AuthorByline block />
        <p className="text-xl text-gray-500 mb-8 leading-relaxed">El correo electrónico es un canal propio, sin intermediarios, y una buena base para vender. Esta guía explica cómo empezar desde cero, qué herramientas usar y cómo diseñar campañas que lleven a una acción concreta.</p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">Por qué el email sigue siendo una buena base para una pyme</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Cuando alguien te da su dirección de correo, te autoriza a escribirle directamente: no depende del algoritmo de una red social ni de pagar por cada impresión. Esa lista es un activo propio, a diferencia de los seguidores, que son de la plataforma. Para una pyme tiene otra ventaja práctica: una persona sola puede mantener un programa de correo útil con pocas horas al mes, siempre que lo apoye en pocas piezas bien pensadas y no en envíos improvisados.</p>
        <p className="text-gray-700 leading-relaxed mb-4">No existe una cifra de retorno universal que podamos darte: depende del sector, de la calidad de la lista y de lo que envíes. Por eso medimos cada programa con sus propios datos (ver el apartado de métricas) en lugar de prometer un porcentaje.</p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">Cómo construir la lista: con permiso y con un motivo para suscribirse</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Una lista pequeña de personas realmente interesadas vale más que una grande de contactos fríos. Y en España hay una condición previa: el envío de comunicaciones comerciales por correo exige consentimiento previo (artículo 21 de la LSSI, además del RGPD), con las excepciones que la ley prevé para clientes actuales y productos similares, y con un medio sencillo y gratuito para darse de baja en cada envío. Por eso no se importan contactos «de otro sitio».</p>
        <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-2">
          <li><strong>Formulario en la web</strong> con una promesa concreta de qué recibirá la persona y con qué frecuencia, la primera capa de información de protección de datos y una casilla de consentimiento para comunicaciones comerciales separada de cualquier otra.</li>
          <li><strong><Link href="/como-crear-landing-page-que-convierte/" className="text-accent-500 hover:underline">Recurso gratuito</Link></strong> (guía, checklist, plantilla) a cambio del correo, que tenga relación directa con lo que vendes. Si atrae a gente que no es tu cliente ideal, la lista crece pero no vende.</li>
          <li><strong>Clientes actuales:</strong> invítales a suscribirse y deja registrado cuándo y cómo dieron el permiso.</li>
          <li><strong>Presencial:</strong> si tienes local, un formulario en el mostrador con la misma información legal y el mismo consentimiento separado.</li>
        </ul>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">Elegir herramienta: criterios, no un ranking</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Plataformas como Mailchimp, Brevo, MailerLite o ActiveCampaign sirven para empezar. Los límites y precios de sus planes gratuitos y de pago cambian con frecuencia, así que no los fijamos aquí: consulta siempre su web antes de decidir. Estos son los criterios que sí aplicamos:</p>
        <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-2">
          <li>Que permita <strong>doble confirmación</strong> de la suscripción y gestione las bajas de forma automática.</li>
          <li>Que te dé <strong>autenticación del dominio</strong> (SPF, DKIM y DMARC) y no te obligue a enviar desde su dominio genérico.</li>
          <li>Que ofrezca <strong>segmentación y automatizaciones</strong> (bienvenida, seguimiento, reactivación) sin tener que pasar de plan al primer mes.</li>
          <li>Que el tratamiento de datos encaje con tu política de privacidad: la herramienta es un encargado del tratamiento y debe constar en ella, con su ubicación y garantías.</li>
          <li>Que puedas <strong>exportar tu lista</strong> cuando quieras. Es tuya.</li>
        </ul>
        <BlogBanner variant="default" />

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">Entregabilidad: que el correo llegue a la bandeja de entrada</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Un correo bien escrito no sirve si acaba en spam. Las <a href="https://support.google.com/mail/answer/81126" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">directrices para remitentes de Gmail</a> piden a todos los remitentes autenticar el dominio con SPF o DKIM y mantener la tasa de spam notificada por debajo del 0,3 % en Postmaster Tools; a quien envía más de 5.000 mensajes diarios a Gmail se le exige además SPF, DKIM y DMARC, y que los correos de marketing incluyan baja con un clic y un enlace de baja visible. Una pyme probablemente no llegue a ese volumen, pero aplicar las mismas reglas es la forma más segura de cuidar la reputación del dominio.</p>
        <p className="text-gray-700 leading-relaxed mb-4">En la práctica: autenticar el dominio antes del primer envío, empezar con volúmenes bajos y a los contactos más activos y crecer poco a poco (lo que en el sector se llama calentar el dominio), y limpiar regularmente a los contactos que no interactúan.</p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">Qué correos enviar: una secuencia, no un boletín suelto</h2>
        <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-2">
          <li><strong>Bienvenida:</strong> el primer correo tras suscribirse. Presenta quién eres, confirma qué recibirá la persona y entrega el recurso prometido.</li>
          <li><strong>Boletín periódico:</strong> <Link href="/marketing-de-contenidos/" className="text-accent-500 hover:underline">contenido útil</Link> con una frecuencia que puedas sostener. Su función es mantener la relación y la confianza.</li>
          <li><strong>Seguimiento (nurturing):</strong> una serie corta para quien ya mostró interés en un servicio o descargó un recurso, con un siguiente paso claro.</li>
          <li><strong>Promocionales:</strong> ofertas y lanzamientos, con moderación. Si todo es promoción, la gente se da de baja.</li>
          <li><strong>Reactivación:</strong> para suscriptores o clientes inactivos. Si no responden tras una o dos tentativas, es mejor retirarlos que seguir enviando.</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">Cada envío debe poder responder a una pregunta: ¿qué hace el lector después de leerlo? Si no hay una acción clara, el correo no está listo.</p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">Asuntos que se abren</h2>
        <p className="text-gray-700 leading-relaxed mb-4">El asunto decide si abren o ignoran el correo. Funcionan mejor los asuntos concretos que los vagos, los que prometen algo útil sin exagerar y los que reflejan de verdad el contenido: un asunto engañoso sube las aperturas una vez y las bajas y las denuncias después. Evita el estilo de spam (mayúsculas, exceso de exclamaciones, promesas de dinero) y prueba dos versiones sobre una parte pequeña de la lista antes de enviar al resto.</p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">Métricas: qué medir y qué hacer con cada una</h2>
        <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-2">
          <li><strong>Clics y conversiones:</strong> son las que más importan. Los clics miden el interés real en el contenido y las conversiones, si el correo mueve a la acción de negocio (reserva, compra, solicitud).</li>
          <li><strong>Aperturas:</strong> úsalas con cautela. Algunos clientes de correo cargan las imágenes por adelantado y pueden inflar este dato, así que sirven para comparar entre tus propios envíos, no como medida absoluta.</li>
          <li><strong>Bajas y denuncias de spam:</strong> son el termómetro de la salud de la lista. Si suben, estás enviando demasiado, algo poco relevante o a gente que no recuerda haberse suscrito.</li>
          <li><strong>Rebotes:</strong> los correos que no llegan por dirección inexistente se limpian de inmediato.</li>
          <li><strong>Ingresos por correo:</strong> la métrica de negocio. Se mide con parámetros UTM en los enlaces y conversiones en GA4.</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">No damos medias de mercado como objetivo: cada lista es distinta y la referencia útil es tu propia evolución mes a mes.</p>
        <p className="text-gray-700 leading-relaxed mb-4">Si quieres montar la lista, el dominio y las primeras secuencias sin errores legales ni de entregabilidad, cuéntanos tu caso y te proponemos un plan tras un diagnóstico gratuito.</p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">Fuentes</h2>
        <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
          <li><a href="https://support.google.com/mail/answer/81126" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Google: directrices para remitentes de correo (Gmail)</a></li>
        </ul>

        <section className="mw-skin-cta text-white rounded-3xl p-8 mt-12">
          <h2 className="text-2xl font-bold mb-4">¿Necesitas ayuda con tu marketing digital?</h2>
          <p className="text-primary-200 mb-6">Cuéntanos tu proyecto y te respondemos en menos de 24 horas.</p>
          <div className="rounded-3xl bg-white p-6 sm:p-8 text-gray-900 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
            <ContactForm formType="blog" />
          </div>
        </section>
      </div>
      <RelatedArticles category="Marketing Digital" />
    </>
  );
}
