/* TODO: reemplazar estos SVG placeholder por fotos reales de cada momento de la
   sesión (manteniendo el aspect-ratio 16/10 y el border-radius del contenedor). */

const variantes = [
  // 1 · Encuadre — círculos en conversación
  <svg key="0" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="400" height="250" fill="#E3D5C0" />
    <circle cx="150" cy="125" r="66" fill="#C4744E" opacity=".9" />
    <circle cx="250" cy="125" r="46" fill="#93A17E" />
    <path d="M40 200c90-40 230-40 320 0" fill="none" stroke="#33302B" strokeWidth="8" strokeLinecap="round" opacity=".5" />
  </svg>,
  // 2 · Propuesta creativa — trazos y consigna
  <svg key="1" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="400" height="250" fill="#DDA94E" />
    <path d="M30 180c90-130 250-130 340 0" fill="none" stroke="#A85B38" strokeWidth="12" strokeLinecap="round" />
    <path d="M30 130c90-110 250-110 340 0" fill="none" stroke="#F5EFE4" strokeWidth="9" strokeLinecap="round" opacity=".9" />
    <circle cx="200" cy="70" r="26" fill="#33302B" opacity=".85" />
  </svg>,
  // 3 · Producción — materiales en el espacio
  <svg key="2" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="400" height="250" fill="#93A17E" />
    <rect x="60" y="60" width="110" height="150" rx="14" fill="#C4744E" />
    <rect x="200" y="100" width="110" height="110" rx="14" fill="#DDA94E" />
    <circle cx="115" cy="55" r="24" fill="#F5EFE4" />
  </svg>,
  // 4 · Reflexión — mirada compartida
  <svg key="3" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="400" height="250" fill="#33302B" />
    <path d="M200 40c70 46 100 74 100 116 0 30-44 54-100 54s-100-24-100-54c0-42 30-70 100-116Z" fill="#93A17E" />
    <circle cx="200" cy="150" r="34" fill="#DDA94E" />
    <circle cx="200" cy="150" r="14" fill="#33302B" />
  </svg>,
]

export function PasoImg({ i }: { i: number }) {
  return variantes[i % variantes.length]
}
