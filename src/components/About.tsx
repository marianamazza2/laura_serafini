import { bio, credenciales } from '@/data/content'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section id="acerca">
      <div className="wrap acerca-grid">
        <Reveal className="retrato" aria-label="Foto de Laura (placeholder)">
          {/* TODO: reemplazar el SVG por una foto real de Laura */}
          <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="400" height="500" fill="#E3D5C0" />
            <circle cx="200" cy="205" r="92" fill="#C4744E" opacity=".9" />
            <path d="M70 500c0-90 58-150 130-150s130 60 130 150Z" fill="#93A17E" />
            <path d="M40 120c70 40 250 40 320-10" fill="none" stroke="#DDA94E" strokeWidth="8" strokeLinecap="round" opacity=".7" />
          </svg>
          <span className="tag">Foto de Laura</span>
        </Reveal>
        <Reveal className="acerca-body">
          <span className="eyebrow">Acerca de mí</span>
          <h2>Hola, soy Laura</h2>
          {bio.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <div className="cred">
            {credenciales.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
