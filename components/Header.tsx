"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { switcherFor } from "@/lib/i18n/routes";

// ─── Icon map (language-neutral) ─────────────────────────────────────────────
const I: Record<string, React.ReactNode> = {
  seo: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>,
  local: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.159.69.159 1.006 0Z"/></svg>,
  ads: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"/></svg>,
  gbp: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"/></svg>,
  geo: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"/></svg>,
  web: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0H3"/></svg>,
  store: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"/></svg>,
  shopware: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/></svg>,
  blog: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z"/></svg>,
  ia: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"/></svg>,
  social: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 0 1-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>,
  whatsapp: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V20.25a.75.75 0 0 0 1.28.53l3.58-3.58A48.29 48.29 0 0 0 11.25 17c.527 0 1.049-.022 1.566-.064"/></svg>,
  content: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>,
  email: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"/></svg>,
  analytics: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13.5l4.5-4.5 4 4L15 9l6 6"/></svg>,
  reputation: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"/></svg>,
  audit: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>,
  ecommerce: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"/></svg>,
  pricing: <svg className="w-5 h-5 shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581a2.25 2.25 0 003.182 0l4.318-4.318a2.25 2.25 0 000-3.182L11.16 3.66A2.25 2.25 0 009.568 3zM6 6h.008v.008H6V6z"/></svg>,
};

// ─── Nav content per language ─────────────────────────────────────────────────
type NavService = { key: string; label: string; href: string; desc: string };
type NavGroup = { group: string; services: NavService[] };
type NavContent = {
  home: string;
  home_href: string;
  servicesLabel: string;
  about: string;
  about_href: string;
  cases: string | null;
  cases_href: string | null;
  blog: string;
  blog_href: string;
  contact: string;
  contact_href: string;
  groups: NavGroup[];
};

