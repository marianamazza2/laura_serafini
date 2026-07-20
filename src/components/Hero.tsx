import { site } from '@/data/content'
import { Underline } from './Underline'

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="reveal in">
          <span className="eyebrow">{site.eyebrow}</span>
          <h1>
            Un espacio para <Underline>habitarte</Underline> a través del arte.
          </h1>
          <p className="lead">
            No hace falta saber dibujar. Solo animarte a expresar lo que a veces
            no encuentra palabras.
          </p>
          <div className="hero-cta">
            <a href="#contacto" className="btn btn-primary">
              Reservar una sesión
            </a>
            <a href="#arteterapia" className="btn btn-ghost">
              Qué es la arteterapia
            </a>
          </div>
        </div>
        <div className="hero-art reveal in" aria-hidden="true">
          <svg viewBox="0 0 420 460" xmlns="http://www.w3.org/2000/svg">
            <path d="M210 30c95 0 165 60 165 165s-55 235-175 235S35 320 35 205 115 30 210 30Z" fill="#E3D5C0" />
            <path d="M120 150c50-40 130-30 160 20 34 56-4 120-58 150-70 39-150 5-160-60-7-48 20-88 58-110Z" fill="#93A17E" opacity=".85" />
            <path d="M235 120c46 8 84 52 74 104-9 47-56 78-104 70-9-2-8-4 2-9 40-20 66-58 60-104-4-32-20-55-42-70-8-5-2-8 10 9Z" fill="#C4744E" />
            <circle cx="150" cy="255" r="46" fill="#DDA94E" />
            <path d="M90 300c60 30 150 34 230-8" fill="none" stroke="#33302B" strokeWidth="5" strokeLinecap="round" opacity=".55" />
            <path d="M140 360c50 22 110 20 150-6" fill="none" stroke="#A85B38" strokeWidth="4" strokeLinecap="round" />
            <circle cx="285" cy="200" r="11" fill="#33302B" />
          </svg>
        </div>
      </div>
    </section>
  )
}
