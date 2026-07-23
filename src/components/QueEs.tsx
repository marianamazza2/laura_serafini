import { beneficios, queEs } from '@/data/content'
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
          <p className="lead">{queEs.lead}</p>
          {queEs.parrafos.map((p) => (
            <p className="quees-parrafo" key={p.slice(0, 24)}>
              {p}
            </p>
          ))}
        </Reveal>
        <div className="cards">
          {beneficios.map((b) => (
            <Reveal key={b.num} className="card">
              <span className="card-check" aria-hidden="true">
                ✓
              </span>
              <span className="card-num" aria-hidden="true">
                {b.num}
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
