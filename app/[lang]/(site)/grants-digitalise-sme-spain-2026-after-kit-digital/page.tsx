import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { ayudasDigitalizarPyme } from "@/lib/articulos-tendencia/ayudas-digitalizar-pyme";

// Plantilla compartida EN/FR (la carpeta FR reexporta esta página), como el resto de artículos traducidos.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return metadataArticulo(ayudasDigitalizarPyme, lang === "fr" ? "fr" : "en");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ArticuloTendencia articulo={ayudasDigitalizarPyme} lang={lang === "fr" ? "fr" : "en"} />;
}
