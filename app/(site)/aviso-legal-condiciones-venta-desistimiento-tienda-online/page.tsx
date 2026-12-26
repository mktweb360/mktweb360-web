import type { Metadata } from "next";
import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { avisoLegalDesistimiento } from "@/lib/articulos-tendencia/aviso-legal-desistimiento";

export const metadata: Metadata = metadataArticulo(avisoLegalDesistimiento, "es");

export default function Page() {
  return <ArticuloTendencia articulo={avisoLegalDesistimiento} lang="es" />;
}
