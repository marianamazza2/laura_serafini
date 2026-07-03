/* ============================================================
   Contenido de la web — extraído del mockup.
   Los valores marcados con TODO son placeholders a reemplazar
   con los datos reales de Laura.
   ============================================================ */

export const site = {
  brand: 'Laura', // TODO: apellido real de Laura si corresponde
  eyebrow: 'Arteterapia · Barcelona & online',
  email: 'hola@laura.com', // TODO: email real
  whatsapp: '000000000', // TODO: número real de WhatsApp (formato internacional, sin +)
  whatsappMsg: 'Hola Laura, me gustaría saber más sobre las sesiones',
  instagram: 'https://instagram.com', // TODO: perfil real de Instagram
  tagline: 'Arteterapia para expresar, procesar y conocerte. Barcelona & online.',
}

export const nav = [
  { label: 'Acerca de mí', href: '#acerca' },
  { label: 'Arteterapia', href: '#arteterapia' },
  { label: 'Cómo trabajo', href: '#metodo' },
  { label: 'Galería', href: '#galeria' },
]

/* --- Acerca de mí --- */
// TODO: reemplazar por la bio real de Laura
export const bio = [
  'Soy arteterapeuta y acompaño a personas que atraviesan momentos de cambio, ansiedad o búsqueda personal. En mis sesiones el arte no se juzga ni se evalúa: es un lenguaje para poner afuera lo que a veces cuesta decir.',
  'Llegué a la arteterapia después de mi propio proceso creativo, y desde entonces creo profundamente que crear es una forma de conocerse. Mi trabajo es sostener un espacio seguro donde puedas explorar sin presión y a tu ritmo.',
]

// TODO: credenciales reales
export const credenciales = [
  'Arteterapeuta certificada',
  'Formación en artes visuales',
  '+6 años acompañando procesos',
]

/* --- Qué es la arteterapia (cards) --- */
export type Beneficio = { num: string; titulo: string; texto: string }

export const beneficios: Beneficio[] = [
  {
    num: '01',
    titulo: 'Expresar sin palabras',
    texto: 'Poné afuera emociones que cuesta nombrar. La imagen dice lo que todavía no sabés cómo contar.',
  },
  {
    num: '02',
    titulo: 'Procesar lo que pesa',
    texto: 'Transitá ansiedad, duelos, transiciones y estrés desde un lugar más amable con vos misma.',
  },
  {
    num: '03',
    titulo: 'Conocerte mejor',
    texto: 'Descubrí patrones, recursos y partes tuyas que aparecen cuando dejás de controlar el resultado.',
  },
]

/* --- Metodología (paso a paso) --- */
export type Paso = { n: string; titulo: string; texto: string }

export const pasos: Paso[] = [
  { n: 'i.', titulo: 'Encuadre', texto: 'Conversamos sobre cómo llegás y qué te gustaría explorar ese día.' },
  { n: 'ii.', titulo: 'Propuesta creativa', texto: 'Te invito a una consigna simple con la técnica que mejor te acompañe.' },
  { n: 'iii.', titulo: 'Producción', texto: 'Creás a tu ritmo, sin corrección ni juicio. El proceso importa más que la obra.' },
  { n: 'iv.', titulo: 'Reflexión', texto: 'Miramos juntas lo que surgió y qué te dice sobre este momento.' },
]

export const modalidades = ['Individual', 'Grupal', 'Presencial · Barcelona', 'Online']

/* --- Galería --- */
// TODO: reemplazar los SVG placeholder por fotos reales (mantener aspect-ratio y border-radius)
export type Obra = { caption: string; tall?: boolean }

export const obras: Obra[] = [
  { caption: 'Obra en proceso', tall: true },
  { caption: 'Círculos' },
  { caption: 'Trazos' },
  { caption: 'Materiales' },
  { caption: 'El espacio' },
]
