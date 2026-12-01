/**
 * BORRADOR DE TEXTOS — Radar de Visibilidad.
 *
 * Oferta de entrada de IA LAB Latam. Tono alineado con el one-pager de Writing
 * y con la guía de voz (LinkedIn de Nataly, noviembre de 2026).
 * El párrafo de consentimiento (Ley 1581 de 2012) sigue pendiente de revisión legal.
 *
 * PENDIENTE DE NATALY: la frase de launchCondition la pidió Nati IA. Nataly
 * confirmó el precio y el abono, no esa condición. Para quitarla de home.intro,
 * faq.answer y hero.note, cambia launchCondition.show a false.
 */

import { site } from "./site.ts";

export const launchCondition = {
  show: true,
  text: "Este precio de lanzamiento es a cambio de un testimonio o de poder usarlo como caso.",
};

function withLaunchCondition(before: string, after = ""): string {
  const sentence = launchCondition.show ? launchCondition.text : "";
  return [before, sentence, after].filter((part) => part.length > 0).join(" ");
}

export const radar = {
  meta: {
    title: "Radar de Visibilidad",
    description:
      "El Radar de Visibilidad te dice cómo se ve tu marca en ChatGPT, Claude, Grok, Perplexity y Google. En 48 a 72 horas te entrego un informe y 3 a 5 recomendaciones.",
    ogTitle: "Si le preguntan a ChatGPT por tu marca, ¿aparece?",
    ogDescription:
      "Mido tu marca en ChatGPT, Claude, Grok, Perplexity y Google. En 48 a 72 horas te dejo un informe y 3 a 5 recomendaciones.",
  },
  home: {
    eyebrow: "Oferta de entrada · IA LAB Latam",
    title: "Si le preguntan a ChatGPT por una empresa como la tuya, ¿aparece la tuya?",
    intro: withLaunchCondition(
      "El Radar de Visibilidad te dice cómo se ve tu marca en ChatGPT, Claude, Grok, Perplexity y Google. En 48 a 72 horas te entrego un informe y 3 a 5 recomendaciones. Las primeras 5 van a USD 150 (unos COP 525.000). Es precio de lanzamiento. Si después quieres implementar, ese valor se abona a la implementación.",
    ),
    points: [
      "La medición en ChatGPT, Claude, Grok, Perplexity y Google.",
      "Un informe con lo que encontré y 3 a 5 recomendaciones, ya priorizadas.",
      "La entrega en 48 a 72 horas, desde que me pasas tus datos.",
    ],
    cta: "Pedir el Radar",
    heroCta: "Pedir el Radar",
    navCta: "Pedir el Radar",
    navLabel: "Radar",
    footerLabel: "Radar de Visibilidad",
    contactNote:
      "Si quieres ver cómo aparece tu marca en ChatGPT y en los otros motores, empieza por el Radar de Visibilidad.",
    contactCta: "Pedir el Radar",
  },
  faq: {
    question: "¿Qué es el Radar de Visibilidad?",
    answer: withLaunchCondition(
      "Es una medición clara. Corro las mismas consultas en ChatGPT, Claude, Grok, Perplexity y Google, y te digo si tu marca aparece, con qué precisión, y qué conviene cambiar primero. En 48 a 72 horas, desde que me pasas tus datos, te entrego un informe y 3 a 5 recomendaciones. Las primeras 5 van a USD 150 (unos COP 525.000). Es precio de lanzamiento, y ese valor se abona a la implementación si después quieres dar el siguiente paso.",
    ),
  },
  hero: {
    eyebrow: "IA LAB Latam · Bogotá",
    titleBefore: "Radar de",
    titlePayoff: "visibilidad",
    subtitle:
      "El Radar de Visibilidad te dice cómo se ve tu marca en ChatGPT, Claude, Grok, Perplexity y Google. En 48 a 72 horas te entrego un informe y 3 a 5 recomendaciones.",
    primaryCta: "Pedir el Radar",
    secondaryCta: "Escríbeme por aquí",
    note: withLaunchCondition(
      "Las primeras 5 van a USD 150 (unos COP 525.000). Es precio de lanzamiento. Si después quieres implementar, ese valor se abona a la implementación.",
      "El formulario son cuatro pasos y se puede llenar desde el celular, con lo que sepas hoy.",
    ),
  },
  includes: {
    eyebrow: "Qué recibes",
    title: "Un diagnóstico claro, no una promesa de salir en todos lados",
    intro:
      "Corro las mismas consultas en cinco motores. No es un curso. Tampoco una promesa de que vas a salir en todos lados. Es un diagnóstico corto, para que sepas dónde estás hoy.",
    items: [
      {
        title: "La medición en cinco motores",
        body: "Miro tu marca en ChatGPT, Claude, Grok, Perplexity y Google, con las mismas consultas en cada uno.",
      },
      {
        title: "Un informe con lo que encontré",
        body: "Te cuento si aparece, con qué precisión, y qué se ve distinto de un motor a otro.",
      },
      {
        title: "3 a 5 recomendaciones",
        body: "Ya priorizadas, para que sepas qué conviene cambiar primero.",
      },
      {
        title: "En 48 a 72 horas",
        body: "El plazo corre desde que me pasas tus datos. Te escribo al correo o al WhatsApp con el informe.",
      },
    ],
  },
  form: {
    sectionEyebrow: "Solicitud",
    sectionTitle: "Pide el Radar",
    sectionIntro:
      "Responde con lo que sepas hoy. Si un dato no lo tienes medido, elige la opción que lo dice: no hace falta inventar una cifra.",
    requiredNote: "Los campos con asterisco son obligatorios.",
    honeypotLabel: "Fax",
    steps: [
      { title: "Marca", description: "Cómo se llama y dónde aparece." },
      { title: "Mercado", description: "Qué ofreces, en qué ciudades y contra quién." },
      { title: "Operación", description: "Cómo atiendes y respondes un lead." },
      { title: "Contacto", description: "Para enviarte el informe." },
    ],
    progressLabel: "Progreso de la solicitud",
    stepLabel: "Paso",
    stepOf: "de",
    next: "Continuar",
    back: "Atrás",
    submit: "Pedir el Radar",
    pending: "Enviando…",
    successTitle: "Recibimos tu solicitud",
    successBody:
      "Gracias. Reviso lo que me contaste de la marca y te escribo al correo o al WhatsApp que dejaste.",
    fields: {
      brandName: {
        label: "Nombre de la marca",
        placeholder: "El nombre con el que te buscan",
      },
      brandVariants: {
        label: "Otras formas de escribirla",
        optional: "opcional",
        placeholder: "Siglas, nombre anterior o cómo aparece en redes",
        hint: "Si solo usas un nombre, deja este campo en blanco.",
      },
      website: {
        label: "Sitio web",
        placeholder: "marca.com",
      },
      socialNetworks: {
        label: "Redes sociales",
        placeholder: "Instagram: @marca\nTikTok: @marca\nGoogle: ficha de la marca",
        hint: "Usuario o enlace de cada red, uno por línea.",
      },
      services: {
        label: "Servicios",
        placeholder: "Qué vendes o qué ofreces",
      },
      cities: {
        label: "Ciudades donde operas",
        placeholder: "Bogotá, Medellín o remoto en Colombia",
        hint: "Si atiendes en remoto, escríbelo junto a las ciudades.",
      },
      competitors: {
        label: "Competidores",
        placeholder: "Marcas con las que te comparan",
        hint: "Si todavía no los tienes identificados, escríbelo con esas palabras.",
      },
      keySearches: {
        label: "Búsquedas clave",
        placeholder: "crm para clínicas en Bogotá\nautomatizar whatsapp de ventas",
        hint: "Frases con las que un cliente te buscaría, una por línea.",
      },
      teamSize: {
        label: "Tamaño del equipo",
        placeholder: "Elige una opción",
        hint: "Personas que hoy atienden la marca o responden leads.",
        options: [
          { value: "solo", label: "Solo yo" },
          { value: "2-5", label: "2 a 5 personas" },
          { value: "6-15", label: "6 a 15 personas" },
          { value: "16-50", label: "16 a 50 personas" },
          { value: "50-plus", label: "Más de 50 personas" },
        ],
      },
      channels: {
        label: "Canales de atención y venta",
        hint: "Dónde te escriben y dónde cierras. Puedes elegir varios.",
        options: [
          { value: "whatsapp", label: "WhatsApp" },
          { value: "instagram", label: "Instagram" },
          { value: "facebook", label: "Facebook" },
          { value: "tiktok", label: "TikTok" },
          { value: "web", label: "Sitio web o formulario" },
          { value: "phone", label: "Llamada" },
          { value: "email", label: "Correo" },
          { value: "marketplace", label: "Marketplace" },
          { value: "store", label: "Punto físico" },
          { value: "referral", label: "Referidos" },
          { value: "other", label: "Otro" },
        ],
      },
      tools: {
        label: "Herramientas",
        hint: "CRM, hojas de cálculo, chat o lo que uses para no perder un lead.",
        options: [
          { value: "hubspot", label: "HubSpot" },
          { value: "escala", label: "Escala" },
          { value: "pipedrive", label: "Pipedrive" },
          { value: "monday", label: "Monday.com" },
          { value: "kommo", label: "Kommo" },
          { value: "zoho", label: "Zoho" },
          { value: "sheets", label: "Hojas de cálculo" },
          { value: "manychat", label: "ManyChat" },
          { value: "make", label: "Make" },
          { value: "n8n", label: "n8n" },
          { value: "none", label: "Sin CRM: lo llevamos en el chat" },
          { value: "other", label: "Otra" },
        ],
      },
      toolsOther: {
        label: "Otras herramientas",
        optional: "opcional",
        placeholder: "Por ejemplo, el CRM o la hoja que no está en la lista",
        hint: "Si marcaste Otra, escribe aquí el nombre.",
      },
      leadVolume: {
        label: "Volumen de leads al mes",
        placeholder: "Elige un rango",
        hint: "Un rango aproximado. Si no lo mides, elige esa opción.",
        options: [
          { value: "unknown", label: "Todavía no lo medimos" },
          { value: "under-20", label: "Menos de 20" },
          { value: "20-50", label: "20 a 50" },
          { value: "51-150", label: "51 a 150" },
          { value: "151-500", label: "151 a 500" },
          { value: "500-plus", label: "Más de 500" },
        ],
      },
      responseTime: {
        label: "Tiempo de respuesta a un lead",
        placeholder: "Elige un rango",
        hint: "Lo habitual, no el mejor día. Si no lo mides, elige esa opción.",
        options: [
          { value: "under-1h", label: "Menos de una hora" },
          { value: "same-day", label: "El mismo día" },
          { value: "1-2-days", label: "Uno o dos días" },
          { value: "over-2-days", label: "Más de dos días" },
          { value: "unknown", label: "No lo tenemos medido" },
        ],
      },
      mainPain: {
        label: "Lo que más te está costando",
        placeholder: "Por ejemplo: que no te encuentran, que el lead se enfría, que no saben qué publicar…",
      },
      fullName: { label: "Nombre", placeholder: "Nombre y apellido" },
      email: { label: "Correo electrónico", placeholder: "tu@empresa.com" },
      whatsapp: { label: "WhatsApp", placeholder: "+57 300 000 0000" },
      consent: `Al marcar esta casilla, autorizo a Nataly Suárez Martínez (IA LAB Latam) a usar los datos de este formulario (los de la marca y mis datos de contacto: nombre, correo y WhatsApp) para hacer el Radar de Visibilidad y para escribirme sobre esta solicitud y el informe. El tratamiento se hace conforme a la Ley 1581 de 2012. Si quiero consultar, actualizar o borrar estos datos, puedo escribir a ${site.contact.email}.`,
    },
    errors: {
      summary: "Revisa los campos marcados para poder continuar.",
      brandName: "Escribe el nombre de la marca.",
      brandVariants: "Escríbela completa o deja el campo en blanco.",
      website: "Revisa el sitio. Necesitamos un dominio, por ejemplo marca.com.",
      socialNetworks: "Cuéntame al menos una red o un usuario.",
      services: "Cuéntame qué ofreces.",
      cities: "Cuéntame en qué ciudades operas.",
      competitors: "Nombra competidores o escribe que todavía no los tienes identificados.",
      keySearches: "Escribe al menos una búsqueda.",
      teamSize: "Elige el tamaño del equipo.",
      channels: "Elige al menos un canal de la lista.",
      tools: "Elige una herramienta de la lista o escribe cuál usas.",
      toolsOther: "Escribe el nombre de la herramienta o deja el campo en blanco.",
      leadVolume: "Elige un rango de leads.",
      responseTime: "Elige un tiempo de respuesta.",
      mainPain: "Cuéntame, en al menos una frase, lo que más te está costando.",
      fullName: "Escribe tu nombre y apellido.",
      email: "Revisa el correo. Necesitamos uno válido para responderte.",
      whatsapp: "Escribe un WhatsApp válido. Si está fuera de Colombia, incluye el indicativo.",
      consent: "Necesitamos tu autorización para usar los datos, hacer el Radar y escribirte.",
      unavailable: `No pude enviar la solicitud en este momento. Escríbeme a ${site.contact.email} o por WhatsApp al ${site.contact.phoneDisplay}.`,
      generic: "Algo falló al guardar la solicitud. Inténtalo de nuevo en unos minutos o escríbeme directamente.",
    },
  },
} as const;
