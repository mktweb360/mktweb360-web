import type { Metadata } from "next";
import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { localbusinessDatosEstructurados } from "@/lib/articulos-tendencia/localbusiness-datos-estructurados";

export const metadata: Metadata = metadataArticulo(localbusinessDatosEstructurados, "es");

export default function Page() {
  return <ArticuloTendencia articulo={localbusinessDatosEstructurados} lang="es" />;
}
