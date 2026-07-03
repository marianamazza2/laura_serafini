import { nav, site } from '@/data/content'

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="foot-brand">
              {site.brand}
              <span>_</span>
            </div>
            <p style={{ marginTop: 12, maxWidth: '26ch', fontSize: '.92rem' }}>
              {site.tagline}
            </p>
          </div>
          <div className="foot-col">
            <h4>Navegación</h4>
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="foot-col">
            <h4>Contacto</h4>
            <a href="#contacto">Reservar sesión</a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Laura · Arteterapia</span>
          <span>
            Sitio por <a href="#">MAZZMKT_</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
