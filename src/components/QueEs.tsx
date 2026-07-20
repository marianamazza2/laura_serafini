import { beneficios } from '@/data/content'
import { Reveal } from './Reveal'
import { Underline } from './Underline'

export function QueEs() {
  return (
    <section id="arteterapia" className="quees">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">Qué es</span>
          <h2>
            El arte es el <Underline>medio</Underline>, no el fin.
          </h2>
          <p className="lead">
            La arteterapia es un proceso terapéutico donde usás la creación
            —pintar, dibujar, modelar— como puente hacia lo que sentís. No se
            trata de hacer algo lindo, sino de habilitar un canal distinto al de
            las palabras.
          </p>
        </Reveal>
        <div className="cards">
          {beneficios.map((b) => (
            <Reveal key={b.num} className="card">
              <span className="card-check" aria-hidden="true">
                ✓
              </span>
              <h3>{b.titulo}</h3>
              <p>{b.texto}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
