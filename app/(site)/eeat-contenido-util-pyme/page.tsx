import type { Metadata } from "next";
import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { eeatContenidoUtil } from "@/lib/articulos-tendencia/eeat-contenido-util";

export const metadata: Metadata = metadataArticulo(eeatContenidoUtil, "es");

export default function Page() {
  return <ArticuloTendencia articulo={eeatContenidoUtil} lang="es" />;
}
