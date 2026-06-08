import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="site-logo">
          <div className="logo-gem" aria-hidden="true" />
          <span className="logo-text">
            Âmbar <span>&</span> Código
          </span>
        </Link>
        <span className="header-tagline">Blog de Tecnologia</span>
      </div>
    </header>
  );
}
