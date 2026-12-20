import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { emailMarketingLegal } from "@/lib/articulos-tendencia/email-marketing-legal";

// Plantilla compartida EN/FR (la carpeta FR reexporta esta página), como el resto de artículos traducidos.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return metadataArticulo(emailMarketingLegal, lang === "fr" ? "fr" : "en");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ArticuloTendencia articulo={emailMarketingLegal} lang={lang === "fr" ? "fr" : "en"} />;
}
