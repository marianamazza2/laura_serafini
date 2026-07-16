import { useCallback, useEffect, useRef, useState } from 'react'
import { modalidades, pasos } from '@/data/content'
import { PasoImg } from './PasoImg'
import { Reveal } from './Reveal'
import { Underline } from './Underline'

export function Metodologia() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const scrollToIndex = useCallback((i: number) => {
    const track = trackRef.current
    if (!track) return
    const card = track.children[i] as HTMLElement | undefined
    if (card) {
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' })
    }
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const onScroll = () => {
      const cards = Array.from(track.children) as HTMLElement[]
      const center = track.scrollLeft + track.clientWidth / 2
      let idx = 0
      let best = Infinity
      cards.forEach((c, i) => {
        const cardCenter = c.offsetLeft - track.offsetLeft + c.clientWidth / 2
        const d = Math.abs(cardCenter - center)
        if (d < best) {
          best = d
          idx = i
        }
      })
      setActive(idx)
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => track.removeEventListener('scroll', onScroll)
  }, [])

  const go = (dir: number) =>
    scrollToIndex(Math.min(pasos.length - 1, Math.max(0, active + dir)))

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

        <Reveal className="pasos-slider">
          <div className="pasos-track" ref={trackRef}>
            {pasos.map((p, i) => (
              <article className="paso" key={p.n}>
                <div className="paso-img">
                  <PasoImg i={i} />
                </div>
                <div className="paso-body">
                  <div className="p-n">{p.n}</div>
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
              disabled={active === 0}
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
              disabled={active === pasos.length - 1}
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
