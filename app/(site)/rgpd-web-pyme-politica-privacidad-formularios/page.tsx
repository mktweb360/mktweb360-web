import type { Metadata } from "next";
import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { rgpdWebPyme } from "@/lib/articulos-tendencia/rgpd-web-pyme";

export const metadata: Metadata = metadataArticulo(rgpdWebPyme, "es");

export default function Page() {
  return <ArticuloTendencia articulo={rgpdWebPyme} lang="es" />;
}