const NAV: Record<string, NavContent> = {
  es: {
    home: "Inicio",
    home_href: "/",
    servicesLabel: "Servicios",
    about: "Nosotros",
    about_href: "/nosotros/",
    cases: "Casos",
    cases_href: "/casos/",
    blog: "Blog",
    blog_href: "/blog/",
    contact: "Contacto",
    contact_href: "/contacto/",
    groups: [
      {
        group: "Visibilidad",
        services: [
          { key: "seo",       label: "SEO Posicionamiento",     href: "/seo-posicionamiento-web-organico/",        desc: "Posicionamiento orgánico en Google" },
          { key: "local",     label: "SEO Local",               href: "/seo-local/",                               desc: "Clientes de tu zona en Google Maps" },
          { key: "audit",     label: "Consultor SEO",           href: "/consultor-seo/",                           desc: "Diagnóstico, estrategia y plan priorizado" },
          { key: "pricing",   label: "Cuánto cuesta el SEO",    href: "/precios-seo/",                             desc: "Qué influye y presupuesto a medida" },
          { key: "ads",       label: "SEM / Google Ads",        href: "/sem-publicidad-ppc/",                      desc: "Resultados desde el primer día" },
          { key: "gbp",       label: "Google Business Profile", href: "/google-business-profile/",                 desc: "Visibilidad local en Google Maps" },
          { key: "geo",       label: "GEO — IA Search",         href: "/geo-posicionamiento-ia/",                  desc: "Aparece en ChatGPT y Perplexity" },
        ],
      },
      {
        group: "Presencia",
        services: [
          { key: "web",       label: "Diseño Web",              href: "/diseno-de-paginas-web/",                   desc: "Webs que convierten visitas" },
          { key: "store",     label: "Tiendas Online",          href: "/diseno-de-paginas-web/diseno-tiendas-online/", desc: "Sin comisiones ni licencias" },
          { key: "shopware",  label: "Marketing Shopware",      href: "/marketing-shopware/",                      desc: "Marketing para tu tienda Shopware" },
          { key: "blog",      label: "Blog para Monetización",  href: "/blog-para-monetizacion/",                  desc: "Ingresos pasivos con AdSense y afiliados" },
          { key: "ia",        label: "IA en Marketing",         href: "/ia-aplicada-al-marketing/",                desc: "Protocolos propios de IA" },
        ],
      },
      {
        group: "Comunidad",
        services: [
          { key: "social",    label: "Redes Sociales",          href: "/smm-social-media-marketing/",              desc: "Gestión profesional de tus redes" },
          { key: "whatsapp",  label: "WhatsApp Marketing",      href: "/whatsapp-marketing/",                      desc: "Campañas y automatización con API oficial" },
          { key: "content",   label: "Marketing de Contenidos", href: "/marketing-de-contenidos/",                 desc: "Contenido que posiciona y atrae" },
        ],
      },
      {
        group: "Crecimiento",
        services: [
          { key: "email",     label: "Email Marketing",         href: "/email-marketing/",                         desc: "ROI demostrado en cada envío" },
          { key: "analytics", label: "Analítica Web",           href: "/analitica-web/",                           desc: "Datos que generan decisiones" },
          { key: "reputation",label: "Reputación Online",       href: "/reputacion-online/",                       desc: "Gestión de reseñas e imagen digital" },
          { key: "audit",     label: "Auditoría SEO gratuita",  href: "/auditoria-digital/",                       desc: "SEO, IA y ficha de Google en 24 h" },
          { key: "ecommerce", label: "Ecommerce con Participación", href: "/ecommerce-dropshipping-con-participacion/", desc: "Dropshipping sin riesgo de stock" },
        ],
      },
    ],
  },

  en: {
    home: "Home",
    home_href: "/en/",
    servicesLabel: "Services",
    about: "About",
    about_href: "/en/about/",
    cases: null,
    cases_href: null,
    blog: "Blog",
    blog_href: "/en/blog/",
    contact: "Contact",
    contact_href: "/en/contact/",
    groups: [
      {
        group: "Visibility",
        services: [
          { key: "seo",       label: "SEO Positioning",         href: "/en/seo-web-positioning/",                  desc: "Organic positioning on Google" },
          { key: "local",     label: "Local SEO",               href: "/en/local-seo-services/",                   desc: "Clients in your area on Google Maps" },
          { key: "audit",     label: "SEO Consultant",          href: "/en/seo-consultant/",                       desc: "Diagnosis, strategy and a prioritised plan" },
          { key: "pricing",   label: "How much SEO costs",      href: "/en/seo-pricing/",                          desc: "What drives it and a tailored quote" },
          { key: "ads",       label: "Google Ads",              href: "/en/google-ads-management/",                desc: "Results from day one" },
          { key: "gbp",       label: "Google Business Profile", href: "/en/google-business-profile-service/",   desc: "Local visibility on Google Maps" },
          { key: "geo",       label: "GEO — AI Search",         href: "/en/geo-generative-engine-optimization/",   desc: "Appear in ChatGPT and Perplexity" },
        ],
      },
      {
        group: "Presence",
        services: [
          { key: "web",       label: "Web Design",              href: "/en/web-design/",                           desc: "Websites that convert visitors" },
          { key: "store",     label: "Online Store",            href: "/en/online-store/",                         desc: "No commissions or licences" },
          { key: "blog",      label: "Blog Creation",           href: "/en/blog-creation-service/",                desc: "Passive income with AdSense" },
          { key: "ia",        label: "AI in Marketing",         href: "/en/ai-applied-marketing/",                 desc: "Proprietary AI protocols" },
        ],
      },
      {
        group: "Community",
        services: [
          { key: "social",    label: "Social Media",            href: "/en/social-media-marketing/",              desc: "Professional social media management" },
          { key: "whatsapp",  label: "WhatsApp Marketing",      href: "/en/whatsapp-marketing-service/",           desc: "Campaigns and automation with the official API" },
          { key: "content",   label: "Content Marketing",       href: "/en/content-marketing/",                    desc: "Content that positions and attracts" },
        ],
      },
      {
        group: "Growth",
        services: [
          { key: "email",     label: "Email Marketing",         href: "/en/email-marketing-campaigns/",              desc: "Proven ROI in every send" },
          { key: "analytics", label: "Web Analytics",           href: "/en/web-analytics/",                        desc: "Data that drives decisions" },
          { key: "reputation",label: "Online Reputation",       href: "/en/online-reputation/",         desc: "Review and digital image management" },
          { key: "audit",     label: "Free SEO Audit",          href: "/en/digital-audit/",                        desc: "SEO, AI and Google profile in 24 h" },
          { key: "ecommerce", label: "Ecommerce Partnership",   href: "/en/ecommerce-no-commissions/",             desc: "Dropshipping without stock risk" },
        ],
      },
    ],
  },

  fr: {
    home: "Accueil",
    home_href: "/fr/",
    servicesLabel: "Services",
    about: "À propos",
    about_href: "/fr/about/",
    cases: null,
    cases_href: null,
    blog: "Blog",
    blog_href: "/fr/blog/",
    contact: "Contact",
    contact_href: "/fr/contact/",
    groups: [
      {
        group: "Visibilité",
        services: [
          { key: "seo",       label: "Référencement SEO",       href: "/fr/positionnement-seo/",                   desc: "Positionnement organique sur Google" },
          { key: "local",     label: "SEO Local",               href: "/fr/local-seo-services/",                   desc: "Clients de votre zone sur Google Maps" },
          { key: "audit",     label: "Consultant SEO",          href: "/fr/consultant-seo/",                       desc: "Diagnostic, stratégie et plan priorisé" },
          { key: "pricing",   label: "Combien coûte le SEO",    href: "/fr/tarifs-seo/",                           desc: "Ce qui le fait varier et devis sur mesure" },
          { key: "ads",       label: "Google Ads",              href: "/fr/gestion-google-ads/",                   desc: "Résultats dès le premier jour" },
          { key: "gbp",       label: "Google Business Profile", href: "/fr/gestion-google-business-profile/",      desc: "Visibilité locale sur Google Maps" },
          { key: "geo",       label: "GEO — IA Search",         href: "/fr/geo-optimisation-moteurs-generatifs/",  desc: "Apparaissez dans ChatGPT et Perplexity" },
        ],
      },
      {
        group: "Présence",
        services: [
          { key: "web",       label: "Création de Site Web",    href: "/fr/creation-site-web/",                    desc: "Sites qui convertissent" },
          { key: "store",     label: "Boutique en Ligne",       href: "/fr/boutique-en-ligne/",                    desc: "Sans commissions ni licences" },
          { key: "blog",      label: "Création de Blog",        href: "/fr/service-creation-blog/",                desc: "Revenus passifs avec AdSense" },
          { key: "ia",        label: "IA en Marketing",         href: "/fr/marketing-intelligence-artificielle/",  desc: "Protocoles IA propriétaires" },
        ],
      },
      {
        group: "Communauté",
        services: [
          { key: "social",    label: "Réseaux Sociaux",         href: "/fr/marketing-reseaux-sociaux/",              desc: "Gestion professionnelle de vos réseaux" },
          { key: "whatsapp",  label: "WhatsApp Marketing",      href: "/fr/service-whatsapp-marketing/",           desc: "Campagnes et automatisation via l'API officielle" },
          { key: "content",   label: "Marketing de Contenu",    href: "/fr/marketing-de-contenu/",                 desc: "Contenu qui positionne et attire" },
        ],
      },
      {
        group: "Croissance",
        services: [
          { key: "email",     label: "Email Marketing",         href: "/fr/campagnes-email-marketing/",            desc: "ROI prouvé à chaque envoi" },
          { key: "analytics", label: "Analytique Web",          href: "/fr/analytique-web/",                       desc: "Données qui guident les décisions" },
          { key: "reputation",label: "Réputation en Ligne",     href: "/fr/reputation-en-ligne/",          desc: "Gestion d'avis et image digitale" },
          { key: "audit",     label: "Audit SEO gratuit",       href: "/fr/audit-digital/",                        desc: "SEO, IA et fiche Google en 24 h" },
          { key: "ecommerce", label: "E-commerce Participatif", href: "/fr/boutique-en-ligne-sans-commissions/",   desc: "Dropshipping sans risque de stock" },
        ],
      },
    ],
  },
};

