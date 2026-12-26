import type { Metadata } from "next";
import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { coreWebVitalsPyme } from "@/lib/articulos-tendencia/core-web-vitals-pyme";

export const metadata: Metadata = metadataArticulo(coreWebVitalsPyme, "es");

export default function Page() {
  return <ArticuloTendencia articulo={coreWebVitalsPyme} lang="es" />;
}
