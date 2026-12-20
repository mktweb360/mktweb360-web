import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { accesibilidadWebTiendas } from "@/lib/articulos-tendencia/accesibilidad-web-tiendas";

// Plantilla compartida EN/FR (la carpeta FR reexporta esta página), como el resto de artículos traducidos.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return metadataArticulo(accesibilidadWebTiendas, lang === "fr" ? "fr" : "en");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ArticuloTendencia articulo={accesibilidadWebTiendas} lang={lang === "fr" ? "fr" : "en"} />;
}
