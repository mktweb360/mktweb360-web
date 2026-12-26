import type { Metadata } from "next";
import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { ga4ConsentMode } from "@/lib/articulos-tendencia/ga4-consent-mode";

export const metadata: Metadata = metadataArticulo(ga4ConsentMode, "es");

export default function Page() {
  return <ArticuloTendencia articulo={ga4ConsentMode} lang="es" />;
}
