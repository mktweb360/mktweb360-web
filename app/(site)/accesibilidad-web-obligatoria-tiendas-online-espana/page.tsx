import type { Metadata } from "next";
import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { accesibilidadWebTiendas } from "@/lib/articulos-tendencia/accesibilidad-web-tiendas";

export const metadata: Metadata = metadataArticulo(accesibilidadWebTiendas, "es");

export default function Page() {
  return <ArticuloTendencia articulo={accesibilidadWebTiendas} lang="es" />;
}
