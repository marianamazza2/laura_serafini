import { cita } from '@/data/content'
import { Reveal } from './Reveal'

export function Cita() {
  return (
    <section className="cita" aria-label="Cita">
      <div className="wrap">
        <Reveal>
          <blockquote>
            <p>“{cita.texto}”</p>
            <cite>— {cita.autor}</cite>
          </blockquote>
        </Reveal>
      </div>
    </section>
  )
}
