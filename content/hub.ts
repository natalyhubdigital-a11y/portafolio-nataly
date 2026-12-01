/**
 * BORRADOR DE TEXTOS — hub de IA LAB Latam (fase 1).
 *
 * Todo lo que está en este archivo es texto nuevo, pendiente de revisión
 * de Writing. El tono sigue al Radar: tuteo, es-CO, cálido y directo.
 * No hay precios nuevos: el único precio publicado sigue en content/radar.ts.
 * El del Radar de Leads, el de la mentoría y el de las implementaciones
 * se nombran como «por confirmar» o no se publican.
 *
 * Los textos ya revisados (oferta del Radar, canales, preguntas, proceso)
 * no se copian aquí: las páginas los importan de content/radar.ts y content/site.ts.
 */

import { hubNav } from "./nav.ts";
import { site } from "./site.ts";

export const hubCopyStatus = {
  status: "borrador" as const,
  note: "Textos nuevos del hub, pendientes de revisión de Writing.",
};

export const hub = {
  meta: {
    siteName: "IA LAB Latam",
    title: "IA LAB Latam | Soluciones agénticas de Nataly Suárez",
    description:
      "Hub de soluciones agénticas para profesionales, pymes, SaaS, startups y empresas en Colombia y Latam. El primer paso es un diagnóstico: visibilidad o leads.",
    ogTitle: "Un hub de soluciones agénticas, según el dolor",
    ogDescription:
      "Primero el diagnóstico. Después, el pilar que cierra el hueco. Nataly Suárez, IA LAB Latam, desde Bogotá.",
    keywords: [
      "IA LAB Latam",
      "soluciones agénticas",
      "Radar de Visibilidad",
      "Radar de Leads",
      "CRM",
      "auditoría",
      "Nataly Suárez",
    ],
  },
  nav: hubNav,
  hero: {
    eyebrow: "IA LAB Latam · Bogotá",
    titleBefore: "Soluciones agénticas",
    titlePayoff: "según el dolor.",
    subtitle:
      "Este es mi hub para profesionales, pymes, SaaS, startups y empresas en Colombia y Latam. El primer paso es un diagnóstico: el que ataca tu dolor. Después viene el pilar que cierra el hueco que encontró el informe.",
    secondaryCta: "Ver los diagnósticos",
  },
  start: {
    eyebrow: "Cómo empezamos",
    title: "Dos diagnósticos, según el dolor",
    intro:
      "Si el dolor es aparecer, entra por el Radar de Visibilidad. Si el dolor es el lead, el CRM o el proceso, entra por el Radar de Leads. Si todavía no está claro, compara los dos y elige.",
    compareCta: "Ver qué mide cada uno",
    painsTitle: "Según el dolor",
    pains: [
      {
        pain: "La marca no aparece, o aparece mal, en ChatGPT, Claude, Grok, Perplexity o Google.",
        diagnostic: "Radar de Visibilidad",
        href: "/radar",
        pillar: "SEO, GEO y agentes",
      },
      {
        pain: "Publicas, pero eso no construye autoridad ni trae leads de lo que publicas.",
        diagnostic: "Radar de Visibilidad",
        href: "/radar",
        pillar: "Contenido para empresas",
      },
      {
        pain: "Los leads viven en Excel, en chats o en un CRM que nadie usa. No se sabe de dónde vienen ni quién cierra.",
        diagnostic: "Radar de Leads",
        href: "/radar-leads",
        pillar: "Leads, CRM y procesos",
      },
      {
        pain: "Hay pauta en varias redes, el inbox está partido y el lead no tiene seguimiento.",
        diagnostic: "Radar de Leads",
        href: "/radar-leads",
        pillar: "Anuncios e inbox unificado",
      },
      {
        pain: "Quieres un agente, una asesoría o una app, y el proceso todavía no está claro.",
        diagnostic: "El diagnóstico que encaje",
        href: "/contacto",
        pillar: "Auditorías y mentoría, o apps",
      },
    ],
  },
  leads: {
    name: "Radar de Leads",
    cardCta: "Ver el Radar de Leads",
    pageCta: "Pedir el Radar de Leads",
    contactCta: "Ir a contacto",
    summary:
      "Una mini auditoría de CRM, leads y procesos. Miro de dónde salen tus leads, si el CRM se usa, cuánto tardas en responder y qué de eso se puede automatizar.",
    delivery:
      "El plazo previsto es de 48 a 72 horas, con un informe y 3 a 5 recomendaciones. Es el mismo tipo de entrega del Radar de Visibilidad.",
    priceNote: "El precio está por confirmar.",
    ctaNote:
      "Se abre WhatsApp, el mismo canal de «Escríbeme por aquí». Por ahora esta solicitud no pasa por un formulario.",
    measures: [
      "De dónde salen los leads.",
      "Si el equipo usa el CRM, o si el seguimiento vive en el chat y en las hojas.",
      "Cuánto se tarda en responder un lead.",
      "Qué de ese proceso se puede automatizar.",
    ],
    meta: {
      title: "Radar de Leads",
      description:
        "Diagnóstico de CRM, leads y procesos. Origen de los leads, uso del CRM, tiempos de respuesta y qué se puede automatizar. El precio está por confirmar.",
    },
    hero: {
      eyebrow: "IA LAB Latam · Diagnóstico",
      titleBefore: "Radar de",
      titlePayoff: "leads.",
    },
    includes: {
      eyebrow: "Qué miro",
      title: "El hueco del proceso, no una herramienta nueva",
      intro:
        "Sirve cuando los leads están repartidos y nadie puede decir, con calma, de dónde vienen ni qué pasa después. No es una promesa de más ventas. Es un diagnóstico corto.",
    },
  },
  pillars: {
    eyebrow: "Los seis pilares",
    title: "El pilar llega después del diagnóstico",
    intro:
      "Cada pilar cierra un hueco distinto. En esta etapa, Contenido, SEO y GEO, Anuncios y Apps se leen aquí. Leads y CRM, y Auditorías, ya tienen página.",
    later: "La página de este pilar llega después. Hoy el paso es un diagnóstico.",
    items: [
      {
        id: "pilar-contenido",
        number: "01",
        title: "Contenido",
        summary:
          "Publicar mucho no es una estrategia. Es un calendario lleno. Este pilar es contenido para empresas, con agentes, cuando el dolor es la autoridad y los leads que vienen de lo que publicas.",
        href: null,
        linkLabel: null,
      },
      {
        id: "pilar-crm",
        number: "02",
        title: "Leads y CRM",
        summary:
          "CRM, automatización y agentes para que el lead no se quede en un Excel, en un chat o en un software que el equipo no abre.",
        href: "/crm",
        linkLabel: "Ver Leads y CRM",
      },
      {
        id: "pilar-auditorias",
        number: "03",
        title: "Auditorías",
        summary:
          "Mini auditorías, asesorías y mentoría. Los dos diagnósticos, el de visibilidad y el de leads, viven en este pilar.",
        href: "/auditorias",
        linkLabel: "Ver auditorías",
      },
      {
        id: "pilar-seo-geo",
        number: "04",
        title: "SEO y GEO",
        summary:
          "Plan e implementación para aparecer mejor en Google y en las respuestas de las IA, después del Radar. En 48 a 72 horas no te prometo salir en ChatGPT: el Radar te dice si apareces y qué conviene cambiar primero.",
        href: null,
        linkLabel: null,
      },
      {
        id: "pilar-anuncios",
        number: "05",
        title: "Anuncios",
        summary:
          "Gestión de anuncios en Google, Meta, LinkedIn, TikTok y X. Un inbox de WhatsApp, Instagram, Facebook y TikTok. Y reportería para seguir el lead.",
        href: null,
        linkLabel: null,
      },
      {
        id: "pilar-apps",
        number: "06",
        title: "Apps",
        summary:
          "Apps o réplicas accesibles, cuando el proceso ya está ordenado. Si no lo está, primero va el diagnóstico. Está en el menú, visible, y no es el frente del hub.",
        href: null,
        linkLabel: null,
      },
    ],
  },
  cases: {
    eyebrow: "Casos",
    title: "Tres operaciones, sin nombre y sin cifras",
    intro:
      "Un hotel, un concesionario en Perú y un colegio. Cada uno apunta al pilar del dolor. Van sin marca y sin porcentajes.",
    items: [
      {
        id: "hotel",
        title: "Un hotel",
        pillar: "Leads y CRM",
        pillarHref: "/crm",
        body: "Necesitaba ordenar el seguimiento comercial antes de sumar un agente. Lo contamos sin el nombre de la marca y sin cifras.",
      },
      {
        id: "concesionario",
        title: "Un concesionario en Perú",
        pillar: "Leads y CRM",
        pillarHref: "/crm",
        body: "No sabía de dónde venían sus leads, cuántos compraban ni cómo iba su equipo de ventas. El hueco era de proceso.",
      },
      {
        id: "colegio",
        title: "Un colegio",
        pillar: "Leads y CRM",
        pillarHref: "/crm",
        body: "Necesitaba ordenar su operación, los datos de los estudiantes y los cupos. El primer paso era ver ese proceso, no poner un agente encima.",
      },
    ],
    meta: {
      title: "Casos",
      description:
        "Tres casos anónimos de IA LAB Latam: un hotel, un concesionario en Perú y un colegio. Sin cifras.",
    },
    hero: {
      eyebrow: "Casos",
      titleBefore: "Sin nombre",
      titlePayoff: "y sin cifras.",
      subtitle:
        "Tres operaciones reales, contadas en corto. No hay porcentajes ni una promesa de que a ti te vaya igual.",
    },
  },
  faq: {
    items: [
      {
        question: "¿Por cuál diagnóstico empiezo?",
        answer:
          "Si el dolor es aparecer en ChatGPT, en otros motores o en Google, pide el Radar de Visibilidad. Si el dolor es el lead, el CRM o el proceso, mira el Radar de Leads. Si no está claro, entra a Diagnósticos y compáralos.",
      },
      {
        question: "¿El Radar de Leads ya tiene precio?",
        answer:
          "Todavía no. No publico un valor hasta confirmarlo. Puedes escribirme y lo vemos, o esperar a que el precio quede en la página.",
      },
      {
        question: "¿Y los pilares que no tienen página?",
        answer:
          "Contenido, SEO y GEO, anuncios y apps se leen en la franja del inicio. La página de cada uno llega después. Si ese es tu dolor, el diagnóstico dice por dónde empezar.",
      },
    ],
  },
  contact: {
    eyebrow: "Contacto",
    title: "Escríbeme o pide un diagnóstico",
    intro:
      "Si ya sabes el dolor, empieza por un diagnóstico. Si prefieres contarlo en una conversación, escríbeme por WhatsApp o por correo. Te respondo por el mismo canal.",
    response:
      "El informe de un Radar sale en 48 a 72 horas, desde que me pasas los datos. Un mensaje suelto no tiene un plazo publicado: te escribo cuando lo vea.",
    leadsNote: "Si el dolor es el CRM, los leads o el proceso, el camino es el Radar de Leads.",
    hero: {
      titleBefore: "Escríbeme",
      titlePayoff: "o elige diagnóstico.",
    },
    meta: {
      title: "Contacto",
      description: `Escríbele a Nataly Suárez por WhatsApp o a ${site.contact.email}, o pide un diagnóstico de IA LAB Latam.`,
    },
  },
  diagnosticos: {
    meta: {
      title: "Diagnósticos",
      description:
        "Dos puertas de entrada a IA LAB Latam: el Radar de Visibilidad y el Radar de Leads. Compara el dolor, qué mide cada uno y el plazo.",
    },
    hero: {
      eyebrow: "Diagnósticos",
      titleBefore: "Elige el",
      titlePayoff: "diagnóstico.",
      subtitle:
        "Dos mini auditorías. Una mide cómo se ve tu marca. La otra mide leads, CRM y proceso. Ninguna promete el resultado de la implementación.",
    },
    compare: {
      eyebrow: "Las dos puertas",
      title: "Qué mide cada uno",
      intro: "El de visibilidad ya tiene precio de lanzamiento. El de leads, no.",
    },
    plazos: {
      eyebrow: "Plazos",
      title: "Un informe corto, en pocos días",
      intro: "El diagnóstico dice dónde estás hoy. No reemplaza la implementación.",
    },
    pains: {
      eyebrow: "El dolor",
      title: "Cuál te toca",
      intro: "Si te reconoces en más de uno, escribe el que más te está costando ahora.",
    },
  },
  crm: {
    meta: {
      title: "Leads y CRM",
      description:
        "Implementación de CRM, automatización y agentes, después del Radar de Leads. El precio de la implementación no está publicado.",
    },
    hero: {
      eyebrow: "Pilar 2 · Leads y CRM",
      titleBefore: "El CRM que",
      titlePayoff: "el equipo abre.",
      subtitle:
        "Cuando los leads viven en Excel, en chats o en un CRM que nadie usa, un agente nuevo no ordena ese desorden.",
    },
    thesis: "La IA no ordena un CRM desordenado. Lo acelera.",
    next: {
      eyebrow: "Qué sigue",
      title: "Primero el diagnóstico, después la implementación",
      intro:
        "El Radar de Leads muestra el hueco. Si después quieres cerrarlo, seguimos con el CRM, la automatización y los agentes. El precio de esa implementación no está publicado: sale de lo que encontró el informe.",
      cta: "Empezar por el Radar de Leads",
    },
  },
  auditorias: {
    meta: {
      title: "Auditorías",
      description:
        "Mini auditorías, asesoría y mentoría de IA LAB Latam. La mentoría todavía no tiene un precio publicado.",
    },
    hero: {
      eyebrow: "Pilar 3 · Auditorías",
      titleBefore: "Primero",
      titlePayoff: "el hueco.",
      subtitle:
        "Antes de ponerle un agente a la operación, hay que ver dónde está el hueco. Aquí están los dos diagnósticos, la asesoría y la mentoría.",
    },
    productsEyebrow: "Mini auditorías",
    productsTitle: "Los dos diagnósticos",
    productsIntro: "Son productos de este pilar. Elige el que ataca el dolor, o pide ayuda para elegir.",
    advisory: {
      title: "Asesoría",
      body: "Una sesión de trabajo sobre el hueco del informe: qué hacer primero y qué puede esperar. No es un paquete genérico ni una presentación inflada.",
    },
    mentoring: {
      title: "Mentoría",
      body: "Acompañamiento en el tiempo, cuando ya viste el diagnóstico. Todavía no tiene un precio publicado. No lo anuncio hasta definirlo.",
    },
    accompaniment: {
      eyebrow: "Después del informe",
      title: "Asesoría y mentoría",
      intro:
        "Si ya viste el hueco y quieres trabajarlo conmigo, hay dos formas. Ninguna publica un precio de paquete en esta página.",
    },
  },
} as const;
