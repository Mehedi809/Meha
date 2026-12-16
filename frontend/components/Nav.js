import Link from 'next/link';

export default function Nav() {
  return (
    <header className="nav">
      <div className="container">
        <Link href="/" className="brand">
          <img src="/logo.png" alt="MEHA logo" />
          <span>MEHA</span>
        </Link>
        <nav className="nav-links">
          <Link href="/" className="hide-m">Home</Link>
          <Link href="/#services" className="hide-m">Services</Link>
          <Link href="/contact" className="btn btn-primary">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
