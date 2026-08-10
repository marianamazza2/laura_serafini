import { site } from '@/data/content'
import { Underline } from './Underline'

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-intro reveal in">
          <span className="eyebrow">{site.eyebrow}</span>
          <h1>
            Un espacio para <Underline>habitarte</Underline> a través del arte
          </h1>
          <p className="lead">
            El arte habla allí donde las palabras no alcanzan…
          </p>
        </div>
        <div className="hero-art reveal in">
          <img
            src="/assets/portada materiales.webp"
            alt="Materiales de Arteterapia"
            width={420}
            height={460}
            loading="eager"
          />
        </div>
        <div className="hero-cta reveal in">
          <a href="#contacto" className="btn btn-primary">
            Reservar una sesión
          </a>
          <a href="#arteterapia" className="btn btn-ghost">
            ¿Qué es Arteterapia?
          </a>
        </div>
      </div>
    </section>
  )
}
