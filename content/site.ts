/**
 * BORRADOR DE TEXTOS — landing de la agencia.
 *
 * Único archivo de copy del sitio. El tono está en borrador (tuteo, es-CO)
 * para que otra persona lo revise antes de pasar a producción.
 * No escribas frases en los componentes: edítalas aquí.
 *
 * Estado: borrador. Todavía no está validado.
 */

export const copyStatus = {
  status: "borrador" as const,
  note: "Borrador de textos. Pendiente de revisión de tono.",
};

export const site = {
  meta: {
    siteName: "Nataly Suárez",
    author: "Nataly Suárez Martínez",
    title: "Nataly Suárez | CRM, automatizaciones e IA aplicada en Bogotá",
    description:
      "Estudio de IA aplicada en Bogotá. Implementamos CRM, automatizaciones y asistentes para pequeños negocios. Pide una mini auditoría.",
    ogTitle: "CRM, automatizaciones e IA para pequeños negocios",
    ogDescription:
      "Nataly Suárez implementa CRM, automatizaciones e inteligencia artificial aplicada para equipos pequeños en Bogotá y en remoto.",
    ogAlt:
      "Nataly Suárez, estudio de IA aplicada en Bogotá: CRM, automatizaciones y asistentes para pequeños negocios.",
    keywords: [
      "CRM Bogotá",
      "automatización de procesos",
      "IA aplicada",
      "pequeños negocios",
      "HubSpot",
      "n8n",
      "Nataly Suárez",
    ],
  },
  nav: {
    mark: "NS",
    wordmark: "Nataly Suárez",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    skip: "Saltar al contenido",
    cta: "Radar de Visibilidad",
    links: [
      { href: "#servicios", label: "Servicios" },
      { href: "#proceso", label: "Proceso" },
      { href: "#casos", label: "Casos" },
      { href: "#acerca", label: "Acerca" },
      { href: "#preguntas", label: "Preguntas" },
    ],
  },
  hero: {
    eyebrow: "IA aplicada para pequeños negocios · Bogotá",
    titleBefore: "Ordena la venta",
    titlePayoff: "sin un equipo enorme.",
    subtitle:
      "Somos el estudio de Nataly Suárez. Implementamos CRM, automatizaciones e inteligencia artificial aplicada para que un negocio pequeño deje de depender del chat, la memoria y las hojas de cálculo.",
    primaryCta: "Pide tu Radar de Visibilidad",
    secondaryCta: "Ver casos",
    statsLabel: "Resultados de proyectos reales",
    statsNote: "Cifras de implementaciones anteriores. No son una promesa de campaña.",
    stats: [
      { value: "60%", label: "menos trabajo manual" },
      { value: "55%", label: "más leads en 4 meses" },
      { value: "4.2x", label: "ROAS en temporada alta" },
      { value: "110%", label: "del revenue del trimestre" },
    ],
    imageAlt: "",
  },
  marquee: [
    "Koopa",
    "Sheraton",
    "UDT",
    "Global Education and Migration",
    "Escala",
    "Aivo",
    "PEGASI",
    "Dev Senior Code",
    "Macin Home",
  ],
  services: {
    eyebrow: "Servicios",
    title: "Tres formas de ordenar el negocio",
    intro:
      "No hace falta contratar las tres. Empezamos por el proceso que hoy te quita más ventas o más horas.",
    items: [
      {
        title: "Implementación de CRM",
        summary:
          "Un pipeline que el equipo abre todos los días, no un software que se abandona a las dos semanas.",
        body: "Configuramos HubSpot, Escala, Pipedrive o Monday según cómo venden hoy: etapas, campos, responsables y vistas. Queda claro quién responde, qué sigue y cuándo un lead se enfría.",
        includes: [
          "Embudo y campos que sí se llenan",
          "Responsables y alertas de seguimiento",
          "Datos listos para medir, no solo para guardar",
        ],
      },
      {
        title: "Automatizaciones",
        summary: "El trabajo repetido pasa a un flujo. El equipo se queda con las conversaciones.",
        body: "Conectamos formularios, WhatsApp, correo y CRM con n8n o Make. La bienvenida, la asignación y los recordatorios dejan de depender de que alguien se acuerde.",
        includes: [
          "Flujos entre WhatsApp, correo y CRM",
          "Menos copiar y pegar entre herramientas",
          "Registro automático de lo que ya pasó",
        ],
      },
      {
        title: "IA aplicada",
        summary:
          "Asistentes dentro del proceso que ya tienes, no un piloto que vive en una presentación.",
        body: "Diseñamos agentes y chatbots que califican, responden preguntas frecuentes y dejan el resumen en el CRM. Pensado para equipos que no son técnicos.",
        includes: [
          "Calificación de leads en WhatsApp",
          "Respuestas con el contexto de tu oferta",
          "El historial queda en el CRM, no en un chat suelto",
        ],
      },
    ],
  },
  process: {
    eyebrow: "Cómo trabajamos",
    title: "De la conversación al sistema en uso",
    intro: "Cada etapa termina con algo concreto. No avanzamos a la siguiente si la anterior no quedó operando.",
    steps: [
      {
        number: "01",
        title: "Escuchamos el proceso",
        body: "Una conversación corta para ver dónde se pierden los leads, el tiempo o el seguimiento. Tú traes el problema; el estudio llega con preguntas.",
      },
      {
        number: "02",
        title: "Mini auditoría",
        body: "Te devolvemos un mapa del flujo, los huecos y una recomendación de por dónde empezar. Sin un paquete genérico ni una presentación inflada.",
      },
      {
        number: "03",
        title: "Implementamos por partes",
        body: "CRM, automatización o IA, en el orden que mueve el negocio. Cada parte queda funcionando antes de abrir la siguiente.",
      },
      {
        number: "04",
        title: "Te dejamos operando",
        body: "Documentación breve y una sesión con el equipo, para que el sistema no dependa de una sola persona.",
      },
    ],
  },
  cases: {
    eyebrow: "Casos",
    title: "Sistemas que ya están en producción",
    intro: "Los mismos criterios —pipeline visible, menos trabajo manual, seguimiento que no se enfría— aplicados en negocios distintos.",
    more: "Ver más",
    less: "Ver menos",
    photoCredit:
      "Fotografía de archivo (Pexels), con tratamiento de color. No son retratos del equipo ni de las marcas.",
    items: [
      {
        image: "/images/work-koopa.jpg",
        badge: "CRM y agente de IA",
        title: "Koopa — pipeline completo, automatizado",
        summary: "n8n · Make · ManyChat · WhatsApp Business API — 2025, activo",
        detail:
          "Flujos de punta a punta con n8n y Make, chatbots en ManyChat integrados a WhatsApp Business API y al CRM, y campañas orientadas a conversión. El pipeline de ventas quedó automatizado: −60% de trabajo manual y +55% de leads calificados en los primeros 4 meses.",
      },
      {
        image: "/images/work-sheraton.jpg",
        badge: "Fidelización",
        title: "Sheraton — CRM para huéspedes recurrentes",
        summary: "ROAS 4.2x en temporada alta — 2024, activo",
        detail:
          "CRM para huéspedes frecuentes, correos de bienvenida, reactivación y upselling, y campañas de temporada en Google Ads y Meta Ads. +18% de retención de huéspedes recurrentes, ROAS de 4.2x en temporada alta y +2.300 registros calificados en 5 meses.",
      },
      {
        image: "/images/work-udt.jpg",
        badge: "Marketing y SEO",
        title: "UDT y Global Education and Migration",
        summary: "Sitios, agentes de IA y ManyChat — 2026, junto a Dorian",
        detail:
          "Marketing y automatización para dos marcas, junto a Dorian, desde febrero de 2026: University Discovery Tours y Global Education and Migration. Sitios con SEO y GEO, agentes inteligentes y ManyChat para atender y calificar leads.",
      },
      {
        image: "/images/work-escala.jpg",
        badge: "Cuentas clave",
        title: "Escala SaaS — 110% del revenue del trimestre",
        summary: "Gestión de cuentas estratégicas — 2022–2023",
        detail:
          "Cuentas estratégicas, embudos de venta e implementación de CRM para el equipo comercial. +28% de retención de clientes, 110% de cumplimiento de revenue en el tercer trimestre de 2023 y −35% en el tiempo de respuesta.",
      },
    ],
  },
  about: {
    eyebrow: "Acerca",
    title: "Quién está detrás del estudio",
    image: "/images/about.jpg",
    imageAlt: "Fotografía de archivo: una persona trabaja con un portátil en una cafetería.",
    imageCredit: "Fotografía de archivo (Pexels). No es un retrato de Nataly.",
    paragraphs: [
      "Nataly Suárez Martínez acompaña a empresas B2B y B2C desde Bogotá. Lleva seis años entre marketing digital, growth y experiencia de cliente: CRM, automatización y campañas, con un criterio simple — si no se puede medir y el equipo no lo usa, no sirve.",
      "Hoy concentra esa experiencia en un estudio de IA aplicada para pequeños negocios. El trabajo sigue siendo cercano: entender el proceso, implementar por partes y dejar el sistema en manos de quien opera.",
    ],
    facts: [
      { label: "Base", value: "Bogotá D.C., Colombia — proyectos en remoto" },
      { label: "Idiomas", value: "Español nativo · Inglés B2" },
      { label: "Oficio", value: "CRM, automatización, growth y experiencia de cliente" },
    ],
    stackTitle: "Herramientas con las que ya opera",
    stack: [
      { label: "CRM", items: ["HubSpot", "Escala", "Pipedrive", "Monday.com"] },
      { label: "Automatización", items: ["n8n", "Make", "ActiveCampaign"] },
      { label: "Conversación", items: ["ManyChat", "WhatsApp API", "Aivo"] },
      { label: "Medición", items: ["Google Ads", "Meta Ads", "GA4"] },
    ],
  },
  faq: {
    eyebrow: "Preguntas",
    title: "Antes de escribirnos",
    intro: "Si tu caso no cabe en estas respuestas, escríbeme y lo vemos.",
    items: [
      {
        question: "¿Qué incluye la mini auditoría?",
        answer:
          "Una revisión de cómo entran, se registran y se siguen tus leads hoy. Sales con un diagnóstico breve: qué está flojo, qué conviene hacer primero y qué puede esperar.",
      },
      {
        question: "¿Para qué tipo de negocio es?",
        answer:
          "Equipos pequeños que ya venden y llevan el seguimiento en chats, hojas de cálculo o un CRM a medias. Si el proceso cabe en la cabeza de una sola persona, es buen momento para ordenarlo.",
      },
      {
        question: "¿Tengo que cambiar todas mis herramientas?",
        answer:
          "No. Partimos de lo que ya usas. Si hace falta un CRM distinto, lo decimos con la razón y el costo de seguir como estás.",
      },
      {
        question: "¿Trabajan solo en Bogotá?",
        answer:
          "La base está en Bogotá. Los proyectos se implementan en remoto con empresas en Colombia y fuera del país.",
      },
      {
        question: "¿Cuánto tarda?",
        answer:
          "La mini auditoría cabe en los días siguientes a la primera conversación. Un CRM o un flujo de automatización suele quedar en uso en unas pocas semanas, según qué tan definido esté el proceso.",
      },
      {
        question: "¿Qué pasa con los datos del formulario?",
        answer:
          "Los uso solo para hacer tu Radar y escribirte sobre él. No los vendo ni los sumo a una lista de correo. Si quieres que los borre, me escribes a natalysuarez54@gmail.com.",
      },
    ],
  },
  contact: {
    eyebrow: "Mini auditoría de visibilidad en IA",
    title: "Pide tu Radar de Visibilidad",
    intro:
      "Cuéntame de tu marca y a quién le vendes. Miro cómo apareces en ChatGPT, Claude, Grok, Perplexity y Google, y en 48 a 72 horas te entrego un informe con 3 a 5 recomendaciones.",
    emailLabel: "Correo",
    phoneLabel: "Teléfono",
    whatsappLabel: "WhatsApp",
    linkedinLabel: "LinkedIn",
    baseLabel: "Base",
    email: "natalysuarez54@gmail.com",
    phoneDisplay: "+57 322 644 9200",
    phoneE164: "+573226449200",
    whatsappUrl: "https://wa.me/573226449200",
    linkedin: "https://www.linkedin.com/in/nataly-suarez-marketingdigital",
    linkedinDisplay: "Perfil de LinkedIn",
    base: "Bogotá D.C., Colombia",
  },
  form: {
    requiredNote: "Los campos con asterisco son obligatorios.",
    honeypotLabel: "Fax",
    fields: {
      fullName: { label: "Nombre", placeholder: "Nombre y apellido" },
      email: { label: "Correo electrónico", placeholder: "tu@empresa.com" },
      company: { label: "Empresa", placeholder: "Nombre de la empresa" },
      phone: { label: "WhatsApp o teléfono", optional: "opcional", placeholder: "+57 300 000 0000" },
      problem: {
        label: "Proceso que quieres mejorar",
        placeholder: "Por ejemplo: los leads llegan por WhatsApp y nadie los registra en el CRM.",
      },
      consent:
        "Autorizo a Nataly Suárez Martínez a usar estos datos para hacer el Radar de Visibilidad y escribirme sobre esta solicitud, conforme a la Ley 1581 de 2012. Puedo pedir que los consulte, corrija o borre escribiendo a natalysuarez54@gmail.com.",
    },
    submit: "Pide tu Radar de Visibilidad",
    pending: "Enviando…",
    successTitle: "Recibí tu solicitud",
    successBody:
      "Gracias. Nataly revisa lo que contaste y te escribe al correo o al WhatsApp que dejaste.",
    errors: {
      summary: "Revisa los campos marcados para poder enviar la solicitud.",
      fullName: "Escribe tu nombre y apellido.",
      email: "Revisa el correo. Necesito uno válido para responderte.",
      company: "Cuéntame el nombre de la empresa.",
      phone: "Revisa el teléfono o déjalo en blanco.",
      problem: "Cuéntame en al menos una frase.",
      consent: "Necesito tu autorización para poder escribirte.",
      unavailable:
        "No pude recibir la solicitud en este momento. Escríbeme a natalysuarez54@gmail.com o por WhatsApp al +57 322 644 9200.",
      generic:
        "Algo falló al guardar la solicitud. Inténtalo de nuevo en unos minutos o escríbeme directamente.",
    },
  },
  footer: {
    lineBefore: "Tu próxima etapa, en",
    payoff: "escala",
    rights: "Nataly Suárez Martínez",
  },
  images: {
    hero: "/images/hero.jpg",
  },
} as const;
