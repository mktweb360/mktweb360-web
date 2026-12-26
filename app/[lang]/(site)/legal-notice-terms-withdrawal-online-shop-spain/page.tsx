import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { avisoLegalDesistimiento } from "@/lib/articulos-tendencia/aviso-legal-desistimiento";

// Plantilla compartida EN/FR (la carpeta FR reexporta esta página), como el resto de artículos traducidos.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return metadataArticulo(avisoLegalDesistimiento, lang === "fr" ? "fr" : "en");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ArticuloTendencia articulo={avisoLegalDesistimiento} lang={lang === "fr" ? "fr" : "en"} />;
}
