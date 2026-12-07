// Contenido del sitio. Todo el texto editable vive aquí.
// Los datos marcados con [completar] o que figuran como ejemplo deben
// reemplazarse por la información real antes de publicar.

export const site = {
  name: 'Leandro Fagundez',
  role: 'Estratega político digital',
  url: 'https://leandrofagundez.com',
  email: 'contacto@leandrofagundez.com',
  pressEmail: 'prensa@leandrofagundez.com',
  location: 'Montevideo · Buenos Aires · remoto',
  // Endpoint opcional del formulario (Formspree, Getform, etc.).
  // Si queda vacío, el formulario abre el correo del visitante con el mensaje ya armado.
  formEndpoint: '',
};

export const nav = [
  { href: '/quien-soy/', label: 'Perfil' },
  { href: '/que-hago/', label: 'Consultoría' },
  { href: '/conferencias/', label: 'Conferencias' },
  { href: '/libros/', label: 'Libros' },
  { href: '/trayectoria/', label: 'Trayectoria' },
  { href: '/contacto/', label: 'Contacto' },
];

export const social = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'X', href: 'https://x.com/' },
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'YouTube', href: 'https://www.youtube.com/' },
];

export const home = {
  statement:
    'Diseño estrategias digitales para gobiernos, partidos y candidaturas que necesitan ganar una conversación pública, no solo una campaña.',
  areas: [
    { href: '/quien-soy/', title: 'Perfil', text: 'Biografía, formación académica y actividad docente.' },
    { href: '/que-hago/', title: 'Consultoría', text: 'Áreas de trabajo y cómo se organiza una colaboración.' },
    { href: '/conferencias/', title: 'Conferencias', text: 'Temas, videos, próximas fechas y archivo de charlas.' },
    { href: '/libros/', title: 'Libros', text: 'Catálogo completo con una ficha por publicación.' },
    { href: '/trayectoria/', title: 'Trayectoria', text: 'Reconocimientos y premios recibidos.' },
    { href: '/contacto/', title: 'Contacto', text: 'Consultoría, invitaciones, prensa y pedidos de libros.' },
  ],
};

export const profile = {
  intro:
    'Soy estratega político digital. Trabajo en el punto donde se cruzan la comunicación de gobierno, las campañas electorales y el análisis de datos, ayudando a que las ideas lleguen a las personas correctas con el tono correcto.',
  bio: [
    'Comencé mi carrera en equipos de comunicación de campañas locales, donde aprendí que una estrategia digital solo funciona si está conectada con el territorio, con la agenda real de la gente y con un equipo capaz de sostenerla en el tiempo.',
    'Desde entonces he acompañado a candidaturas, gobiernos subnacionales, organizaciones de la sociedad civil y partidos políticos en distintos países de América Latina, en procesos electorales y en la gestión cotidiana de la comunicación pública.',
    'Mi trabajo combina investigación de opinión, planificación de mensajes, gestión de comunidades, publicidad digital y formación de equipos. Creo en la comunicación política como una herramienta para mejorar la conversación democrática, no para degradarla.',
  ],
  education: [
    { title: '[Completar] Licenciatura en Ciencia Política', place: 'Universidad [completar]', year: '[año]' },
    { title: '[Completar] Maestría en Comunicación Política', place: 'Universidad [completar]', year: '[año]' },
    { title: '[Completar] Especialización en Análisis de Datos', place: 'Institución [completar]', year: '[año]' },
  ],
  teaching: [
    { title: 'Comunicación política digital', place: 'Posgrado · Universidad [completar]', text: 'Profesor del módulo sobre estrategia en redes, segmentación y medición.' },
    { title: 'Campañas electorales contemporáneas', place: 'Diplomatura · Institución [completar]', text: 'Docente invitado. Planificación de campañas y gestión de crisis.' },
    { title: 'Talleres para equipos de gobierno', place: 'Formación in company', text: 'Programas a medida para áreas de prensa y comunicación institucional.' },
  ],
};

