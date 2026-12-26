// Imagen de cada artículo en EN/FR (miniatura del listado del blog y de los relacionados).
// La clave es el slug ES. Si un artículo no tiene imagen traducida, se usa la ES (/og-{slug-es}.jpg).
// Al publicar un artículo con imagen traducida, añade aquí su línea (regla de José, 28/10/2026:
// los artículos y sus imágenes van en ES, EN y FR).

export const OG_I18N: Record<string, { en: string; fr: string }> = {
  "auditoria-seo-basica": { en: "/og-basic-seo-audit-en.jpg", fr: "/og-basic-seo-audit-fr.jpg" },
  "cuanto-tarda-el-seo-en-dar-resultados": { en: "/og-how-long-does-seo-take.jpg", fr: "/og-seo-combien-de-temps-resultats.jpg" },
  "seo-para-pymes-guia": { en: "/og-seo-for-smes-guide.jpg", fr: "/og-seo-pour-pme-guide.jpg" },
  "digitalizacion-pymes-espana-datos-ine-2026": { en: "/og-sme-digitalisation-spain-ine-data-2026.jpg", fr: "/og-digitalisation-pme-espagne-donnees-ine-2026.jpg" },
  "como-usar-planificador-de-palabras-clave-google-ads": { en: "/og-how-to-use-google-keyword-planner-en.jpg", fr: "/og-how-to-use-google-keyword-planner-fr.jpg" },
  "factura-electronica-obligatoria-autonomos-pymes": { en: "/og-electronic-invoice-spain-en.jpg", fr: "/og-electronic-invoice-spain-fr.jpg" },
  "estrategia-de-contenidos-calendario-editorial": { en: "/og-content-strategy-editorial-calendar.jpg", fr: "/og-strategie-de-contenu-calendrier-editorial.jpg" },
  "como-crear-landing-page-que-convierte": { en: "/og-how-to-create-landing-page-that-converts-en.jpg", fr: "/og-how-to-create-landing-page-that-converts-fr.jpg" },
  "ai-max-google-ads-que-es-como-controlarlo": { en: "/og-google-ads-ai-max-what-it-is-how-to-control-it.jpg", fr: "/og-ai-max-google-ads-definition-controle.jpg" },
  "anuncios-chatgpt-ads-espana": { en: "/og-chatgpt-ads-spain.jpg", fr: "/og-publicite-chatgpt-ads-espagne.jpg" },
  "black-friday-tienda-online-que-preparar": { en: "/og-black-friday-online-store-checklist.jpg", fr: "/og-black-friday-boutique-en-ligne-preparer.jpg" },
  "modo-ia-google-que-es-como-aparecer": { en: "/og-google-ai-mode-what-it-is-how-to-appear.jpg", fr: "/og-mode-ia-google-comment-apparaitre.jpg" },
  "medir-trafico-ia-google-analytics-search-console": { en: "/og-measure-ai-traffic-google-analytics-search-console.jpg", fr: "/og-mesurer-trafic-ia-google-analytics-search-console.jpg" },
  "seo-local-conversacional-ficha-google": { en: "/og-conversational-local-seo-google-business-profile.jpg", fr: "/og-seo-local-conversationnel-fiche-google.jpg" },
  "email-marketing-legal-espana-lssi": { en: "/og-legal-email-marketing-spain-lssi.jpg", fr: "/og-email-marketing-legal-espagne-lssi.jpg" },
  "eeat-contenido-util-pyme": { en: "/og-eeat-helpful-content-small-business.jpg", fr: "/og-eeat-contenu-utile-pme.jpg" },
  "informe-mensual-marketing-digital-pyme": { en: "/og-monthly-digital-marketing-report-small-business.jpg", fr: "/og-rapport-mensuel-marketing-digital-pme.jpg" },
  "datos-estructurados-negocio-local-localbusiness": { en: "/og-structured-data-local-business-localbusiness.jpg", fr: "/og-donnees-structurees-entreprise-locale-localbusiness.jpg" },
  "core-web-vitals-que-revisar-web-pyme": { en: "/og-core-web-vitals-small-business-website.jpg", fr: "/og-core-web-vitals-site-web-pme.jpg" },
  "whatsapp-business-marketing-ley-plataforma": { en: "/og-whatsapp-business-marketing-law-platform-rules.jpg", fr: "/og-whatsapp-business-marketing-loi-regles-plateforme.jpg" },
  "aviso-legal-condiciones-venta-desistimiento-tienda-online": { en: "/og-legal-notice-terms-withdrawal-online-shop-spain.jpg", fr: "/og-mentions-legales-conditions-vente-retractation-boutique-en-ligne.jpg" },
  "ga4-consent-mode-medir-cumpliendo-normativa": { en: "/og-ga4-consent-mode-measure-compliantly.jpg", fr: "/og-ga4-consent-mode-mesurer-conformite.jpg" },
  "cookies-web-pyme-consentimiento-banner": { en: "/og-cookies-small-business-website-consent-banner.jpg", fr: "/og-cookies-site-web-pme-consentement-banniere.jpg" },
  "rgpd-web-pyme-politica-privacidad-formularios": { en: "/og-gdpr-small-business-website-privacy-policy-forms.jpg", fr: "/og-rgpd-site-web-pme-politique-confidentialite-formulaires.jpg" },
  "ayudas-digitalizar-pyme-2026-tras-kit-digital": { en: "/og-grants-digitalise-sme-spain-2026-after-kit-digital.jpg", fr: "/og-aides-numerisation-pme-espagne-2026-apres-kit-digital.jpg" },
  "accesibilidad-web-obligatoria-tiendas-online-espana": { en: "/og-web-accessibility-spain-online-shops-law-11-2023.jpg", fr: "/og-accessibilite-web-boutiques-en-ligne-espagne.jpg" },
};

export function ogImageFor(esSlug: string, lang: string): string {
  const t = OG_I18N[esSlug];
  if (t && (lang === "en" || lang === "fr")) return t[lang];
  return `/og-${esSlug}.jpg`;
}
