import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { ga4ConsentMode } from "@/lib/articulos-tendencia/ga4-consent-mode";

// Plantilla compartida EN/FR (la carpeta FR reexporta esta página), como el resto de artículos traducidos.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return metadataArticulo(ga4ConsentMode, lang === "fr" ? "fr" : "en");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ArticuloTendencia articulo={ga4ConsentMode} lang={lang === "fr" ? "fr" : "en"} />;
}
