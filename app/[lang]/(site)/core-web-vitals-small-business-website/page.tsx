import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { coreWebVitalsPyme } from "@/lib/articulos-tendencia/core-web-vitals-pyme";

// Plantilla compartida EN/FR (la carpeta FR reexporta esta página), como el resto de artículos traducidos.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return metadataArticulo(coreWebVitalsPyme, lang === "fr" ? "fr" : "en");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ArticuloTendencia articulo={coreWebVitalsPyme} lang={lang === "fr" ? "fr" : "en"} />;
}
