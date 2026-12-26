import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { localbusinessDatosEstructurados } from "@/lib/articulos-tendencia/localbusiness-datos-estructurados";

// Plantilla compartida EN/FR (la carpeta FR reexporta esta página), como el resto de artículos traducidos.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return metadataArticulo(localbusinessDatosEstructurados, lang === "fr" ? "fr" : "en");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ArticuloTendencia articulo={localbusinessDatosEstructurados} lang={lang === "fr" ? "fr" : "en"} />;
}
