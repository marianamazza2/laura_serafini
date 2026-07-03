import { Reveal } from './Reveal'
import { Underline } from './Underline'

/* TODO: reemplazar los SVG placeholder por fotos reales de obras y del espacio,
   manteniendo el aspect-ratio y el border-radius de cada `.obra`. */

export function Gallery() {
  return (
    <section id="galeria" className="galeria">
      <div className="wrap">
        <Reveal className="gal-head">
          <div>
            <span className="eyebrow">Galería</span>
            <h2>
              El espacio y <Underline>las obras</Underline>
            </h2>
          </div>
          <p className="nota">
            Se comparten materiales, obras y el espacio de trabajo cuidando
            siempre la confidencialidad de cada proceso.
          </p>
        </Reveal>
        <Reveal className="grid-gal">
          <div className="obra tall">
            <svg viewBox="0 0 300 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="300" height="620" fill="#E3D5C0" />
              <path d="M40 120c80-50 150 20 90 110-50 76-30 150 40 180 60 26 40 120-40 130" fill="none" stroke="#C4744E" strokeWidth="14" strokeLinecap="round" />
              <circle cx="200" cy="200" r="60" fill="#DDA94E" opacity=".85" />
              <path d="M60 460c60 30 140 20 190-20" fill="none" stroke="#93A17E" strokeWidth="18" strokeLinecap="round" />
              <circle cx="120" cy="540" r="30" fill="#33302B" opacity=".8" />
            </svg>
            <span className="cap">Obra en proceso</span>
          </div>
          <div className="obra">
            <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="300" height="300" fill="#93A17E" />
              <circle cx="150" cy="150" r="90" fill="#F5EFE4" opacity=".85" />
              <circle cx="150" cy="150" r="46" fill="#C4744E" />
            </svg>
            <span className="cap">Círculos</span>
          </div>
          <div className="obra">
            <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="300" height="300" fill="#DDA94E" />
              <path d="M20 220c80-140 180-140 260 0" fill="none" stroke="#33302B" strokeWidth="12" strokeLinecap="round" />
              <path d="M20 160c80-120 180-120 260 0" fill="none" stroke="#A85B38" strokeWidth="10" strokeLinecap="round" />
            </svg>
            <span className="cap">Trazos</span>
          </div>
          <div className="obra">
            <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="300" height="300" fill="#33302B" />
              <rect x="40" y="40" width="100" height="220" rx="12" fill="#C4744E" />
              <rect x="160" y="90" width="100" height="170" rx="12" fill="#DDA94E" />
              <circle cx="90" cy="90" r="26" fill="#F5EFE4" />
            </svg>
            <span className="cap">Materiales</span>
          </div>
          <div className="obra">
            <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="300" height="300" fill="#E3D5C0" />
              <path d="M150 40c60 40 90 90 90 140s-40 80-90 80-90-30-90-80 30-100 90-140Z" fill="#93A17E" />
              <path d="M150 110c26 20 40 44 40 70s-18 44-40 44-40-18-40-44 14-50 40-70Z" fill="#DDA94E" />
            </svg>
            <span className="cap">El espacio</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
