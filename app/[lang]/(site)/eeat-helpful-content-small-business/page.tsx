import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { eeatContenidoUtil } from "@/lib/articulos-tendencia/eeat-contenido-util";

// Plantilla compartida EN/FR (la carpeta FR reexporta esta página), como el resto de artículos traducidos.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return metadataArticulo(eeatContenidoUtil, lang === "fr" ? "fr" : "en");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ArticuloTendencia articulo={eeatContenidoUtil} lang={lang === "fr" ? "fr" : "en"} />;
}
