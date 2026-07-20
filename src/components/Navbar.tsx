import { useEffect, useState } from 'react'
import { nav } from '@/data/content'
import { Logo } from './Logo'

export function Navbar() {
  const [open, setOpen] = useState(false)

  // Bloquea el scroll del body mientras el menú está abierto.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#top" className="brand-link" aria-label="Ir al inicio">
          <Logo />
        </a>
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
        <button
          type="button"
          className={open ? 'nav-burger open' : 'nav-burger'}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="nav-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        id="nav-mobile"
        className={open ? 'nav-mobile open' : 'nav-mobile'}
        hidden={!open}
      >
        <nav aria-label="Menú">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#contacto"
          className="btn btn-primary"
          onClick={() => setOpen(false)}
        >
          Reservar sesión
        </a>
      </div>
    </header>
  )
}
