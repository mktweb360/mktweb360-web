import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { rgpdWebPyme } from "@/lib/articulos-tendencia/rgpd-web-pyme";

// Plantilla compartida EN/FR (la carpeta FR reexporta esta página), como el resto de artículos traducidos.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return metadataArticulo(rgpdWebPyme, lang === "fr" ? "fr" : "en");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ArticuloTendencia articulo={rgpdWebPyme} lang={lang === "fr" ? "fr" : "en"} />;
}
