import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArtigos, getArtigoPorSlug, formatarData } from "@/lib/artigos";
import { Header } from "@/app/components/Header";
import { Footer } from "@/app/components/Footer";

// SSG: gera as rotas estáticas em build time
export async function generateStaticParams() {
  const artigos = await getArtigos();
  return artigos.map((artigo) => ({ slug: artigo.slug }));
}

// SEO dinâmico por artigo
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artigo = await getArtigoPorSlug(slug);

  if (!artigo) {
    return {
      title: "Artigo não encontrado",
      description: "O artigo que você procura não existe.",
    };
  }

  return {
    title: artigo.titulo,
    description: artigo.resumo,
    authors: [{ name: artigo.autor }],
    openGraph: {
      title: artigo.titulo,
      description: artigo.resumo,
      type: "article",
      publishedTime: artigo.dataPublicacao,
      authors: [artigo.autor],
    },
    twitter: {
      card: "summary_large_image",
      title: artigo.titulo,
      description: artigo.resumo,
    },
  };
}

export default async function ArtigoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artigo = await getArtigoPorSlug(slug);

  if (!artigo) {
    notFound();
  }

  // Divide o conteúdo em parágrafos pelo \n\n
  const paragrafos = artigo.conteudo.split("\n\n").filter(Boolean);

  return (
    <>
      <Header />

      <main className="artigo-page">
        {/* Article hero */}
        <section className="artigo-hero" aria-label="Cabeçalho do artigo">
          <div className="artigo-hero-inner">
            <Link href="/" className="back-link" aria-label="Voltar para a página inicial">
              <span aria-hidden="true">←</span> Todos os artigos
            </Link>

            <div className="artigo-meta">
              <span className="artigo-author-badge">
                <span aria-hidden="true">✦</span>
                {artigo.autor}
              </span>
              <time
                className="artigo-date-badge"
                dateTime={artigo.dataPublicacao}
              >
                {formatarData(artigo.dataPublicacao)}
              </time>
            </div>

            <h1 className="artigo-title">{artigo.titulo}</h1>

            <p className="artigo-resumo">{artigo.resumo}</p>
          </div>
        </section>

        {/* Article body */}
        <article className="artigo-content-wrap">
          <div className="artigo-divider" aria-hidden="true">
            <div className="divider-line" />
            <div className="divider-gem" />
            <div className="divider-line" />
          </div>

          <div className="artigo-body">
            {paragrafos.map((paragrafo, index) => (
              <p key={index} className="artigo-paragraph">
                {paragrafo}
              </p>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
