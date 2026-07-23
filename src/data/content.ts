/* ============================================================
   Contenido de la web — texto real provisto por Laura.
   Los valores marcados con TODO son placeholders a reemplazar
   (datos de contacto, fotos, Formspree).
   ============================================================ */

export const site = {
  brand: 'Laura', // TODO: apellido real de Laura si corresponde
  eyebrow: 'Arteterapia · Presencial & online', // TODO: confirmar si querés mostrar una ciudad
  email: 'hola@laura.com', // TODO: email real
  whatsapp: '000000000', // TODO: número real de WhatsApp (formato internacional, sin +)
  whatsappMsg: 'Hola Laura, me gustaría saber más sobre las sesiones de arteterapia',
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
  'Soy Laura, Instructora en Arteterapia, especializada en la Universidad de Buenos Aires (Facultad de Medicina), y acompaño a personas que atraviesan momentos de cambio, malestar o búsqueda personal.',
  'También soy Maestra y Profesora de Dibujo y Pintura (ISA – UCES), Diseñadora Gráfica (UBA) y actualmente me encuentro cursando la carrera de Psicología.',
  'Además, realicé numerosos cursos y talleres vinculados con el arte, la creatividad, la expresión y la salud, que enriquecen mi manera de acompañar cada proceso.',
  'Llegué a la arteterapia después de mi propio recorrido creativo. Fue allí donde descubrí que crear también puede ser una forma de conocerse, de elaborar experiencias y de encontrar nuevos recursos personales. Desde entonces acompaño a otras personas ofreciendo un espacio de escucha, respeto y creatividad, donde cada proceso pueda desarrollarse a su propio ritmo.',
]

export const credenciales = [
  'Instructora en Arteterapia (UBA)',
  'Maestra y Profesora de Dibujo y Pintura (ISA – UCES)',
  'Diseñadora Gráfica (UBA)',
  'Estudiante de Psicología',
]

/* --- Qué es la arteterapia --- */
export const queEs = {
  lead: 'La arteterapia es una disciplina que acompaña procesos de transformación personal a través de la creación artística. Utiliza los lenguajes artísticos como una vía para explorar emociones, pensamientos y vivencias que muchas veces resultan difíciles de expresar con palabras.',
  parrafos: [
    'No se trata de crear una obra con fines estéticos ni de aprender una técnica artística. Lo verdaderamente importante es el proceso creativo y aquello que surge durante la experiencia de crear. Pueden participar personas de todas las edades y no es necesario tener conocimientos previos de arte.',
    'La arteterapia puede ser una herramienta de crecimiento personal y bienestar. También puede acompañar a quienes atraviesan situaciones particulares o conviven con afecciones físicas o emocionales. En estos casos, no reemplaza los tratamientos médicos o psicológicos, sino que los complementa.',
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
  lead: 'Cada proceso es único. Por eso, las propuestas se adaptan a las necesidades, intereses y tiempos de cada persona. El objetivo no es interpretar una obra ni buscar resultados estéticos, sino generar un espacio donde el hacer artístico facilite la expresión, la reflexión y el encuentro con uno mismo.',
  inspiracion:
    'Encuentro una importante inspiración en la obra de Nise da Silveira (1905–1999), médica psiquiatra brasileña que transformó la forma de comprender la salud mental al reconocer el enorme valor terapéutico de la creatividad y la expresión artística.',
  sesionTitulo: '¿Cómo es una sesión?',
}

export type Paso = { n: string; titulo: string; texto: string }

export const pasos: Paso[] = [
  {
    n: '1',
    titulo: 'Encuadre',
    texto:
      'Un primer momento para conversar, conocer qué te trae a este espacio y definir la propuesta de trabajo.',
  },
  {
    n: '2',
    titulo: 'Momento de expresión',
    texto:
      'Se invita a crear utilizando distintos materiales y recursos artísticos, sin necesidad de experiencia previa.',
  },
  {
    n: '3',
    titulo: 'Producción artística',
    texto:
      'El proceso creativo se desarrolla libremente, respetando el ritmo y la forma de expresión de cada persona.',
  },
  {
    n: '4',
    titulo: 'Reflexión',
    texto:
      'Si la persona lo desea, compartimos una reflexión sobre lo vivido durante la experiencia, integrando aquello que surgió durante el proceso creativo.',
  },
]

export const modalidades = ['Individual', 'Grupal', 'Presencial', 'Online']

/* --- Galería · Algunos momentos del recorrido --- */
export const galeria = {
  titulo: 'Algunos momentos del recorrido',
  nota: 'Todo lo compartido y producido dentro del encuadre arteterapéutico es confidencial y forma parte del proceso personal de cada participante.',
}

/* --- Contacto --- */
export const contacto = {
  lead: 'Si estás buscando un espacio de expresión y acompañamiento, será un gusto responder tus consultas y orientarte sobre la modalidad que mejor se adapte a vos. Te invito a comunicarte conmigo para recibir más información sobre sesiones individuales o talleres.',
}

/* --- Cita de cierre --- */
export const cita = {
  texto:
    'Lo que cura, fundamentalmente, es el estímulo de la creatividad. La creatividad es inherente a la vida.',
  autor: 'Nise da Silveira',
}
