import type { Metadata } from "next";
import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { emailMarketingLegal } from "@/lib/articulos-tendencia/email-marketing-legal";

export const metadata: Metadata = metadataArticulo(emailMarketingLegal, "es");

export default function Page() {
  return <ArticuloTendencia articulo={emailMarketingLegal} lang="es" />;
}
