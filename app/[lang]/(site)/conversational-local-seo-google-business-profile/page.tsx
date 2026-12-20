import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { seoLocalConversacional } from "@/lib/articulos-tendencia/seo-local-conversacional";

// Plantilla compartida EN/FR (la carpeta FR reexporta esta página), como el resto de artículos traducidos.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return metadataArticulo(seoLocalConversacional, lang === "fr" ? "fr" : "en");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ArticuloTendencia articulo={seoLocalConversacional} lang={lang === "fr" ? "fr" : "en"} />;
}
