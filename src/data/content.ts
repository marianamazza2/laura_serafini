/* ============================================================
   Contenido de la web — texto real provisto por Laura.
   Los valores marcados con TODO son placeholders a reemplazar
   (datos de contacto, fotos, Formspree).
   ============================================================ */

export const site = {
  brand: 'Laura', // TODO: apellido real de Laura si corresponde
  eyebrow: 'Arteterapia · Presencial & online', // TODO: confirmar si querés mostrar una ciudad
  email: 'laubserafini@gmail.com',
  whatsapp: '000000000', // TODO: número real de WhatsApp (formato internacional, sin +)
  whatsappMsg: 'Hola Laura, me gustaría saber más sobre las sesiones de Arteterapia',
  instagram: 'https://instagram.com', // TODO: perfil real de Instagram
  tagline:
    'Arteterapia para expresar, procesar y conocerte. Sesiones individuales y talleres, presencial y online.',
}

export const nav = [
  { label: 'Sobre mí', href: '#acerca' },
  { label: 'Arteterapia', href: '#arteterapia' },
  { label: 'Cómo trabajo', href: '#metodo' },
  { label: 'Galería', href: '#galeria' },
]

/* --- Sobre mí · Mi recorrido --- */
export const bio = [
  'Soy Laura, Instructora en Arteterapia, especializada en la Universidad de Buenos Aires (Facultad de Medicina) y acompaño a personas que atraviesan momentos de cambio, malestar emocional o búsqueda personal.',
  'Mi formación en arte, creatividad y salud enriquece la forma en que acompaño cada proceso.',
  'Llegué a Arteterapia a partir de mi propio recorrido creativo, dando lugar a este espacio de escucha, respeto y expresión, donde cada persona puede transitar su propio proceso.',
]

export const credenciales = [
  'Instructora en Arteterapia (UBA)',
  'Maestra y Profesora de Dibujo, Pintura y Diseño (ISA - UCES)',
  'Diseñadora Gráfica (UBA)',
  'Formación en Psicología',
]

/* --- Qué es la arteterapia --- */
export const queEs = {
  lead: 'Arteterapia es una disciplina que utiliza el lenguaje artístico como medio para acompañar procesos de transformación personal, favoreciendo el bienestar emocional.',
  parrafos: [
    'Lo esencial no es el resultado estético, sino el proceso artístico-expresivo y aquello que emerge durante la experiencia. Está dirigida a personas de todas las edades, sin necesidad de conocimientos previos.',
    'No reemplaza tratamientos médicos o psicológicos, sino que puede integrarse y complementarlos cuando forman parte del proceso de cada persona.',
  ],
}

export type Beneficio = { num: string; titulo: string; texto: string }

export const beneficios: Beneficio[] = [
  {
    num: '01',
    titulo: 'Expresar sin palabras',
    texto:
      'Encontrar un modo diferente de dar forma a emociones, pensamientos o experiencias que a veces cuesta nombrar.',
  },
  {
    num: '02',
    titulo: 'Procesar lo que pesa',
    texto:
      'Explorar emociones, situaciones o experiencias difíciles desde un espacio creativo, respetuoso y libre de juicios.',
  },
  {
    num: '03',
    titulo: 'Encontrar nuevas posibilidades',
    texto:
      'Identificar recursos y patrones que te permitan conocerte desde nuevas perspectivas a través del proceso creativo.',
  },
]

/* --- Cómo trabajo --- */
export const metodo = {
  titulo: 'Acompaño cada proceso',
  lead: 'Cada proceso es único. Por eso, adapto las propuestas a las necesidades y tiempos de cada persona. El objetivo no es interpretar una obra ni alcanzar un resultado estético, sino crear un espacio donde la experiencia artística favorezca la expresión, la reflexión y el encuentro con uno mismo.',
  inspiracion:
    'Me inspira la obra de Nise da Silveira, psiquiatra brasileña que transformó la comprensión de la salud mental al reconocer el valor terapéutico de la creatividad y la expresión artística.',
  sesionTitulo: '¿Cómo es una sesión?',
}

export type Paso = { n: string; titulo: string; texto: string }

export const pasos: Paso[] = [
  {
    n: '1',
    titulo: 'Entrevista',
    texto:
      'Un momento previo para conocer qué te trae a este espacio y definir la propuesta de trabajo.',
  },
  {
    n: '2',
    titulo: 'Propuesta',
    texto:
      'Una invitación a explorar una temática a través de diferentes recursos artísticos.',
  },
  {
    n: '3',
    titulo: 'Expresión',
    texto:
      'El momento central, en el que se desarrolla el proceso artístico-expresivo, respetando tus tiempos y necesidades.',
  },
  {
    n: '4',
    titulo: 'Reflexión',
    texto:
      'Un momento de cierre, en el que podés, si lo deseás, compartir lo vivido a través de la palabra oral o escrita.',
  },
]

export const modalidades = ['Individual', 'Grupal', 'Presencial', 'Virtual']

/* --- Galería · Algunos momentos del proceso --- */
export const galeria = {
  titulo: 'Algunos momentos del proceso',
  nota: 'Las imágenes compartidas cuentan con autorización y tienen un fin exclusivamente ilustrativo.',
  notaFuerte:
    'Todo lo producido y compartido durante las sesiones forma parte del proceso personal y se resguarda con absoluta confidencialidad.',
}

/* --- Contacto --- */
export const contacto = {
  lead: 'Si sentís que este espacio puede acompañarte, te invito a escribirme. Voy a responder tus consultas y orientarte para encontrar la modalidad que mejor se adapte a vos.',
}

/* --- Cita de cierre --- */
export const cita = {
  texto:
    'Lo que cura, fundamentalmente, es el estímulo de la creatividad. La creatividad es inherente a la vida.',
  autor: 'Nise da Silveira',
}
