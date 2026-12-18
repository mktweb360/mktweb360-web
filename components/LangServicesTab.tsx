"use client";
import { ServicesTab } from "@/components/HomeInteractive";

import type { ServiceTab } from "@/components/HomeInteractive";

type LangServiceTab = ServiceTab & { allHref?: string };

const SERVICE_TABS_LANG: Record<string, LangServiceTab[]> = {
  en: [
    {
      id: "presence",
      tipo: "PRESENCE",
      objetivo: "Build your digital foundation",
      emoji: "🏗️",
      allHref: "/en/web-design/",
      servicios: [
        { title: "Professional Web Design", desc: "Your website, your most important digital asset. Fast, optimised and designed to convert visitors into customers.", href: "/en/web-design/", icon: "🌐" },
        { title: "Online Store", desc: "Sell across Spain with no commissions per sale and no monthly fees. 100% custom design.", href: "/en/online-store/", icon: "🛒" },
        { title: "Google Business Profile", desc: "Appear on Google Maps when your customers search for what you offer in your area.", href: "/en/google-business-profile-service/", icon: "📍" },
        { title: "Online Reputation", desc: "Manage your reviews and build a digital image that generates trust before the first contact.", href: "/en/online-reputation/", icon: "⭐" },
      ],
    },
    {
      id: "visibility",
      tipo: "VISIBILITY",
      objetivo: "Appear when people search for you",
      emoji: "🔍",
      allHref: "/en/seo-web-positioning/",
      servicios: [
        { title: "SEO Web Positioning", desc: "More visibility on Google. Organic traffic without paying per click. Results that last.", href: "/en/seo-web-positioning/", icon: "📈" },
        { title: "GEO — AI Positioning", desc: "Appear in ChatGPT, Perplexity and Gemini. SEO for the AI era.", href: "/en/geo-generative-engine-optimization/", icon: "🤖" },
        { title: "Google Ads", desc: "Appear at the top of Google from day one. You only pay when someone clicks.", href: "/en/google-ads-management/", icon: "⚡" },
        { title: "Local SEO", desc: "Dominate search results in your city and area of influence.", href: "/en/seo-web-positioning/", icon: "📌" },
      ],
    },
    {
      id: "acquisition",
      tipo: "ACQUISITION",
      objetivo: "Generate leads and sales",
      emoji: "🎯",
      allHref: "/en/google-ads-management/",
      servicios: [
        { title: "Google Ads", desc: "Generate potential customers from day one. Campaigns optimised for your sector.", href: "/en/google-ads-management/", icon: "🎯" },
        { title: "Email Marketing", desc: "The channel with the highest ROI in digital marketing. Automated sequences that convert.", href: "/en/email-marketing-campaigns/", icon: "✉️" },
        { title: "WhatsApp Marketing", desc: "Campaigns and automation on the official API. Reach your customers where they already are.", href: "/en/whatsapp-marketing-service/", icon: "💬" },
      ],
    },
    {
      id: "community",
      tipo: "COMMUNITY",
      objetivo: "Build audience and brand",
      emoji: "👥",
      allHref: "/en/social-media-marketing/",
      servicios: [
        { title: "Social Media Management", desc: "Professional management of Instagram, LinkedIn, Facebook and TikTok.", href: "/en/social-media-marketing/", icon: "📱" },
        { title: "Content Marketing", desc: "Content that positions your brand as a reference in your sector.", href: "/en/content-marketing/", icon: "✍️" },
        { title: "Blog Creation", desc: "Your blog as a permanent digital asset. Constant organic traffic without paying per visit.", href: "/en/blog-creation-service/", icon: "📝" },
      ],
    },
    {
      id: "monetization",
      tipo: "MONETIZATION",
      objetivo: "Generate additional income",
      emoji: "💰",
      allHref: "/en/blog-creation-service/",
      servicios: [
        { title: "Monetisation Blog", desc: "Create a digital asset that generates passive income with AdSense and affiliate marketing.", href: "/en/blog-creation-service/", icon: "💸" },
        { title: "Ecommerce Partnership", desc: "Hybrid model: we build your infrastructure and share in the success.", href: "/en/ecommerce-no-commissions/", icon: "🤝" },
      ],
    },
    {
      id: "growth",
      tipo: "GROWTH",
      objetivo: "Constant improvement based on data",
      emoji: "📊",
      allHref: "/en/web-analytics/",
      servicios: [
        { title: "Web Analytics", desc: "GA4, GTM and business dashboards. Every decision backed by real data.", href: "/en/web-analytics/", icon: "📊" },
        { title: "AI Applied to Marketing", desc: "Our own AI protocols integrated into every service.", href: "/en/ai-applied-marketing/", icon: "🧠" },
        { title: "Free SEO Audit", desc: "What is holding your site back in Google, AI and the map, and what to fix first. Free, by email within 24 working hours.", href: "/en/digital-audit/", icon: "🔬" },
      ],
    },
  ],
  fr: [
    {
      id: "presence",
      tipo: "PRÉSENCE",
      objetivo: "Construisez votre base digitale",
      emoji: "🏗️",
      allHref: "/fr/creation-site-web/",
      servicios: [
        { title: "Création de Site Web", desc: "Votre site, votre actif le plus important. Rapide, optimisé et conçu pour convertir.", href: "/fr/creation-site-web/", icon: "🌐" },
        { title: "Boutique en Ligne", desc: "Vendez dans toute l'Espagne sans commissions ni frais mensuels.", href: "/fr/boutique-en-ligne/", icon: "🛒" },
        { title: "Google Business Profile", desc: "Apparaissez sur Google Maps quand vos clients cherchent ce que vous offrez.", href: "/fr/gestion-google-business-profile/", icon: "📍" },
        { title: "Réputation en Ligne", desc: "Gérez vos avis et construisez une image digitale qui génère la confiance.", href: "/fr/reputation-en-ligne/", icon: "⭐" },
      ],
    },
    {
      id: "visibilite",
      tipo: "VISIBILITÉ",
      objetivo: "Apparaissez quand on vous cherche",
      emoji: "🔍",
      allHref: "/fr/positionnement-seo/",
      servicios: [
        { title: "SEO Positionnement Web", desc: "Plus de visibilité sur Google. Trafic organique sans payer par clic.", href: "/fr/positionnement-seo/", icon: "📈" },
        { title: "GEO — Positionnement IA", desc: "Apparaissez dans ChatGPT, Perplexity et Gemini.", href: "/fr/geo-optimisation-moteurs-generatifs/", icon: "🤖" },
        { title: "Google Ads", desc: "Apparaissez en tête de Google dès le premier jour.", href: "/fr/gestion-google-ads/", icon: "⚡" },
        { title: "SEO Local", desc: "Dominez les résultats de recherche dans votre ville.", href: "/fr/positionnement-seo/", icon: "📌" },
      ],
    },
    {
      id: "acquisition",
      tipo: "ACQUISITION",
      objetivo: "Générez des leads et des ventes",
      emoji: "🎯",
      allHref: "/fr/gestion-google-ads/",
      servicios: [
        { title: "Google Ads", desc: "Générez des clients potentiels dès le premier jour.", href: "/fr/gestion-google-ads/", icon: "🎯" },
        { title: "Email Marketing", desc: "Le canal avec le meilleur ROI du marketing digital.", href: "/fr/campagnes-email-marketing/", icon: "✉️" },
        { title: "WhatsApp Marketing", desc: "Campagnes et automatisation via l'API officielle. Communiquez où vos clients se trouvent.", href: "/fr/service-whatsapp-marketing/", icon: "💬" },
      ],
    },
    {
      id: "communaute",
      tipo: "COMMUNAUTÉ",
      objetivo: "Construisez audience et marque",
      emoji: "👥",
      allHref: "/fr/marketing-reseaux-sociaux/",
      servicios: [
        { title: "Réseaux Sociaux", desc: "Gestion professionnelle d'Instagram, LinkedIn, Facebook et TikTok.", href: "/fr/marketing-reseaux-sociaux/", icon: "📱" },
        { title: "Marketing de Contenu", desc: "Du contenu qui positionne votre marque comme référence.", href: "/fr/marketing-de-contenu/", icon: "✍️" },
        { title: "Création de Blog", desc: "Votre blog comme actif digital permanent.", href: "/fr/service-creation-blog/", icon: "📝" },
      ],
    },
    {
      id: "monetisation",
      tipo: "MONÉTISATION",
      objetivo: "Générez des revenus supplémentaires",
      emoji: "💰",
      allHref: "/fr/service-creation-blog/",
      servicios: [
        { title: "Blog de Monétisation", desc: "Créez un actif digital qui génère des revenus passifs.", href: "/fr/service-creation-blog/", icon: "💸" },
        { title: "E-commerce Participatif", desc: "Modèle hybride : nous construisons votre infrastructure.", href: "/fr/boutique-en-ligne/", icon: "🤝" },
      ],
    },
    {
      id: "croissance",
      tipo: "CROISSANCE",
      objetivo: "Amélioration constante basée sur les données",
      emoji: "📊",
      allHref: "/fr/analytique-web/",
      servicios: [
        { title: "Analytique Web", desc: "GA4, GTM et tableaux de bord métier. Chaque décision basée sur des données réelles.", href: "/fr/analytique-web/", icon: "📊" },
        { title: "IA Appliquée au Marketing", desc: "Nos propres protocoles IA intégrés dans chaque service.", href: "/fr/marketing-intelligence-artificielle/", icon: "🧠" },
        { title: "Audit SEO gratuit", desc: "Ce qui freine votre site sur Google, dans l'IA et sur la carte, et par où commencer. Gratuit, par e-mail sous 24 heures ouvrées.", href: "/fr/audit-digital/", icon: "🔬" },
      ],
    },
  ],
};


export function LangServicesTab({ lang }: { lang: string }) {
  const tabs = SERVICE_TABS_LANG[lang] ?? SERVICE_TABS_LANG.en;
  const isFr = lang === "fr";
  return (
    <ServicesTab
      tabs={tabs}
      allLabel={(tipo) => (isFr ? `Voir tous les services ${tipo.toLowerCase()}` : `View all ${tipo.toLowerCase()} services`)}
      hrefOf={(t) => (t as LangServiceTab).allHref ?? `/${lang}/`}
      objetivosLabel={isFr ? "Objectifs" : "Goals"}
    />
  );
}
