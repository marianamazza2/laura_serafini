import { useState, type FormEvent } from 'react'
import { contacto, site } from '@/data/content'
import { Reveal } from './Reveal'
import { Underline } from './Underline'

// Endpoint de Formspree (formspree.io → el form → ID al final de la URL).
// El ID es público (viaja en cada envío), así que va en el código y no hace
// falta configurarlo en Vercel. VITE_FORMSPREE_ID en .env lo sobrescribe.
const FORMSPREE_ID =
  (import.meta.env.VITE_FORMSPREE_ID as string | undefined) || 'meajoovp'

type Status = 'idle' | 'loading' | 'ok' | 'error'

const REQUIRED = ['nombre', 'contacto']

export function Contacto() {
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMsg)}`

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    // Validación básica: marca en terracota los campos requeridos vacíos.
    let valid = true
    for (const name of REQUIRED) {
      const field = form.elements.namedItem(name) as
        | HTMLInputElement
        | HTMLTextAreaElement
        | null
      const filled = (data.get(name) as string | null)?.trim()
      if (field) field.style.borderColor = filled ? '' : '#C4744E'
      if (!filled) valid = false
    }
    if (!valid) return

    // Honeypot anti-spam: si un bot completa el campo oculto, cortamos en silencio.
    if ((data.get('_gotcha') as string | null)?.trim()) {
      setStatus('ok')
      form.reset()
      return
    }

    // Si el dato de contacto es un email, lo usamos como Reply-To para que Laura
    // pueda responder directo desde su casilla.
    const contactoVal = (data.get('contacto') as string | null)?.trim() ?? ''
    if (contactoVal.includes('@')) data.set('_replyto', contactoVal)

    if (!FORMSPREE_ID) {
      setErrorMsg(
        'El formulario aún no está configurado. Escribime por WhatsApp mientras tanto.',
      )
      setStatus('error')
      return
    }

    setStatus('loading')
    setErrorMsg('')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('ok')
        form.reset()
      } else {
        const body = (await res.json().catch(() => null)) as
          | { errors?: { message?: string }[] }
          | null
        setErrorMsg(
          body?.errors?.[0]?.message ??
            'No se pudo enviar. Probá de nuevo o escribime por WhatsApp.',
        )
        setStatus('error')
      }
    } catch {
      setErrorMsg(
        'No se pudo enviar. Revisá tu conexión o escribime por WhatsApp.',
      )
      setStatus('error')
    }
  }

  return (
    <section id="contacto" className="contacto">
      <div className="wrap contacto-grid">
        <Reveal className="contacto-intro">
          <span className="eyebrow">Escribime</span>
          <h2>
            Demos el <Underline>primer paso</Underline>
          </h2>
          <p className="lead">{contacto.lead}</p>
          {/* WhatsApp directo — visible en desktop dentro del intro */}
          <div className="wa-desktop">
            <a
              href={waHref}
              className="btn btn-wa"
              target="_blank"
              rel="noopener noreferrer"
            >
              Escribir por WhatsApp
            </a>
          </div>
        </Reveal>

        <Reveal className="contacto-card">
          {/* Selector de canal — visible en mobile. WhatsApp abre wa.me directo. */}
          <div className="chan-tabs">
            <span className="chan-tab on">Por formulario</span>
            <a
              href={waHref}
              className="chan-tab chan-tab-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Por WhatsApp
            </a>
          </div>

          {/* Panel formulario — siempre visible */}
          <div className="chan-panel form-panel on">
            <form onSubmit={handleSubmit} noValidate>
              {status === 'ok' ? (
                <div className="form-ok show" role="status">
                  <div className="tick" aria-hidden="true">
                    ✓
                  </div>
                  <h3>¡Gracias por escribir!</h3>
                  <p>
                    Recibí tu mensaje. Te respondo en menos de 24&nbsp;horas para
                    coordinar la primera sesión.
                  </p>
                </div>
              ) : (
                <>
                  {/* Asunto del email que recibe Laura */}
                  <input
                    type="hidden"
                    name="_subject"
                    value="Nueva consulta desde la web de Arteterapia"
                  />
                  {/* Honeypot anti-spam: oculto para personas, tentador para bots */}
                  <input
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ display: 'none' }}
                  />
                  <div className="field">
                    <label htmlFor="nombre">Nombre</label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      autoComplete="name"
                      required
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="contacto-dato">Email o WhatsApp</label>
                    <input
                      type="text"
                      id="contacto-dato"
                      name="contacto"
                      autoComplete="email"
                      required
                      placeholder="Cómo te contacto"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="motivo">
                      ¿Qué te trajo hasta acá? <span className="opt">(opcional)</span>
                    </label>
                    <textarea
                      id="motivo"
                      name="motivo"
                      placeholder="Ansiedad, un proceso personal, curiosidad…"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={status === 'loading'}
                  >
                    {status === 'loading' ? 'Enviando…' : 'Enviar'}
                  </button>
                  {status === 'error' && (
                    <p className="form-error" role="alert">
                      {errorMsg}
                    </p>
                  )}
                </>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
