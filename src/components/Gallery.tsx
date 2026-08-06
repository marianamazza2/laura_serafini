import { galeria } from '@/data/content'
import { Reveal } from './Reveal'
import { Underline } from './Underline'

/* TODO: reemplazar los SVG placeholder por fotos reales de talleres y encuentros
   de arteterapia, manteniendo el aspect-ratio y el border-radius de cada `.obra`. */

export function Gallery() {
  return (
    <section id="galeria" className="galeria">
      <div className="wrap">
        <Reveal className="gal-head">
          <div>
            <span className="eyebrow">Galería</span>
            <h2>
              Algunos momentos del <Underline>proceso</Underline>
            </h2>
          </div>
          <p className="nota">
            {galeria.nota} <strong>{galeria.notaFuerte}</strong>
          </p>
        </Reveal>
        <Reveal className="grid-gal">
          <div className="obra tall">
            <img src="/assets/mandalas.webp" alt="Mandalas" loading="lazy" />
          </div>
          <div className="obra">
            <img src="/assets/corporal.webp" alt="Expresión corporal" loading="lazy" />
          </div>
          <div className="obra">
            <img src="/assets/virtual.webp" alt="Encuentros online" loading="lazy" />
          </div>
          <div className="obra">
            <img src="/assets/grupo%20pintando.webp" alt="Encuentro grupal" loading="lazy" />
          </div>
          <div className="obra">
            <img src="/assets/arcilla.webp" alt="Trabajo con arcilla" loading="lazy" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