export const consulting = {
  intro:
    'Acompaño a equipos que necesitan ordenar su comunicación digital, preparar una campaña o responder a una crisis. Cada colaboración parte de un diagnóstico y termina con capacidades instaladas en el equipo propio.',
  areas: [
    { title: 'Estrategia de campaña', text: 'Posicionamiento, mensaje, calendario y arquitectura digital de la campaña, desde la precandidatura hasta el día de la elección.' },
    { title: 'Comunicación de gobierno', text: 'Planificación de la agenda pública, narrativa de gestión y comunicación de políticas para que se entiendan y se valoren.' },
    { title: 'Datos y escucha social', text: 'Investigación de opinión, monitoreo de conversación y tableros de seguimiento para decidir con evidencia.' },
    { title: 'Publicidad digital', text: 'Segmentación, creatividades y gestión de pauta con objetivos medibles y presupuestos responsables.' },
    { title: 'Gestión de crisis', text: 'Protocolos, vocerías y respuesta rápida ante desinformación o situaciones que comprometen la reputación.' },
    { title: 'Formación de equipos', text: 'Capacitación práctica para que el equipo de comunicación pueda sostener la estrategia sin depender de terceros.' },
  ],
  steps: [
    { title: 'Diagnóstico', text: 'Una o dos semanas para entender el contexto, la audiencia, los recursos disponibles y la situación digital actual.' },
    { title: 'Plan estratégico', text: 'Documento con objetivos, mensajes, canales, calendario e indicadores, acordado con la dirección del proyecto.' },
    { title: 'Implementación', text: 'Acompañamiento al equipo en la ejecución, con reuniones periódicas y ajustes basados en datos.' },
    { title: 'Evaluación y traspaso', text: 'Informe de resultados, aprendizajes y herramientas que quedan en manos del equipo.' },
  ],
  formats: [
    { title: 'Proyecto cerrado', text: 'Para una campaña o un objetivo concreto con fecha de inicio y de fin.' },
    { title: 'Asesoría continua', text: 'Acompañamiento mensual a la dirección de comunicación.' },
    { title: 'Intervención puntual', text: 'Auditoría, segunda opinión o respuesta ante una crisis.' },
  ],
};

export const talks = {
  intro:
    'Doy conferencias y clases magistrales para universidades, congresos, organismos públicos y organizaciones que quieren entender cómo está cambiando la política en la era digital.',
  topics: [
    { title: 'La campaña permanente', text: 'Por qué gobernar hoy exige comunicar todos los días y cómo hacerlo sin perder credibilidad.' },
    { title: 'Datos, algoritmos y voto', text: 'Qué pueden y qué no pueden hacer los datos en una campaña electoral.' },
    { title: 'Desinformación y democracia', text: 'Herramientas para que instituciones y candidaturas respondan a la desinformación.' },
    { title: 'Liderazgo en redes', text: 'Cómo construir una voz pública propia, coherente y sostenible.' },
  ],
  videos: [
    { title: 'Conferencia: la campaña permanente', place: '[Evento por confirmar]', href: 'https://www.youtube.com/' },
    { title: 'Entrevista: comunicación de gobierno en tiempos de redes', place: '[Medio por confirmar]', href: 'https://www.youtube.com/' },
    { title: 'Clase abierta: datos y estrategia electoral', place: '[Institución por confirmar]', href: 'https://www.youtube.com/' },
  ],
  upcoming: [
    { date: '2027-03-18', title: 'Congreso de comunicación política', place: '[Ciudad por confirmar]' },
    { date: '2027-05-06', title: 'Seminario sobre gobierno digital', place: '[Ciudad por confirmar]' },
  ],
  archive: [
    { date: '2026-10-22', title: 'Jornada sobre desinformación electoral', place: '[Ciudad]' },
    { date: '2026-06-11', title: 'Foro de liderazgo joven', place: '[Ciudad]' },
    { date: '2025-11-04', title: 'Congreso de consultores políticos', place: '[Ciudad]' },
    { date: '2025-08-19', title: 'Clase magistral en comunicación pública', place: '[Ciudad]' },
  ],
};

