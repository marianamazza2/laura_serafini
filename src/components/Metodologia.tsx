import { modalidades, pasos } from '@/data/content'
import { Reveal } from './Reveal'
import { Underline } from './Underline'

export function Metodologia() {
  return (
    <section id="metodo" className="metodo">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">Cómo trabajo</span>
          <h2>
            Una sesión, <Underline>paso a paso</Underline>
          </h2>
          <p className="lead">
            No necesitás experiencia previa ni materiales. Cada encuentro sigue
            un ritmo cuidado para que te sientas en confianza desde el primer
            minuto.
          </p>
        </Reveal>
        <Reveal className="pasos">
          {pasos.map((p) => (
            <div className="paso" key={p.n}>
              <div className="p-n">{p.n}</div>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </div>
          ))}
        </Reveal>
        <Reveal className="modalidad">
          {modalidades.map((m) => (
            <span className="pill" key={m}>
              {m}
            </span>
          ))}
          <span>Sesiones de 60–75 min.</span>
        </Reveal>
      </div>
    </section>
  )
}
