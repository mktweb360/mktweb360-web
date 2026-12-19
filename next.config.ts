import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import { aliasRedirects, legacyLangRedirects, crossLangRedirects } from "./lib/i18n/routes";

const withMDX = createMDX({});

// Fase 2b — PENDIENTE de decision. Estos alias tienen implementacion propia con
// mas contenido que su canonica (~21 lineas / 1 <section> extra), asi que
// redirigirlos publicaria la version pobre y perderia la rica. Se excluyen del
// cableado automatico hasta decidir, para cada ruta, que version se conserva.
// Fase 2b completada: todos los alias con contenido propio se resolvieron
// (portados a su canonica o declarados como routes independientes). Sin exclusiones.
const ALIAS_FASE_2B = new Set<string>([]);

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  trailingSlash: true,
  // 404 común con varios layouts raíz (app/(site), app/(app) y app/[lang]).
  experimental: { globalNotFound: true },
  // Content-Language por idioma (28/10/2026). El <html lang> lo pone el layout raíz como «es» y solo se
  // corrige en el navegador (LangSetter); esta cabecera da el idioma real en la respuesta del servidor.
  async headers() {
    return [
      { source: "/en/:path*", headers: [{ key: "Content-Language", value: "en" }] },
      { source: "/fr/:path*", headers: [{ key: "Content-Language", value: "fr" }] },
    ];
  },
  // La normalización automática de barra la hacemos en middleware.ts (solo páginas),
  // para que /api/* NO reciba el 308 de trailingSlash. Ver middleware.
  skipTrailingSlashRedirect: true,
  images: {
    // 90 = imágenes de cabecera a pantalla completa (calidad máxima visible); 75 = resto.
    qualities: [75, 90],
  },
  async rewrites() {
    // fallback: solo se activa cuando no existe un archivo estático con ese nombre.
    // Sirve OG images dinámicas para artículos de blog que no tienen JPG estático.
    // Las imágenes de servicio (og-seo.jpg, og-geo.jpg, etc.) ya existen en /public/
    // y se sirven estáticamente, por lo que no llegan a este fallback.
    return {
      fallback: [
        {
          source: "/og-:slug.jpg",
          destination: "/api/og?slug=:slug",
        },
      ],
    };
  },

  async redirects() {
    return [
      // Blog articles
      { source: '/tipos-de-resultados-en-buscadores-organicos-seo-y-de-pago-sem/', destination: '/cuando-elegir-seo-vs-google-ads/', permanent: true },
      { source: '/como-eliminar-resenas-negativas-en-google/', destination: '/gestion-resenas-negativas-google/', permanent: true },
      { source: '/guia-posicionamiento-seo-wordpress/', destination: '/seo-posicionamiento-web-organico/', permanent: true },
      { source: '/el-diseno-web-orientado-al-seo/', destination: '/diseno-de-paginas-web/', permanent: true },
      { source: '/como-optimizar-campanas-de-google-ads/', destination: '/auditoria-google-ads-pymes-que-revisar/', permanent: true },
      { source: '/que-es-como-hacer-una-estrategia-de-linkbuilding/', destination: '/link-building-pymes/', permanent: true },
      { source: '/estrategia-de-contenido-mejora-los-contenidos-de-tu-web/', destination: '/marketing-de-contenidos/', permanent: true },
      { source: '/la-importancia-del-contenido-en-internet-para-las-empresas/', destination: '/marketing-de-contenidos/', permanent: true },
      { source: '/marketing-para-centros-de-estetica/', destination: '/5-factores-web-peluquerias-estetica/', permanent: true },
      { source: '/por-que-la-campana-seo-no-me-funciona/', destination: '/seo-posicionamiento-web-organico/', permanent: true },
      { source: '/que-es-search-console-insights/', destination: '/auditoria-seo-basica/', permanent: true },
      { source: '/pagos-y-facturas-en-google-ads/', destination: '/sem-publicidad-ppc/', permanent: true },
      { source: '/borrar-automaticamente-nuestros-datos-de-localizacion-y-actividad-en-google/', destination: '/blog/', permanent: true },
      { source: '/black-friday-marketing-digital/', destination: '/blog/', permanent: true },
      { source: '/medidas-para-la-prevencion-de-contagios-del-covid-19/', destination: '/blog/', permanent: true },
      { source: '/crear-una-pagina-web-de-empresa-que-necesito/', destination: '/diseno-de-paginas-web/diseno-paginas-web-empresa/', permanent: true },
      // Old portfolio/offer pages
      { source: '/portfolio-mktweb360/', destination: '/casos/', permanent: true },
      { source: '/oferta-diseno-paginas-web', destination: '/diseno-de-paginas-web/', permanent: true },
      { source: '/oferta-diseno-paginas-web/', destination: '/diseno-de-paginas-web/', permanent: true },
      { source: '/oferta-diseno-paginas-web/diseno-pagina-web-para-academia/', destination: '/5-factores-web-academias-centros-formacion/', permanent: true },
      { source: '/oferta-diseno-paginas-web/pagina-web-para-pintores/', destination: '/como-crear-una-pagina-web-para-pintores-y-conseguir-clientes-en-google/', permanent: true },
      { source: '/oferta-diseno-paginas-web/diseno-paginas-web-dentistas-y-clinicas-dentales/', destination: '/diseno-web-para-dentistas/', permanent: true },
      { source: '/oferta-diseno-paginas-web/pagina-web-para-coach/', destination: '/diseno-web-para-coaches/', permanent: true },
      { source: '/oferta-diseno-paginas-web/pagina-web-para-restaurantes/', destination: '/5-factores-web-restaurantes-hosteleria/', permanent: true },
      { source: '/oferta-diseno-paginas-web/diseno-paginas-web-para-empresas-de-limpieza/', destination: '/diseno-de-paginas-web/diseno-paginas-web-empresa/', permanent: true },
      // WordPress category/tag pages
      // Slash-less so it matches before the /category/:slug catch-all (trailingSlash:false strips '/x/' → '/x')
      // Fuenlabrada (antigua sede): el 77 % de las impresiones de esta categoría y el 89 % de /tag/contratar-hosting/
      // eran búsquedas «… fuenlabrada» (GSC, 16 meses, 1-oct-2026) → landing local.
      { source: '/category/diseno-web/', destination: '/agencia-marketing-digital-fuenlabrada/', permanent: true },
      { source: '/tag/contratar-hosting/', destination: '/agencia-marketing-digital-fuenlabrada/', permanent: true },
      { source: '/category/:slug/', destination: '/blog/', permanent: true },
      { source: '/tag/:slug/', destination: '/blog/', permanent: true },
      // WordPress media/uploads
      { source: '/wp-content/uploads/:path*', destination: '/', permanent: true },
      { source: '/wp-content/:path*', destination: '/', permanent: true },

      // Consolidación duplicado blog monetización → canónica /blog-para-monetizacion/
      { source: '/blog-monetizacion', destination: '/blog-para-monetizacion/', permanent: true },
      { source: '/blog-monetizacion/', destination: '/blog-para-monetizacion/', permanent: true },

      // (Deploy 1) Aquí vivían 12 reglas /x -> /x/ que, con trailingSlash:false,
      // rebotaban contra la normalización /x/ -> /x y hacían bucle infinito. Se
      // eliminaron para desbloquear.
      // (Deploy 2) Ya está activo trailingSlash:true + skipTrailingSlashRedirect:true;
      // la normalización de barra de páginas la hace middleware.ts (excluyendo /api,
      // /_next y ficheros). El canonical == URL servida == sitemap == llms.txt.
      // Con skipTrailingSlashRedirect NO hay auto-normalización: las reglas casan su
      // source literal, así que TODO source de página debe llevar barra final.
      // URLs WordPress con fecha /YYYY/MM/DD/slug/
      { source: '/2019/05/03/ejemplos-y-diferencias-entre-buscadores-y-navegadores/', destination: '/seo-posicionamiento-web-organico/', permanent: true },
      { source: '/2019/05/04/tipos-de-resultados-en-buscadores-organicos-seo-y-de-pago-sem/', destination: '/cuando-elegir-seo-vs-google-ads/', permanent: true },
      { source: '/2019/05/20/por-que-la-campana-seo-no-me-funciona/', destination: '/seo-posicionamiento-web-organico/', permanent: true },
      { source: '/2020/11/25/la-importancia-del-contenido-en-internet-para-las-empresas/', destination: '/marketing-de-contenidos/', permanent: true },
      { source: '/2020/04/13/medidas-para-la-prevencion-de-contagios-del-covid-19/', destination: '/blog/', permanent: true },
      { source: '/2021/08/11/como-eliminar-resenas-negativas-en-google/', destination: '/gestion-resenas-negativas-google/', permanent: true },
      { source: '/2021/08/12/estrategia-de-contenido-mejora-los-contenidos-de-tu-web/', destination: '/marketing-de-contenidos/', permanent: true },
      { source: '/2021/08/20/pagos-y-facturas-en-google-ads/', destination: '/sem-publicidad-ppc/', permanent: true },
      { source: '/2021/08/25/como-usar-planificador-de-palabras-clave-google-ads/', destination: '/como-usar-planificador-de-palabras-clave-google-ads/', permanent: true },
      { source: '/2021/10/22/instagram-para-empresas-que-poner-en-la-biografia-de-instagram/', destination: '/smm-social-media-marketing/', permanent: true },
      // Patrones con fecha genérica
      { source: '/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/:slug/', destination: '/blog/', permanent: true },
      { source: '/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/:slug', destination: '/blog/', permanent: true },
      // URLs anidadas WordPress
      // 28/10/2026: Toledo, una página por búsqueda (agencia, SEO, diseño web) y fuera las de ciudades sin presencia → /seo-local/.
      { source: '/seo-toledo/', destination: '/agencia-seo-toledo/', permanent: true },
      { source: '/en/seo-toledo-guide/', destination: '/en/seo-agency-toledo/', permanent: true },
      { source: '/fr/seo-toledo-guide/', destination: '/fr/agence-seo-tolede/', permanent: true },
      { source: '/google-business-profile-toledo/', destination: '/agencia-seo-toledo/', permanent: true },
      { source: '/en/google-business-profile-toledo/', destination: '/en/seo-agency-toledo/', permanent: true },
      { source: '/fr/google-business-profile-toledo/', destination: '/fr/agence-seo-tolede/', permanent: true },
      { source: '/marketing-digital-toledo/', destination: '/agencia-marketing-digital-toledo/', permanent: true },
      { source: '/en/digital-marketing-toledo/', destination: '/en/digital-marketing-agency-toledo/', permanent: true },
      { source: '/fr/digital-marketing-toledo/', destination: '/fr/agence-marketing-digital-tolede/', permanent: true },
      { source: '/agencias-marketing-digital-toledo/', destination: '/agencia-marketing-digital-toledo/', permanent: true },
      { source: '/en/digital-marketing-agencies-toledo/', destination: '/en/digital-marketing-agency-toledo/', permanent: true },
      { source: '/fr/digital-marketing-agencies-toledo/', destination: '/fr/agence-marketing-digital-tolede/', permanent: true },
      { source: '/tiendas-online-toledo/', destination: '/diseno-web-toledo/', permanent: true },
      { source: '/en/online-stores-toledo/', destination: '/en/web-design-toledo/', permanent: true },
      { source: '/fr/online-stores-toledo/', destination: '/fr/creation-site-web-tolede/', permanent: true },
      { source: '/seo-madrid/', destination: '/seo-local/', permanent: true },
      { source: '/en/seo-madrid-guide/', destination: '/en/local-seo-services/', permanent: true },
      { source: '/fr/seo-madrid-guide/', destination: '/fr/local-seo-services/', permanent: true },
      { source: '/agencias-marketing-digital-madrid/', destination: '/seo-local/', permanent: true },
      { source: '/en/digital-marketing-agencies-madrid/', destination: '/en/local-seo-services/', permanent: true },
      { source: '/fr/digital-marketing-agencies-madrid/', destination: '/fr/local-seo-services/', permanent: true },
      { source: '/marketing-digital-barcelona/', destination: '/seo-local/', permanent: true },
      { source: '/en/digital-marketing-barcelona/', destination: '/en/local-seo-services/', permanent: true },
      { source: '/fr/digital-marketing-barcelona/', destination: '/fr/local-seo-services/', permanent: true },
      { source: '/diseno-web-barcelona/', destination: '/seo-local/', permanent: true },
      { source: '/en/web-design-barcelona/', destination: '/en/local-seo-services/', permanent: true },
      { source: '/fr/web-design-barcelona/', destination: '/fr/local-seo-services/', permanent: true },
      { source: '/marketing-digital-sevilla/', destination: '/seo-local/', permanent: true },
      { source: '/en/digital-marketing-seville/', destination: '/en/local-seo-services/', permanent: true },
      { source: '/fr/digital-marketing-seville/', destination: '/fr/local-seo-services/', permanent: true },
      { source: '/seo-bilbao/', destination: '/seo-local/', permanent: true },
      { source: '/en/seo-bilbao-guide/', destination: '/en/local-seo-services/', permanent: true },
      { source: '/fr/seo-bilbao-guide/', destination: '/fr/local-seo-services/', permanent: true },
      { source: '/seo-valencia/', destination: '/seo-local/', permanent: true },
      { source: '/en/seo-valencia-guide/', destination: '/en/local-seo-services/', permanent: true },
      { source: '/fr/seo-valencia-guide/', destination: '/fr/local-seo-services/', permanent: true },
      { source: '/seo-zaragoza/', destination: '/seo-local/', permanent: true },
      { source: '/en/seo-zaragoza-guide/', destination: '/en/local-seo-services/', permanent: true },
      { source: '/fr/seo-zaragoza-guide/', destination: '/fr/local-seo-services/', permanent: true },
      // 28/10/2026: retirado el artículo «buscadores y navegadores» (tráfico informativo de Latinoamérica sin relación con los servicios). 301 a SEO orgánico en los 3 idiomas.
      { source: '/ejemplos-y-diferencias-entre-buscadores-y-navegadores/', destination: '/seo-posicionamiento-web-organico/', permanent: true },
      { source: '/en/search-engines-vs-browsers/', destination: '/en/seo-web-positioning/', permanent: true },
      { source: '/fr/search-engines-vs-browsers/', destination: '/fr/positionnement-seo/', permanent: true },
      // 08/11/2026: 404 de Search Console (informe Páginas) con destino claro; misma pauta que sus equivalentes ES/EN.
      { source: '/fr/ejemplos-y-diferencias-entre-buscadores-y-navegadores/', destination: '/fr/positionnement-seo/', permanent: true },
      { source: '/fr/seo-bilbao/', destination: '/fr/local-seo-services/', permanent: true },
      { source: '/fr/marketing-digital-barcelona/', destination: '/fr/local-seo-services/', permanent: true },
      { source: '/en/marketing-digital-barcelona/', destination: '/en/local-seo-services/', permanent: true },
      // 19/12/2026 (Site Audit de Semrush): /index/ se servía como página (200) con hreflang y schema propios; la portada es «/».
      { source: '/index', destination: '/', permanent: true },
      { source: '/index/', destination: '/', permanent: true },
      // URL antigua de WordPress enlazada desde larepublica.es (T8 auditoría Semrush 2-oct-2026): la raíz daba 404.
      { source: '/posicionamiento-web-buscadores/', destination: '/seo-posicionamiento-web-organico/', permanent: true },
      { source: '/posicionamiento-web-buscadores/seo-posicionamiento-web-organico/', destination: '/seo-posicionamiento-web-organico/', permanent: true },
      { source: '/posicionamiento-web-buscadores/sem-publicidad-ppc/', destination: '/sem-publicidad-ppc/', permanent: true },
      { source: '/diseno-desarrollo-web/paginas-corporativas/', destination: '/diseno-de-paginas-web/', permanent: true },
      { source: '/diseno-paginas-web-empresas-autonomos/pagina-web-para-pintores/', destination: '/diseno-de-paginas-web/', permanent: true },
      { source: '/diseno-de-paginas-web/oferta-diseno-paginas-web/', destination: '/diseno-de-paginas-web/', permanent: true },
      { source: '/kit-digital/oferta-diseno-paginas-web/', destination: '/diseno-de-paginas-web/', permanent: true },
      { source: '/oferta-diseno-paginas-web/oferta-diseno-paginas-web/', destination: '/diseno-de-paginas-web/', permanent: true },
      // Páginas antiguas sin redirect
      { source: '/pagina-web-para-pintores/', destination: '/diseno-de-paginas-web/', permanent: true },
      { source: '/pagina-web-para-restaurantes/', destination: '/diseno-de-paginas-web/', permanent: true },
      { source: '/como-hacer-una-estrategia-de-redes-sociales-para-empresas/', destination: '/smm-social-media-marketing/', permanent: true },
      { source: '/google-mybusiness-seo-local-y-la-reputacion/', destination: '/google-my-business-empresas-guia/', permanent: true },
      // Paginación WordPress con parámetros ET
      { source: '/sem-publicidad-ppc/page/:page/', destination: '/sem-publicidad-ppc/', permanent: true },
      { source: '/sem-publicidad-ppc/page/:page', destination: '/sem-publicidad-ppc/', permanent: true },
      { source: '/smm-social-media-marketing/page/:page/', destination: '/smm-social-media-marketing/', permanent: true },
      { source: '/la-importancia-del-contenido-en-internet-para-las-empresas/page/:page/', destination: '/marketing-de-contenidos/', permanent: true },
      { source: '/tipos-de-resultados-en-buscadores-organicos-seo-y-de-pago-sem/page/:page/', destination: '/cuando-elegir-seo-vs-google-ads/', permanent: true },
      { source: '/por-que-la-campana-seo-no-me-funciona/page/:page/', destination: '/seo-posicionamiento-web-organico/', permanent: true },

      // Slugs con mayúscula y variantes raras
      { source: '/ejemplos-y-diferencias-entre-buscadores-y-navegadores/Ejemplos/', destination: '/seo-posicionamiento-web-organico/', permanent: true },
      // Nota: los redirects individuales de /tag/* se eliminaron — cubiertos por el catch-all /tag/:slug
      // Paginaciones adicionales con ?et_blog — redirect base
      { source: '/seo-posicionamiento-web-organico/page/:page/', destination: '/seo-posicionamiento-web-organico/', permanent: true },
      { source: '/seo-posicionamiento-web-organico/page/:page', destination: '/seo-posicionamiento-web-organico/', permanent: true },
      { source: '/blog/page/:page/', destination: '/blog/', permanent: true },
      { source: '/blog/page/:page', destination: '/blog/', permanent: true },
      // Kit Digital — eliminado
      { source: "/kit-digital/", destination: "/ayudas-digitalizar-pyme-2026-tras-kit-digital/", permanent: true },
      { source: "/kit-digital/gestion-de-redes-sociales/", destination: "/smm-social-media-marketing/", permanent: true },
      { source: "/kit-digital/:path*/", destination: "/ayudas-digitalizar-pyme-2026-tras-kit-digital/", permanent: true },
      // Expired SEO 6x3 offer — retired, redirect to the evergreen SEO service page.
      // Sources are slash-less because trailingSlash is off (Next strips '/x/' → '/x' before matching).
      { source: '/landing/seo-6x3/', destination: '/seo-posicionamiento-web-organico/', permanent: true },
      // Canibalización fusionada (29-sep-2026): mismo tema que /cuando-elegir-seo-vs-google-ads/.
      { source: '/seo-o-google-ads-que-conviene-mas/', destination: '/cuando-elegir-seo-vs-google-ads/', permanent: true },
      { source: '/en/seo-o-google-ads-que-conviene-mas/', destination: '/en/when-to-choose-seo-vs-google-ads/', permanent: true },
      { source: '/fr/seo-o-google-ads-que-conviene-mas/', destination: '/fr/when-to-choose-seo-vs-google-ads/', permanent: true },
      // Ofertas caducadas (SEO 6x3 y verano SEO+GEO+GBP, retirada 29-sep-2026) -> servicio SEO evergreen.
      // Ver CAMPANA-seo-geo-gbp-verano-2026.md en Drive.
      { source: '/oferta-seo/:path*/', destination: '/seo-posicionamiento-web-organico/', permanent: true },
      // 2-oct-2026: la oferta SEO+GEO+GBP vuelve como permanente en /oferta-seo-geo-gbp/ (ya no redirige).
      // La landing de Ads de verano apunta ahora a la oferta. Ver CAMPAÑA-oferta-seo-geo-gbp-2026-10-02.md.
      { source: '/landing/seo-geo-gbp-verano/', destination: '/oferta-seo-geo-gbp/', permanent: true },
      { source: '/landing/seo-geo-gbp-verano/:path*/', destination: '/oferta-seo-geo-gbp/', permanent: true },
      // 20-oct-2026: se retira el paquete «Web + 6 meses de SEO 999 €» y su landing de Ads (y su página de gracias).
      { source: '/oferta-web-seo/', destination: '/oferta-web-seo-organico/', permanent: true },
      { source: '/oferta-web-seo/:path*/', destination: '/oferta-web-seo-organico/', permanent: true },

      // 404 detectados en GSC (24-sep-2026): slugs EN/FR servidos en la raíz y URLs antiguas sueltas.
      { source: '/google-business-profile-management/', destination: '/google-business-profile/', permanent: true },
      { source: '/digital-audit/', destination: '/auditoria-digital/', permanent: true },
      { source: '/ai-applied-marketing/', destination: '/ia-aplicada-al-marketing/', permanent: true },
      { source: '/seo-positionnement-web/', destination: '/seo-posicionamiento-web-organico/', permanent: true },
      { source: '/analisis-web-seo-gratis/', destination: '/auditoria-digital/', permanent: true },
      { source: '/author/:slug/', destination: '/nosotros/', permanent: true },
      // Feeds de WordPress por artículo (/slug/feed/) -> el propio artículo.
      { source: '/:slug/feed/', destination: '/:slug/', permanent: true },

      // --- Alias i18n (fase 2a) generados desde lib/i18n/routes.ts, fuente de verdad.
      // 146 reglas / 73 alias. Van al final: las literales de arriba tienen prioridad.
      // Todos los sources llevan barra final (obligatorio con skipTrailingSlashRedirect).
      // permanent:false mientras se valida en produccion; pasar a true despues.
      ...aliasRedirects()
        .filter((r) => !ALIAS_FASE_2B.has(r.source.split("/")[2]))
        .map((r) => ({ ...r, permanent: true })),
      // --- 301 de URLs heredadas /en|fr/<slug-ES>/ (antiguo selector de idioma), ver routes.ts.
      ...legacyLangRedirects().map((r) => ({ ...r, permanent: true })),
      // --- 301 de slugs cruzados /fr/<slug-EN>/ y /en/<slug-FR>/ (T1 auditoría Semrush 2-oct-2026), ver routes.ts.
      ...crossLangRedirects().map((r) => ({ ...r, permanent: true })),
    ];
  },
};

export default withMDX(nextConfig);
