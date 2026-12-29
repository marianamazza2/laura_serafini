import { bio, credenciales } from '@/data/content'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section id="acerca">
      <div className="wrap acerca-grid">
        <Reveal className="retrato" aria-label="Foto de Laura">
          <img src="/assets/retrato%20LS.webp" alt="Retrato de Laura Serafini" loading="lazy" />
        </Reveal>
        <Reveal className="acerca-body">
          <span className="eyebrow">Sobre mí</span>
          <h2>Mi recorrido</h2>
          {bio.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Reveal>
        <Reveal className="cred">
          <div className="cred-pista">
            {/* El segundo grupo es una copia para el bucle continuo en mobile. */}
            {[false, true].map((copia) => (
              <div className="cred-grupo" key={String(copia)} aria-hidden={copia || undefined}>
                {credenciales.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
