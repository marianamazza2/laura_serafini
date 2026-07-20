import { useCallback, useEffect, useRef, useState } from 'react'
import { modalidades, pasos } from '@/data/content'
import { PasoImg } from './PasoImg'
import { Reveal } from './Reveal'
import { Underline } from './Underline'

export function Metodologia() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  // Se calculan desde la posición real de scroll, no desde el índice: así las
  // flechas nunca quedan "muertas" en los extremos aunque las últimas cards no
  // puedan alinearse al borde (scroll topado en maxScroll).
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const scrollToIndex = useCallback((i: number) => {
    const track = trackRef.current
    if (!track) return
    const clamped = Math.max(0, Math.min(pasos.length - 1, i))
    const card = track.children[clamped] as HTMLElement | undefined
    if (card) {
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' })
    }
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const onScroll = () => {
      const cards = Array.from(track.children) as HTMLElement[]
      const maxScroll = track.scrollWidth - track.clientWidth
      setAtStart(track.scrollLeft <= 2)
      setAtEnd(track.scrollLeft >= maxScroll - 2)
      // Card cuyo borde izquierdo está más cerca del scroll actual.
      let idx = 0
      let best = Infinity
      cards.forEach((c, i) => {
        const left = c.offsetLeft - track.offsetLeft
        const d = Math.abs(left - track.scrollLeft)
        if (d < best) {
          best = d
          idx = i
        }
      })
      setActive(idx)
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    window.addEventListener('resize', onScroll)
    return () => {
      track.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Avanza/retrocede un card. scrollBy siempre mueve desde la posición actual,
  // así que funciona incluso partiendo del extremo (a diferencia de scrollTo,
  // que en las últimas cards topa siempre en el mismo maxScroll).
  const go = (dir: number) => {
    const track = trackRef.current
    if (!track) return
    const first = track.children[0] as HTMLElement | undefined
    const second = track.children[1] as HTMLElement | undefined
    const step =
      first && second
        ? second.offsetLeft - first.offsetLeft
        : (first?.offsetWidth ?? track.clientWidth)
    track.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  return (
    <section id="metodo" className="metodo">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">Cómo trabajo</span>
          <h2>
            <Underline>Una sesión</Underline>
          </h2>
          <p className="lead">
            No necesitás experiencia previa ni materiales. Cada encuentro sigue
            un ritmo cuidado para que te sientas en confianza desde el primer
            minuto.
          </p>
        </Reveal>

        <Reveal className="pasos-slider">
          <div className="pasos-track" ref={trackRef}>
            {pasos.map((p, i) => (
              <article className="paso" key={p.n}>
                <div className="paso-img">
                  <PasoImg i={i} />
                </div>
                <div className="paso-body">
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="pasos-nav">
            <button
              type="button"
              className="pasos-arrow"
              onClick={() => go(-1)}
              disabled={atStart}
              aria-label="Paso anterior"
            >
              ‹
            </button>
            <div className="pasos-dots">
              {pasos.map((p, i) => (
                <button
                  type="button"
                  key={p.n}
                  className={i === active ? 'dot on' : 'dot'}
                  onClick={() => scrollToIndex(i)}
                  aria-label={`Ir al paso ${i + 1}`}
                  aria-current={i === active}
                />
              ))}
            </div>
            <button
              type="button"
              className="pasos-arrow"
              onClick={() => go(1)}
              disabled={atEnd}
              aria-label="Paso siguiente"
            >
              ›
            </button>
          </div>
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
