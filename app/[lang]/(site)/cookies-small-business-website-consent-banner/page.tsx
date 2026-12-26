import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { cookiesWebPyme } from "@/lib/articulos-tendencia/cookies-web-pyme";

// Plantilla compartida EN/FR (la carpeta FR reexporta esta página), como el resto de artículos traducidos.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return metadataArticulo(cookiesWebPyme, lang === "fr" ? "fr" : "en");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ArticuloTendencia articulo={cookiesWebPyme} lang={lang === "fr" ? "fr" : "en"} />;
}
