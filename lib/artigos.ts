import artigosData from "@/data/artigos.json";
import type { Artigo } from "@/types/artigo";

// Simula um pequeno delay de rede para demonstrar o async
const artigos: Artigo[] = artigosData as Artigo[];

export async function getArtigos(): Promise<Artigo[]> {
  return artigos;
}

export async function getArtigoPorSlug(slug: string): Promise<Artigo | undefined> {
  return artigos.find((a) => a.slug === slug);
}

export function formatarData(dataISO: string): string {
  const data = new Date(dataISO + "T00:00:00");
  return data.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
