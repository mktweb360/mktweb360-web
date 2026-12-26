import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { informeMensualMarketing } from "@/lib/articulos-tendencia/informe-mensual-marketing";

// Plantilla compartida EN/FR (la carpeta FR reexporta esta página), como el resto de artículos traducidos.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return metadataArticulo(informeMensualMarketing, lang === "fr" ? "fr" : "en");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ArticuloTendencia articulo={informeMensualMarketing} lang={lang === "fr" ? "fr" : "en"} />;
}
