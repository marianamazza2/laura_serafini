import { nav, site } from '@/data/content'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-intro">
            <div className="foot-brand">
              <Logo />
            </div>
            <p className="foot-tagline">{site.tagline}</p>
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
      </div>
    </footer>
  )
}
