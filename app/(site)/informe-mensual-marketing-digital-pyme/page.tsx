import type { Metadata } from "next";
import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { informeMensualMarketing } from "@/lib/articulos-tendencia/informe-mensual-marketing";

export const metadata: Metadata = metadataArticulo(informeMensualMarketing, "es");

export default function Page() {
  return <ArticuloTendencia articulo={informeMensualMarketing} lang="es" />;
}
