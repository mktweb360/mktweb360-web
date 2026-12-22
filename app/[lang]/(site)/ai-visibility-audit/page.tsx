import { alternatesFor } from "@/lib/i18n/routes";
import { LandingAuditoriaIa, landingIaPath, LANDING_IA_BASE } from "@/components/landing/LandingAuditoriaIa";
import { LANDING_IA, type LangIa } from "@/lib/landing-ia-visibilidad";

// /en/ai-visibility-audit/ y /fr/audit-visibilite-ia/ (la carpeta FR reexporta este módulo).
function langOf(lang: string): LangIa {
  return lang === "fr" ? "fr" : "en";
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const l = langOf(lang);
  const t = LANDING_IA[l];
  const path = landingIaPath(l);
  const url = LANDING_IA_BASE + path;
  return {
    title: t.title,
    description: t.description,
    alternates: alternatesFor(path) ?? { canonical: url },
    openGraph: {
      title: t.ogTitle,
      description: t.ogDescription,
      url,
      images: [{ url: `/og-auditoria-visibilidad-ia-${l}.jpg`, width: 1200, height: 630 }],
    },
  };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <LandingAuditoriaIa lang={langOf(lang)} />;
}
