import type { Metadata } from "next";
import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { seoLocalConversacional } from "@/lib/articulos-tendencia/seo-local-conversacional";

export const metadata: Metadata = metadataArticulo(seoLocalConversacional, "es");

export default function Page() {
  return <ArticuloTendencia articulo={seoLocalConversacional} lang="es" />;
}
