/* Fotos reales de cada momento de la sesión.
   Orden (izq → der) según los 4 pasos: Entrevista, Propuesta, Expresión, Reflexión. */

const fotos = [
  { src: '/assets/entrevista-1.webp', alt: 'Entrevista inicial' },
  { src: '/assets/propuesta1.webp', alt: 'Propuesta creativa' },
  { src: '/assets/dibujo 2.webp', alt: 'Momento de expresión' },
  { src: '/assets/ronda infantil.webp', alt: 'Reflexión compartida' },
]

export function PasoImg({ i }: { i: number }) {
  const foto = fotos[i % fotos.length]
  return <img src={foto.src} alt={foto.alt} loading="lazy" />
}