// ─── Component ────────────────────────────────────────────────────────────────
export function Header({ lang }: { lang?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const currentLang = lang ?? "es";

  // Home (ES/EN/FR): cabecera transparente sobre la imagen del hero hasta que se hace scroll.
  const isHome = pathname === "/" || /^\/(en|fr)\/?$/.test(pathname);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);
  const transparent = isHome && !scrolled && !menuOpen && !servicesOpen;

  const nav = NAV[currentLang] ?? NAV.es;
  const allServices = nav.groups.flatMap((g) => g.services);

  // Language switcher URLs
  const switcher = switcherFor(pathname);
  const getLangUrl = (target: string): string | null => {
    const match = switcher.find((s) => s.lang === target);
    if (match) return match.url;
    return target === currentLang ? pathname : null;
  };
  const esUrl = getLangUrl("es");
  const enUrl = getLangUrl("en");
  const frUrl = getLangUrl("fr");

  return (
    <header
      className={`${isHome ? "fixed inset-x-0" : "sticky"} top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 border-b ${
        transparent
          ? "bg-transparent border-transparent text-white [text-shadow:0_1px_3px_rgba(15,28,46,0.6)]"
          : "bg-[#0f1c2e]/95 backdrop-blur-md border-white/10 text-white shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href={nav.home_href}>
          {transparent ? (
            <Image
              src="/logo-mw360-blanco.png"
              alt="Mkt Web 360 — Agencia de Marketing Digital"
              width={162}
              height={45}
              priority
              sizes="162px"
            />
          ) : (
            // Con la barra en azul oscuro se muestra el icono de marca (el mismo que el favicon).
            <Image
              src="/icono-mw360.png"
              alt="Mkt Web 360 — Agencia de Marketing Digital"
              width={42}
              height={42}
              priority
              sizes="42px"
              className="rounded-full ring-1 ring-white/15"
            />
          )}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href={nav.home_href} className="hover:text-accent-500 transition-colors">{nav.home}</Link>

          {/* Services mega-menu */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
            style={{ paddingBottom: servicesOpen ? "8px" : "0" }}
          >
            <button className="flex items-center gap-1 hover:text-accent-500 transition-colors" aria-expanded={servicesOpen} aria-haspopup="true">
              {nav.servicesLabel} <span className="text-xs">▾</span>
            </button>
            {/* Siempre en el HTML (solo se oculta): si se pinta solo al abrirlo, los buscadores no ven ningún enlace a servicios. */}
              <div
                className={`absolute left-1/2 -translate-x-1/2 w-[860px] bg-white text-primary-700 [text-shadow:none] border border-gray-200 rounded-2xl shadow-xl py-6 px-6 z-50 transition-opacity ${servicesOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}
                style={{ top: "calc(100% - 2px)" }}
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <div className="grid grid-cols-4 gap-6">
                  {nav.groups.map((group) => (
                    <div key={group.group}>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 px-1">{group.group}</p>
                      <div className="space-y-1">
                        {group.services.map((s) => (
                          <Link
                            key={s.key + s.href}
                            href={s.href}
                            className="flex items-start gap-2 px-2 py-2 rounded-xl hover:bg-primary-50 transition-colors group"
                          >
                            <div className="mt-0.5 shrink-0">{I[s.key]}</div>
                            <div>
                              <div className="text-sm font-semibold text-primary-700 group-hover:text-accent-500 transition-colors leading-tight">{s.label}</div>
                              <div className="text-xs text-gray-400 mt-0.5 leading-tight">{s.desc}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
          </div>

          <Link href={nav.about_href} className="hover:text-accent-500 transition-colors">{nav.about}</Link>
          {nav.cases_href && (
            <Link href={nav.cases_href} className="hover:text-accent-500 transition-colors">{nav.cases}</Link>
          )}
          <Link href={nav.blog_href} className="hover:text-accent-500 transition-colors">{nav.blog}</Link>

          {/* Language switcher */}
          <div className="relative group">
            <button className={`flex items-center gap-1.5 border rounded-full px-3 py-1.5 text-sm font-semibold transition-colors border-white/40 text-white hover:border-white`}>
              {currentLang === "es" ? "🇪🇸" : currentLang === "en" ? "🇬🇧" : "🇫🇷"}
              <span className="uppercase">{currentLang}</span>
              <svg className="w-3 h-3 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg>
            </button>
            <div className="absolute right-0 top-full mt-1 [text-shadow:none] bg-white border border-gray-200 rounded-xl shadow-lg py-1 min-w-[130px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              {esUrl ? (
                <Link href={esUrl} className={`flex items-center gap-2 px-4 py-2 text-sm hover:bg-primary-50 transition-colors ${currentLang === "es" ? "text-primary-600 font-bold" : "text-gray-600"}`}>
                  <span>🇪🇸</span> <span>Español</span>
                </Link>
              ) : (
                <span aria-disabled="true" title="No disponible en español" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 cursor-not-allowed">
                  <span>🇪🇸</span> <span>Español</span>
                </span>
              )}
              {enUrl ? (
                <Link href={enUrl} className={`flex items-center gap-2 px-4 py-2 text-sm hover:bg-primary-50 transition-colors ${currentLang === "en" ? "text-primary-600 font-bold" : "text-gray-600"}`}>
                  <span>🇬🇧</span> <span>English</span>
                </Link>
              ) : (
                <span aria-disabled="true" title="Not available in English" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 cursor-not-allowed">
                  <span>🇬🇧</span> <span>English</span>
                </span>
              )}
              {frUrl ? (
                <Link href={frUrl} className={`flex items-center gap-2 px-4 py-2 text-sm hover:bg-primary-50 transition-colors ${currentLang === "fr" ? "text-primary-600 font-bold" : "text-gray-600"}`}>
                  <span>🇫🇷</span> <span>Français</span>
                </Link>
              ) : (
                <span aria-disabled="true" title="Non disponible en français" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 cursor-not-allowed">
                  <span>🇫🇷</span> <span>Français</span>
                </span>
              )}
            </div>
          </div>

          <Link
            href={nav.contact_href}
            className="bg-accent-500 text-white px-4 py-2 rounded-full hover:bg-accent-600 transition-colors"
          >
            {nav.contact}
          </Link>
        </nav>

        {/* Mobile burger */}
        <button
          className="md:hidden p-2 text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          <span className="block w-5 h-0.5 bg-current mb-1"></span>
          <span className="block w-5 h-0.5 bg-current mb-1"></span>
          <span className="block w-5 h-0.5 bg-current"></span>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white text-primary-700 [text-shadow:none] border-t border-gray-200 px-4 py-4">
          <nav className="flex flex-col gap-3 text-sm font-medium">
            <Link href={nav.home_href} onClick={() => setMenuOpen(false)} className="hover:text-accent-500">{nav.home}</Link>
            <div>
              <button
                className="flex items-center gap-1 hover:text-accent-500 w-full"
                onClick={() => setServicesOpen(!servicesOpen)}
              >
                {nav.servicesLabel} <span className="text-xs">▾</span>
              </button>
              {servicesOpen && (
                <div className="pl-4 mt-2 flex flex-col gap-2">
                  {allServices.map((s) => (
                    <Link key={s.key + s.href} href={s.href} onClick={() => setMenuOpen(false)} className="flex items-center gap-2 text-gray-600 hover:text-accent-500">
                      {I[s.key]}{s.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link href={nav.about_href} onClick={() => setMenuOpen(false)} className="hover:text-accent-500">{nav.about}</Link>
            {nav.cases_href && (
              <Link href={nav.cases_href} onClick={() => setMenuOpen(false)} className="hover:text-accent-500">{nav.cases}</Link>
            )}
            <Link href={nav.blog_href} onClick={() => setMenuOpen(false)} className="hover:text-accent-500">{nav.blog}</Link>

            {/* Mobile language switcher */}
            <div className="pt-2 border-t border-gray-100">
              <p className="text-xs text-gray-400 font-medium mb-2 px-1">Idioma / Language</p>
              <div className="flex gap-2">
                {esUrl ? (
                  <Link href={esUrl} onClick={() => setMenuOpen(false)} className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${currentLang === "es" ? "bg-primary-600 text-white" : "border border-gray-200 text-gray-600 hover:border-primary-400"}`}>
                    🇪🇸 ES
                  </Link>
                ) : (
                  <span aria-disabled="true" className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold border border-gray-100 text-gray-300 cursor-not-allowed">🇪🇸 ES</span>
                )}
                {enUrl ? (
                  <Link href={enUrl} onClick={() => setMenuOpen(false)} className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${currentLang === "en" ? "bg-primary-600 text-white" : "border border-gray-200 text-gray-600 hover:border-primary-400"}`}>
                    🇬🇧 EN
                  </Link>
                ) : (
                  <span aria-disabled="true" className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold border border-gray-100 text-gray-300 cursor-not-allowed">🇬🇧 EN</span>
                )}
                {frUrl ? (
                  <Link href={frUrl} onClick={() => setMenuOpen(false)} className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${currentLang === "fr" ? "bg-primary-600 text-white" : "border border-gray-200 text-gray-600 hover:border-primary-400"}`}>
                    🇫🇷 FR
                  </Link>
                ) : (
                  <span aria-disabled="true" className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold border border-gray-100 text-gray-300 cursor-not-allowed">🇫🇷 FR</span>
                )}
              </div>
            </div>

            <Link
              href={nav.contact_href}
              onClick={() => setMenuOpen(false)}
              className="bg-accent-500 text-white px-4 py-2 rounded-full text-center hover:bg-accent-600"
            >
              {nav.contact}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
