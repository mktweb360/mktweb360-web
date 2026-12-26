import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { whatsappBusinessMarketing } from "@/lib/articulos-tendencia/whatsapp-business-marketing";

// Plantilla compartida EN/FR (la carpeta FR reexporta esta página), como el resto de artículos traducidos.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return metadataArticulo(whatsappBusinessMarketing, lang === "fr" ? "fr" : "en");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ArticuloTendencia articulo={whatsappBusinessMarketing} lang={lang === "fr" ? "fr" : "en"} />;
}
