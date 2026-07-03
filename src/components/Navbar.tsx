import { nav, site } from '@/data/content'

export function Navbar() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <div className="brand">
          {site.brand}
          <span>_</span>
        </div>
        <nav className="nav-links" aria-label="Principal">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a href="#contacto" className="nav-cta">
          Reservar sesión
        </a>
      </div>
    </header>
  )
}
