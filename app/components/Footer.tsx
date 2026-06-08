export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span className="footer-logo">Âmbar & Código</span>
        <span className="footer-copy">© {year} — Todos os direitos reservados</span>
        <span className="footer-tech">Feito com Next.js 15 + App Router</span>
      </div>
    </footer>
  );
}
