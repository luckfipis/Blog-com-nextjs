export const dynamic = "force-static";

import type { Metadata } from "next";
import Link from "next/link";
import { getArtigos, formatarData } from "@/lib/artigos";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

export const metadata: Metadata = {
  title: "Âmbar & Código — Blog de Tecnologia",
  description:
    "Reflexões, tutoriais e análises sobre desenvolvimento web, design e o futuro da tecnologia no Brasil.",
};

export default async function HomePage() {
  const artigos = await getArtigos();

  return (
    <>
      <Header />

      <main>
        {/* Hero */}
        <section className="hero" aria-label="Apresentação do blog">
          <div className="hero-inner">
            <p className="hero-kicker">Blog de Tecnologia</p>
            <h1 className="hero-title">
              Ideias que <em>iluminam</em>
              <br />
              o código que conecta
            </h1>
            <p className="hero-desc">
              Reflexões aprofundadas sobre desenvolvimento web, design de
              produto e o futuro da tecnologia — escritas para quem constrói
              coisas que importam.
            </p>
          </div>
        </section>

        {/* Article listing */}
        <div className="main-content">
          <div className="section-header">
            <h2 className="section-title">Artigos</h2>
            <span className="section-count">{artigos.length} publicações</span>
          </div>

          <div className="artigos-grid">
            {artigos.map((artigo) => (
              <Link
                key={artigo.id}
                href={`/artigos/${artigo.slug}`}
                className="artigo-card"
                aria-label={`Ler artigo: ${artigo.titulo}`}
              >
                <div className="card-accent" aria-hidden="true" />
                <div className="card-body">
                  <div className="card-meta">
                    <span className="card-author">{artigo.autor}</span>
                    <time
                      className="card-date"
                      dateTime={artigo.dataPublicacao}
                    >
                      {formatarData(artigo.dataPublicacao)}
                    </time>
                  </div>
                  <h3 className="card-title">{artigo.titulo}</h3>
                  <p className="card-excerpt">{artigo.resumo}</p>
                </div>
                <div className="card-footer">
                  <span className="read-link">
                    Ler artigo
                    <span className="read-arrow" aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
