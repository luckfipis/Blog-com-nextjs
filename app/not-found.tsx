import Link from "next/link";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="not-found">
        <div className="not-found-inner">
          <div className="not-found-code" aria-hidden="true">404</div>
          <h1 className="not-found-title">Página não encontrada</h1>
          <p className="not-found-desc">
            O conteúdo que você procura não existe ou foi movido.
          </p>
          <Link href="/" className="btn-primary">
            <span aria-hidden="true">←</span> Voltar ao início
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