// Una ficha por libro: cada entrada genera /libros/<slug>/
export const books = [
  {
    slug: 'la-campana-permanente',
    title: 'La campaña permanente',
    subtitle: 'Gobernar y comunicar en la era de las redes',
    year: '[año]',
    publisher: 'Editorial [completar]',
    pages: '[000]',
    isbn: '[completar]',
    cover: '#0F1C2E',
    summary:
      'Un recorrido por los cambios que las plataformas digitales impusieron a la comunicación de gobierno, con herramientas prácticas para equipos que necesitan informar, rendir cuentas y sostener la confianza ciudadana.',
    contents: ['El fin del ciclo electoral', 'La agenda en tiempo real', 'Narrativa de gestión', 'Medir lo que importa'],
    buy: [{ label: 'Pedir ejemplares', href: '/contacto/?motivo=libros' }],
  },
  {
    slug: 'votos-y-algoritmos',
    title: 'Votos y algoritmos',
    subtitle: 'Datos, segmentación y estrategia electoral',
    year: '[año]',
    publisher: 'Editorial [completar]',
    pages: '[000]',
    isbn: '[completar]',
    cover: '#F3C623',
    summary:
      'Una guía para entender qué aportan realmente los datos a una campaña, cómo usarlos con criterio ético y cómo evitar las promesas mágicas de la tecnología electoral.',
    contents: ['Mitos de la campaña digital', 'Escuchar antes de hablar', 'Segmentar sin fragmentar', 'Ética y transparencia'],
    buy: [{ label: 'Pedir ejemplares', href: '/contacto/?motivo=libros' }],
  },
  {
    slug: 'responder-a-tiempo',
    title: 'Responder a tiempo',
    subtitle: 'Manual de crisis para equipos de comunicación pública',
    year: '[año]',
    publisher: 'Editorial [completar]',
    pages: '[000]',
    isbn: '[completar]',
    cover: '#566176',
    summary:
      'Protocolos, ejemplos y ejercicios para preparar a un equipo ante crisis reputacionales y campañas de desinformación, antes de que ocurran.',
    contents: ['Anatomía de una crisis', 'El protocolo mínimo', 'Vocerías', 'Después de la tormenta'],
    buy: [{ label: 'Pedir ejemplares', href: '/contacto/?motivo=libros' }],
  },
];

// Trayectoria. Reemplazar por los reconocimientos y premios reales.
export const recognitions = [
  { year: '[año]', title: '[Completar] Reconocimiento a la trayectoria en comunicación política', by: '[Institución otorgante]' },
  { year: '[año]', title: '[Completar] Distinción como docente destacado', by: '[Universidad]' },
  { year: '[año]', title: '[Completar] Mención de honor por aporte a la comunicación pública', by: '[Organismo]' },
];

export const awards = [
  { year: '[año]', title: '[Completar] Premio a la mejor campaña digital', by: '[Organización de premios]', text: 'Por la estrategia digital de [campaña].' },
  { year: '[año]', title: '[Completar] Premio a la innovación en comunicación de gobierno', by: '[Organización de premios]', text: 'Por el programa de comunicación de [gobierno].' },
  { year: '[año]', title: '[Completar] Premio al libro del año en comunicación política', by: '[Organización de premios]', text: 'Por «Votos y algoritmos».' },
];

export const milestones = [
  { year: '[año]', text: 'Primeras campañas locales como responsable de comunicación digital.' },
  { year: '[año]', text: 'Funda su consultora de estrategia política digital.' },
  { year: '[año]', text: 'Comienza a dar clases en programas de posgrado.' },
  { year: '[año]', text: 'Publica su primer libro.' },
  { year: '[año]', text: 'Asesora campañas y gobiernos en varios países de la región.' },
];

export const contactReasons = [
  { value: 'consultoria', label: 'Consultoría', text: 'Campañas, gobiernos y organizaciones.' },
  { value: 'invitacion', label: 'Invitación', text: 'Conferencias, clases y paneles.' },
  { value: 'prensa', label: 'Prensa', text: 'Entrevistas y pedidos de opinión.' },
  { value: 'libros', label: 'Libros', text: 'Ejemplares, presentaciones y ventas institucionales.' },
];
