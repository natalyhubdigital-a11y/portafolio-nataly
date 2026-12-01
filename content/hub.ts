/**
 * Textos del hub de IA LAB Latam (fase 1).
 *
 * Revisados de tono por Writing: tuteo, es-CO, primera persona, frases cortas.
 * Pendientes del sí de Nataly. No hay precios ni cifras de resultados aquí:
 * el único precio publicado sigue en content/radar.ts. Los precios de la
 * mentoría y de las implementaciones no se publican.
 *
 * Los textos ya revisados (oferta del Radar, canales, preguntas, proceso)
 * no se copian aquí: las páginas los importan de content/radar.ts y content/site.ts.
 */

import { hubNav } from "./nav.ts";
import { site } from "./site.ts";

export const hubCopyStatus = {
  status: "borrador" as const,
  note: "Textos nuevos del hub, con tono revisado por Writing. Pendientes del sí de Nataly.",
};

export const hub = {
  meta: {
    siteName: "IA LAB Latam",
    title: "IA LAB Latam | Soluciones agénticas de Nataly Suárez",
    description:
      "Trabajo con profesionales, pymes, SaaS, startups y empresas en Colombia y Latam. Empiezo por un diagnóstico: de visibilidad o de leads.",
    ogTitle: "Un hub de soluciones agénticas, según lo que te cuesta",
    ogDescription:
      "Primero el diagnóstico. Después, el pilar que cierra el hueco. Soy Nataly Suárez, de IA LAB Latam, en Bogotá.",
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
    titlePayoff: "según tu problema.",
    subtitle:
      "Trabajo con profesionales, pymes, SaaS, startups y empresas en Colombia y Latam. Empiezo por un diagnóstico, el del problema que más te cuesta. Después vemos cómo cerrar el hueco que muestre el informe.",
    secondaryCta: "Ver los diagnósticos",
  },
  start: {
    eyebrow: "Cómo empezamos",
    title: "Dos diagnósticos. Elige el tuyo.",
    intro:
      "Si el problema es aparecer, entra por el Radar de Visibilidad. Si es el lead, el CRM o el proceso, entra por el Radar de Leads. Si todavía no lo tienes claro, mira qué mide cada uno.",
    compareCta: "Ver qué mide cada uno",
    painsTitle: "Según lo que te pasa",
    pains: [
      {
        pain: "Tu marca no aparece, o aparece mal, en ChatGPT, Claude, Grok, Perplexity o Google.",
        diagnostic: "Radar de Visibilidad",
        href: "/radar",
        pillar: "SEO, GEO y agentes",
      },
      {
        pain: "Publicas, pero eso no te da autoridad ni te trae leads.",
        diagnostic: "Radar de Visibilidad",
        href: "/radar",
        pillar: "Contenido para empresas",
      },
      {
        pain: "Tus leads viven en Excel, en chats o en un CRM que nadie abre. No sabes de dónde vienen ni quién cierra.",
        diagnostic: "Radar de Leads",
        href: "/radar-leads",
        pillar: "Leads, CRM y procesos",
      },
      {
        pain: "Pautas en varias redes, tu inbox está partido y el lead se queda sin seguimiento.",
        diagnostic: "Radar de Leads",
        href: "/radar-leads",
        pillar: "Anuncios e inbox unificado",
      },
      {
        pain: "Quieres un agente, una asesoría o una app, y tu proceso todavía no está claro.",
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
      "Un diagnóstico corto de tu CRM, tus leads y tus procesos. Miro de dónde salen tus leads, si el CRM se usa, cuánto tardas en responder y qué de eso se puede automatizar.",
    delivery:
      "Te entrego un diagnóstico de cómo entran, se siguen y se cierran tus leads. El plazo te lo confirmo cuando lo pidas.",
    priceNote: "Todavía no publico precio. Escríbeme y lo vemos.",
    ctaNote:
      "Se abre WhatsApp, el mismo canal de «Escríbeme por aquí». Por ahora no hay formulario para este Radar.",
    measures: [
      "De dónde salen los leads.",
      "Si el equipo usa el CRM, o si el seguimiento vive en el chat y en las hojas.",
      "Cuánto se tarda en responder un lead.",
      "Qué de ese proceso se puede automatizar.",
    ],
    meta: {
      title: "Radar de Leads",
      description:
        "Diagnóstico corto de CRM, leads y procesos. Miro de dónde salen tus leads, si usan el CRM, cuánto tardas en responder y qué se puede automatizar.",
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
        "Sirve cuando tus leads están repartidos y nadie sabe decirte de dónde vienen ni qué pasa después. No te prometo más ventas. Es un diagnóstico corto.",
    },
  },
  pillars: {
    eyebrow: "Los seis pilares",
    title: "El pilar llega después del diagnóstico",
    intro:
      "Cada pilar cierra un hueco distinto. Contenido, SEO y GEO, Anuncios y Apps los explico en esta franja. Leads y CRM, y Auditorías, ya tienen página.",
    later: "Todavía no tengo página para este pilar. Por ahora el primer paso es un diagnóstico.",
    items: [
      {
        id: "pilar-contenido",
        number: "01",
        title: "Contenido",
        summary:
          "Publicar mucho no es una estrategia. Es un calendario lleno. Este pilar es contenido para empresas, hecho con agentes. Sirve si lo que te falta es autoridad y que te lleguen leads por lo que publicas.",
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
          "Diagnósticos, asesoría y mentoría. Los dos Radares, el de visibilidad y el de leads, viven en este pilar.",
        href: "/auditorias",
        linkLabel: "Ver auditorías",
      },
      {
        id: "pilar-seo-geo",
        number: "04",
        title: "SEO y GEO",
        summary:
          "Plan e implementación para aparecer mejor en Google y en las respuestas de las IA, después del Radar. Un Radar no te promete salir en ChatGPT. Te dice si apareces y qué conviene cambiar primero.",
        href: null,
        linkLabel: null,
      },
      {
        id: "pilar-anuncios",
        number: "05",
        title: "Anuncios",
        summary:
          "Gestión de anuncios en Google, Meta, LinkedIn, TikTok y X. Un inbox único para WhatsApp, Instagram, Facebook y TikTok. Y reportes para seguir cada lead.",
        href: null,
        linkLabel: null,
      },
      {
        id: "pilar-apps",
        number: "06",
        title: "Apps",
        summary:
          "Apps o réplicas accesibles, cuando tu proceso ya está ordenado. Si no lo está, primero va el diagnóstico.",
        href: null,
        linkLabel: null,
      },
    ],
  },
  cases: {
    eyebrow: "Casos",
    title: "Tres casos, sin nombre de marca",
    intro:
      "Un hotel, un concesionario en Perú y un colegio. No pongo los nombres. Cada caso apunta al pilar que cierra su hueco.",
    items: [
      {
        id: "hotel",
        title: "Un hotel",
        pillar: "Leads y CRM",
        pillarHref: "/crm",
        body: "Me encontré un hotel que no sabía nada de sus huéspedes. Tampoco veía las reservas ni cuánta gente le entraba por el restaurante, el spa, los eventos o las conferencias. Estaba todo partido: unos diez Excel, planillas a mano y los archivos de cada ejecutivo. Lo organicé en un CRM y sumé agentes de IA que apoyan el proceso. Pasaron de no saber nada a ver toda su operación. Mejoró mucho.",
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
        "Tres casos anónimos de IA LAB Latam: un hotel, un concesionario en Perú y un colegio. Sin nombres y sin porcentajes.",
    },
    hero: {
      eyebrow: "Casos",
      titleBefore: "Sin nombre",
      titlePayoff: "y sin porcentajes.",
      subtitle:
        "Tres operaciones reales, contadas en corto. No te pongo porcentajes ni te prometo que a ti te vaya igual.",
    },
  },
  faq: {
    items: [
      {
        question: "¿Por cuál diagnóstico empiezo?",
        answer:
          "Si el problema es aparecer en ChatGPT, en otras IA o en Google, pide el Radar de Visibilidad. Si es el lead, el CRM o el proceso, mira el Radar de Leads. Si no lo tienes claro, entra a Diagnósticos y compáralos.",
      },
      {
        question: "¿Y los pilares que no tienen página?",
        answer:
          "Contenido, SEO y GEO, anuncios y apps los explico en la franja del inicio. Todavía no tienen página propia. Si ese es tu problema, empieza por un diagnóstico: ahí vemos por dónde seguir.",
      },
    ],
  },
  contact: {
    eyebrow: "Contacto",
    title: "Escríbeme o pide un diagnóstico",
    intro:
      "Si ya sabes qué te está costando, empieza por un diagnóstico. Si prefieres contármelo, escríbeme por WhatsApp o por correo. Te respondo por el mismo canal.",
    response:
      "Si pides el Radar de Visibilidad, el informe te llega después de que me pases los datos. Si me escribes un mensaje suelto, te respondo cuando lo vea.",
    leadsNote: "Si lo que te cuesta es el CRM, los leads o el proceso, el camino es el Radar de Leads.",
    hero: {
      titleBefore: "Escríbeme",
      titlePayoff: "o pide un diagnóstico.",
    },
    meta: {
      title: "Contacto",
      description: `Escríbeme por WhatsApp o a ${site.contact.email}, o pide un diagnóstico. Soy Nataly Suárez, de IA LAB Latam.`,
    },
  },
  diagnosticos: {
    meta: {
      title: "Diagnósticos",
      description:
        "Dos formas de empezar con IA LAB Latam: el Radar de Visibilidad y el Radar de Leads. Compara qué mide cada uno y cuál toca tu problema.",
    },
    hero: {
      eyebrow: "Diagnósticos",
      titleBefore: "Elige el",
      titlePayoff: "diagnóstico.",
      subtitle:
        "Dos diagnósticos cortos. Uno mira cómo se ve tu marca en las IA. El otro mira tus leads, tu CRM y tu proceso. Ninguno te promete el resultado de implementar.",
    },
    compare: {
      eyebrow: "Las dos puertas",
      title: "Qué mide cada uno",
      intro: "Miden cosas distintas. Mira cuál toca lo que te está costando hoy.",
    },
    plazos: {
      eyebrow: "Plazos",
      title: "Un diagnóstico corto y claro",
      intro: "El diagnóstico te dice dónde estás hoy. No reemplaza la implementación.",
    },
    pains: {
      eyebrow: "Lo que te pasa",
      title: "Cuál te toca",
      intro: "Si te reconoces en los dos, empieza por el que más te cuesta hoy.",
    },
  },
  crm: {
    meta: {
      title: "Leads y CRM",
      description:
        "Implemento CRM, automatización y agentes, después del Radar de Leads. Para que tu equipo de verdad use el CRM.",
    },
    hero: {
      eyebrow: "Pilar 2 · Leads y CRM",
      titleBefore: "El CRM que",
      titlePayoff: "el equipo abre.",
      subtitle:
        "Si tus leads viven en Excel, en chats o en un CRM que nadie usa, un agente nuevo no ordena ese desorden.",
    },
    thesis: "La IA no ordena un CRM desordenado. Lo acelera.",
    next: {
      eyebrow: "Qué sigue",
      title: "Primero el diagnóstico, después la implementación",
      intro:
        "El Radar de Leads muestra el hueco. Si después quieres cerrarlo, seguimos con el CRM, la automatización y los agentes. Lo que haga falta sale de lo que muestre ese diagnóstico.",
      cta: "Empezar por el Radar de Leads",
    },
  },
  auditorias: {
    meta: {
      title: "Auditorías",
      description:
        "Diagnósticos, asesoría y mentoría de IA LAB Latam, para ver el hueco antes de ponerle un agente a tu operación.",
    },
    hero: {
      eyebrow: "Pilar 3 · Auditorías",
      titleBefore: "Primero",
      titlePayoff: "el hueco.",
      subtitle:
        "Antes de ponerle un agente a tu operación, hay que ver dónde está el hueco. Aquí están los dos diagnósticos, la asesoría y la mentoría.",
    },
    productsEyebrow: "Diagnósticos",
    productsTitle: "Los dos diagnósticos",
    productsIntro: "Son lo primero de este pilar. Elige el que toca lo que te cuesta, o escríbeme y te ayudo a elegir.",
    advisory: {
      title: "Asesoría",
      body: "Una sesión de trabajo sobre el hueco del informe: qué hacer primero y qué puede esperar. No es un paquete genérico ni una presentación inflada.",
    },
    mentoring: {
      title: "Mentoría",
      body: "Acompañamiento después del diagnóstico, mientras trabajas el hueco. Todavía no tiene precio publicado. Escríbeme y lo vemos.",
    },
    accompaniment: {
      eyebrow: "Después del informe",
      title: "Asesoría y mentoría",
      intro: "Si ya viste el hueco y quieres trabajarlo conmigo, hay dos formas. Escríbeme y vemos cuál te sirve.",
    },
  },
} as const;
