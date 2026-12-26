import type { Metadata } from "next";
import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { cookiesWebPyme } from "@/lib/articulos-tendencia/cookies-web-pyme";

export const metadata: Metadata = metadataArticulo(cookiesWebPyme, "es");

export default function Page() {
  return <ArticuloTendencia articulo={cookiesWebPyme} lang="es" />;
}
