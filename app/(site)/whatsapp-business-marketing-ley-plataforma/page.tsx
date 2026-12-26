import type { Metadata } from "next";
import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { whatsappBusinessMarketing } from "@/lib/articulos-tendencia/whatsapp-business-marketing";

export const metadata: Metadata = metadataArticulo(whatsappBusinessMarketing, "es");

export default function Page() {
  return <ArticuloTendencia articulo={whatsappBusinessMarketing} lang="es" />;
}
