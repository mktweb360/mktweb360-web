import type { Metadata } from "next";
import { ArticuloTendencia, metadataArticulo } from "@/components/blog/ArticuloTendencia";
import { ayudasDigitalizarPyme } from "@/lib/articulos-tendencia/ayudas-digitalizar-pyme";

export const metadata: Metadata = metadataArticulo(ayudasDigitalizarPyme, "es");

export default function Page() {
  return <ArticuloTendencia articulo={ayudasDigitalizarPyme} lang="es" />;
}
