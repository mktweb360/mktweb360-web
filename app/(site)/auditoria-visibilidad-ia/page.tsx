import type { Metadata } from "next";
import { alternatesFor } from "@/lib/i18n/routes";
import { LandingAuditoriaIa, landingIaPath, LANDING_IA_BASE } from "@/components/landing/LandingAuditoriaIa";
import { LANDING_IA } from "@/lib/landing-ia-visibilidad";

// Landing orgánica (indexable, en sitemap): auditoría gratuita de visibilidad en IA. Decisión de José, 22/12/2026.
const t = LANDING_IA.es;
const URL = LANDING_IA_BASE + landingIaPath("es");

export const metadata: Metadata = {
  title: t.title,
  description: t.description,
  alternates: alternatesFor(landingIaPath("es")) ?? { canonical: URL },
  openGraph: {
    title: t.ogTitle,
    description: t.ogDescription,
    url: URL,
    images: [{ url: "/og-auditoria-visibilidad-ia.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <LandingAuditoriaIa lang="es" />;
}
